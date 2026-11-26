#!/usr/bin/env python3
"""Export a detached Hermes SQLite fixture to the candidate Kotoba KNP1 store.

This tool is not part of Itonami runtime, build, CI, packaging, or fallback paths.
Supply a standalone, clean SQLite snapshot and a disposable destination profile.
"""

from __future__ import annotations

import argparse
import ctypes
import hashlib
import json
import os
import re
import shutil
import sqlite3
import stat
import sys
import tempfile
from collections import defaultdict
from contextlib import closing
from datetime import datetime
from pathlib import Path
from typing import Any


FORMAT = "kotoba-notepad-v1"
MAX_KEY_BYTES = 128
MAX_VALUE_BYTES = 16 * 1024
MAX_JOB_TOTAL_BYTES = 64 * 1024
SAFE_JOB_ID = re.compile(r"[A-Za-z0-9_-]{1,255}\Z")
SNAPSHOT_SIDECARS = ("-wal", "-shm", "-journal")


def note_filename(key: str) -> str:
    digest_hex = hashlib.sha256(key.encode("utf-8")).hexdigest()
    return "n" + digest_hex.encode("ascii").hex() + ".txt"


def valid_timestamp(value: str) -> bool:
    if not value or any(c in value for c in "\x00\r\n"):
        return False
    try:
        datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return False
    return True


def reject_sidecars(source: Path) -> None:
    for suffix in SNAPSHOT_SIDECARS:
        if os.path.lexists(str(source) + suffix):
            raise ValueError(f"snapshot has a SQLite {suffix} sidecar; use a clean backup")


def fingerprint(info: os.stat_result) -> tuple[int, ...]:
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def capture_snapshot(source: Path, copy: Path) -> str:
    # SQLite only sees our private copy. In particular it cannot write to source
    # sidecars, replay a hot journal or ignore an attached WAL silently.
    reject_sidecars(source)
    digest = hashlib.sha256()
    fd = os.open(source, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    with os.fdopen(fd, "rb") as original:
        before = os.fstat(original.fileno())
        if not stat.S_ISREG(before.st_mode):
            raise ValueError("source snapshot must be a regular file")
        header = original.read(100)
        if (len(header) != 100 or header[:16] != b"SQLite format 3\x00"
                or header[18:20] != b"\x01\x01"):
            raise ValueError("expected a standalone SQLite snapshot in rollback-journal format")
        with copy.open("xb") as dest:
            digest.update(header)
            dest.write(header)
            for chunk in iter(lambda: original.read(1024 * 1024), b""):
                digest.update(chunk)
                dest.write(chunk)
        if (fingerprint(os.fstat(original.fileno())) != fingerprint(before)
                or fingerprint(source.lstat()) != fingerprint(before)):
            raise ValueError("source snapshot changed during capture")
    reject_sidecars(source)
    return digest.hexdigest()


def read_rows(db_path: Path) -> list[tuple[str, str, str, str]]:
    uri = db_path.as_uri() + "?mode=ro&immutable=1"
    with closing(sqlite3.connect(uri, uri=True)) as conn:
        if conn.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
            raise ValueError("source snapshot failed SQLite integrity_check")
        table = conn.execute(
            "SELECT type FROM sqlite_schema WHERE name = 'cron_notepad'"
        ).fetchone()
        columns = [row[1] for row in conn.execute("PRAGMA table_xinfo(cron_notepad)")]
        if table != ("table",) or columns != ["job_id", "key", "value", "updated_at"]:
            raise ValueError("expected a cron_notepad table with job_id, key, value and updated_at")
        return conn.execute(
            "SELECT job_id, key, value, updated_at FROM cron_notepad "
            "ORDER BY job_id COLLATE BINARY, key COLLATE BINARY"
        ).fetchall()


def validate_rows(rows: list[tuple[str, str, str, str]]) -> dict[str, int]:
    totals: dict[str, int] = defaultdict(int)
    seen: set[tuple[str, str]] = set()
    filenames: dict[tuple[str, str], str] = {}
    for row_num, row in enumerate(rows, 1):
        if len(row) != 4 or any(not isinstance(value, str) for value in row):
            raise ValueError(f"row {row_num}: expected four text fields")
        job_id, key, value, updated_at = row
        if not SAFE_JOB_ID.fullmatch(job_id):
            raise ValueError(f"row {row_num}: unsafe job_id {job_id!r}")
        key_bytes = len(key.encode("utf-8"))
        if (not key or key.isspace() or "\n" in key or "\x00" in key
                or key_bytes > MAX_KEY_BYTES):
            raise ValueError(f"row {row_num}: key is not representable by KNP1: {key!r}")
        if "\x00" in value:
            raise ValueError(f"row {row_num}: NUL value is not representable by the native CLI")
        value_bytes = len(value.encode("utf-8"))
        if value_bytes > MAX_VALUE_BYTES:
            raise ValueError(f"row {row_num}: value exceeds {MAX_VALUE_BYTES} bytes")
        if not valid_timestamp(updated_at):
            raise ValueError(f"row {row_num}: invalid updated_at {updated_at!r}")
        pair = (job_id, key)
        if pair in seen:
            raise ValueError(f"row {row_num}: duplicate job/key pair {pair!r}")
        seen.add(pair)
        name = note_filename(key)
        prior = filenames.setdefault((job_id, name), key)
        if prior != key:
            raise ValueError(f"row {row_num}: SHA-256 filename collision in job {job_id!r}")
        totals[job_id] += key_bytes + value_bytes
        if totals[job_id] > MAX_JOB_TOTAL_BYTES:
            raise ValueError(f"job {job_id!r} exceeds {MAX_JOB_TOTAL_BYTES} bytes")
    return dict(totals)


def sync_directory(path: Path) -> None:
    fd = os.open(path, os.O_RDONLY | os.O_DIRECTORY)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def publish(stage: Path, target: Path) -> None:
    # os.rename can replace an empty directory created after preflight.
    # Use the platform's atomic exclusive directory rename or refuse.
    libc = ctypes.CDLL(None, use_errno=True)
    src, dst = os.fsencode(stage), os.fsencode(target)
    if sys.platform == "linux" and hasattr(libc, "renameat2"):
        at_fdcwd, rename_noreplace = -100, 1
        rename = libc.renameat2
        rename.argtypes = [ctypes.c_int, ctypes.c_char_p, ctypes.c_int,
                           ctypes.c_char_p, ctypes.c_uint]
        result = rename(at_fdcwd, src, at_fdcwd, dst, rename_noreplace)
    elif sys.platform == "darwin" and hasattr(libc, "renamex_np"):
        rename_excl = 4
        rename = libc.renamex_np
        rename.argtypes = [ctypes.c_char_p, ctypes.c_char_p, ctypes.c_uint]
        result = rename(src, dst, rename_excl)
    else:
        raise OSError("atomic exclusive directory publication is unavailable")
    if result != 0:
        error = ctypes.get_errno()
        raise OSError(error, os.strerror(error), str(target))


def write_synced(path: Path, data: bytes) -> None:
    with path.open("xb") as handle:
        handle.write(data)
        handle.flush()
        os.fsync(handle.fileno())


def convert(fixture_home: Path, snapshot: Path) -> dict[str, Any]:
    if fixture_home.is_symlink():
        raise ValueError("destination fixture home must not be a symlink")
    fixture_home = fixture_home.resolve(strict=True)
    cron_dir = fixture_home / "cron"
    target = cron_dir / "notepad"
    if cron_dir.is_symlink() or not cron_dir.is_dir():
        raise ValueError("fixture must have a real cron directory")
    if os.path.lexists(target):
        raise FileExistsError(f"target already exists; refusing to overwrite: {target}")
    source = snapshot.parent.resolve(strict=True) / snapshot.name
    if source.is_relative_to(fixture_home):
        raise ValueError("snapshot must be outside the destination fixture home")
    legacy = cron_dir / "notepad.db"
    if os.path.lexists(legacy):
        raise ValueError("destination fixture must not contain a legacy notepad.db")
    reject_sidecars(legacy)

    with tempfile.TemporaryDirectory(prefix="notepad-snapshot-") as scratch:
        copy = Path(scratch).resolve() / "snapshot.db"
        source_sha256 = capture_snapshot(source, copy)
        rows = read_rows(copy)
    totals = validate_rows(rows)
    stage = Path(tempfile.mkdtemp(prefix=".notepad-stage-", dir=cron_dir))
    try:
        for job_id in totals:
            # Detect case aliases on case-insensitive filesystems.
            (stage / job_id).mkdir()
        record_hashes = {}
        for job_id, key, value, updated_at in rows:
            name = f"{job_id}/{note_filename(key)}"
            encoded = f"KNP1\n{updated_at}\n{key}\n{value}".encode("utf-8")
            write_synced(stage / name, encoded)
            record_hashes[name] = hashlib.sha256(encoded).hexdigest()
        for job_id in totals:
            sync_directory(stage / job_id)

        receipt = {
            "format": FORMAT,
            "source": source.name,
            "source_sha256": source_sha256,
            "row_count": len(rows),
            "job_count": len(totals),
            "per_job_key_value_bytes": dict(sorted(totals.items())),
            "records_sha256_sorted": sorted(record_hashes.values()),
            "records_sha256_by_path": record_hashes,
        }
        receipt_bytes = (json.dumps(receipt, sort_keys=True, indent=2) + "\n").encode("utf-8")
        write_synced(stage / ".conversion-receipt.json", receipt_bytes)
        write_synced(stage / ".store-format", (FORMAT + "\n").encode("ascii"))
        sync_directory(stage)
        publish(stage, target)
    finally:
        if os.path.lexists(stage):
            shutil.rmtree(stage)
    try:
        sync_directory(cron_dir)
    except OSError as exc:
        raise OSError(f"target published but parent sync failed: {target}") from exc
    return receipt


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("fixture_home", type=Path, help="disposable destination with a cron directory")
    parser.add_argument("--source-snapshot", type=Path, required=True,
                        help="detached SQLite backup with no WAL or journal sidecars")
    parser.add_argument("--offline-confirmed", action="store_true",
                        help="confirm that the source snapshot and destination are offline fixtures")
    args = parser.parse_args()
    if not args.offline_confirmed:
        parser.error("conversion requires --offline-confirmed and disposable fixtures")
    try:
        receipt = convert(args.fixture_home, args.source_snapshot)
    except (OSError, ValueError, sqlite3.Error) as exc:
        parser.exit(1, f"{exc}\n")
    print(json.dumps(receipt, ensure_ascii=False, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
