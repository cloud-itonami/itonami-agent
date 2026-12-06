"""Disposable KNP1 converter controls. Run directly, outside native gates."""

import hashlib
import importlib.util
import json
import os
import signal
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from contextlib import closing
from pathlib import Path
from unittest.mock import patch


SCRIPT = Path(__file__).resolve().parents[2] / "bin/convert-hermes-notepad-to-kotoba.py"
SPEC = importlib.util.spec_from_file_location("notepad_converter", SCRIPT)
converter = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(converter)
NOW = "2026-11-26T00:00:02.000Z"
BEFORE = "2026-11-26T00:00:01+00:00"
SCHEMA = "CREATE TABLE cron_notepad(job_id TEXT, key TEXT, value TEXT, updated_at TEXT)"


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


class ConverterTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory(prefix="knp1-test-")
        self.addCleanup(temp.cleanup)
        root = Path(temp.name)
        self.fixture = root / "fixture"
        self.cron = self.fixture / "cron"
        self.cron.mkdir(parents=True)
        self.target = self.cron / "notepad"
        self.source = root / "snapshot.db"

    def make_db(self, rows=(), schema=SCHEMA):
        with closing(sqlite3.connect(self.source)) as db, db:
            db.execute(schema)
            db.executemany("INSERT INTO cron_notepad(job_id,key,value,updated_at) "
                           "VALUES(?, ?, ?, ?)", rows)

    def cli(self):
        return [sys.executable, str(SCRIPT), str(self.fixture),
                "--source-snapshot", str(self.source)]

    def assert_unpublished(self):
        self.assertFalse(os.path.lexists(self.target))
        self.assertEqual(list(self.cron.glob(".notepad-stage-*")), [])

    def test_export_bytes_receipt_and_repeat(self):
        rows = [("job_1", "βeta", "line\r\n二行\r", BEFORE),
                ("job_2", "alpha", "other", BEFORE), ("job_1", "alpha", "", NOW)]
        self.make_db(rows)
        self.source.chmod(0o400)
        source_sha = digest(self.source)
        result = subprocess.run(self.cli() + ["--offline-confirmed"],
                                capture_output=True, text=True, check=True)
        receipt = json.loads(result.stdout)
        self.assertEqual(json.loads((self.target / ".conversion-receipt.json").read_bytes()),
                         receipt)
        self.assertEqual((self.target / ".store-format").read_bytes(), b"kotoba-notepad-v1\n")
        self.assertEqual((receipt["row_count"], receipt["job_count"]), (3, 2))
        self.assertEqual(receipt["per_job_key_value_bytes"], {"job_1": 23, "job_2": 10})
        self.assertEqual(receipt["source_sha256"], source_sha)
        manifest = {}
        for job, key, value, updated_at in rows:
            name = "n" + hashlib.sha256(key.encode()).hexdigest().encode().hex() + ".txt"
            path = self.target / job / name
            self.assertEqual(path.read_bytes(), f"KNP1\n{updated_at}\n{key}\n{value}".encode())
            manifest[f"{job}/{name}"] = digest(path)
        self.assertEqual(receipt["records_sha256_by_path"], manifest)
        self.assertEqual(receipt["records_sha256_sorted"], sorted(manifest.values()))
        with self.assertRaises(FileExistsError):
            converter.convert(self.fixture, self.source)
        self.assertEqual(digest(self.source), source_sha)
        self.assertEqual(list(self.source.parent.glob("snapshot.db*")), [self.source])

    def test_no_attestation_or_legacy_destination(self):
        self.make_db()
        result = subprocess.run(self.cli(), capture_output=True, text=True)
        self.assertEqual(result.returncode, 2)
        self.assertIn("--offline-confirmed", result.stderr)
        self.assert_unpublished()
        (self.cron / "notepad.db").write_bytes(b"existing fixture")
        with self.assertRaisesRegex(ValueError, "legacy"):
            converter.convert(self.fixture, self.source)
        self.assert_unpublished()

    def test_invalid_row_blocks_all_publication(self):
        cases = [
            ("unsafe job", ("../job", "key", "value", NOW)),
            ("key is not", ("job_1", "bad\nkey", "", NOW)),
            ("key is not", ("job_1", "\u00a0", "", NOW)),
            ("key is not", ("job_1", "β" * 65, "", NOW)),
            ("key is not", ("job_1", "bad\x00key", "", NOW)),
            ("NUL value", ("job_1", "key", "bad\x00", NOW)),
            ("value exceeds", ("job_1", "key", "é" * 8192 + "x", NOW)),
            ("invalid updated_at", ("job_1", "key", "", "invalid")),
            ("four text fields", ("job_1", "key", b"blob", NOW)),
            ("duplicate", ("job_1", "valid", "duplicate", NOW)),
        ]
        for error, row in cases:
            with self.subTest(error=error, key=row[1][:12]), tempfile.TemporaryDirectory() as folder:
                self.source = Path(folder) / "snapshot.db"
                self.make_db([("job_1", "valid", "kept", NOW), row])
                before = digest(self.source)
                with self.assertRaisesRegex(ValueError, error):
                    converter.convert(self.fixture, self.source)
                self.assert_unpublished()
                self.assertEqual(digest(self.source), before)

    def test_exact_byte_quotas_and_independent_jobs(self):
        rows = [("job", "β" * 64, "", NOW),
                ("job", "b", "é" * 8192, NOW),
                ("job", "c", "x" * 16384, NOW),
                ("job", "d", "x" * 16384, NOW),
                ("job", "e", "x" * 16252, NOW),
                ("other", "b", "x" * 16384, NOW)]
        self.make_db(rows)
        self.assertEqual(converter.validate_rows(rows), {"job": 65536, "other": 16385})
        overflow = rows + [("job", "f", "", NOW)]
        with closing(sqlite3.connect(self.source)) as db, db:
            db.execute("INSERT INTO cron_notepad VALUES(?, ?, ?, ?)", overflow[-1])
        with self.assertRaisesRegex(ValueError, "65536"):
            converter.convert(self.fixture, self.source)
        self.assert_unpublished()
        with closing(sqlite3.connect(self.source)) as db, db:
            db.execute("DELETE FROM cron_notepad WHERE key='f'")
        self.assertEqual(converter.convert(self.fixture, self.source)["row_count"], 6)

    def test_wal_requires_clean_detached_backup(self):
        self.make_db()
        with closing(sqlite3.connect(self.source)) as live:
            self.assertEqual(live.execute("PRAGMA journal_mode=WAL").fetchone(), ("wal",))
            with live:
                live.execute("INSERT INTO cron_notepad VALUES('job','wal','committed',?)", (NOW,))
            sidecars = [self.source.with_name("snapshot.db" + suffix)
                        for suffix in ("-wal", "-shm")]
            before = {p: digest(p) for p in [self.source, *sidecars]}
            with self.assertRaisesRegex(ValueError, "sidecar"):
                converter.convert(self.fixture, self.source)
            self.assert_unpublished()
            self.assertEqual({p: digest(p) for p in before}, before)

            detached = self.source.with_name("detached.db")
            live.execute("VACUUM INTO ?", (str(detached),))
            before = {p: digest(p) for p in before}
            detached_sha = digest(detached)
            self.assertEqual(converter.convert(self.fixture, detached)["row_count"], 1)
            self.assertEqual(digest(detached), detached_sha)
            self.assertEqual({p: digest(p) for p in before}, before)
        # Copying just the WAL database file omits the committed WAL contents.
        incomplete = self.source.with_name("wal-without-sidecars.db")
        incomplete.write_bytes(self.source.read_bytes())
        with self.assertRaisesRegex(ValueError, "rollback-journal"):
            converter.capture_snapshot(incomplete, self.source.with_name("refused.db"))

    def test_rollback_sidecar_is_preserved(self):
        self.make_db()
        journal = self.source.with_name("snapshot.db-journal")
        with closing(sqlite3.connect(self.source)) as active:
            active.execute("BEGIN")
            active.execute("INSERT INTO cron_notepad VALUES('job','uncommitted','x',?)", (NOW,))
            before = (digest(self.source), digest(journal))
            with self.assertRaisesRegex(ValueError, "-journal"):
                converter.convert(self.fixture, self.source)
            self.assertEqual((digest(self.source), digest(journal)), before)
            self.assert_unpublished()

    def test_malformed_db_and_schema_refuse(self):
        self.make_db(schema=SCHEMA.replace("updated_at TEXT", "updated_at TEXT, extra TEXT"))
        with self.assertRaisesRegex(ValueError, "expected a cron_notepad table"):
            converter.convert(self.fixture, self.source)
        self.assert_unpublished()
        with self.source.open("r+b") as db:
            db.truncate(100)
        with self.assertRaises(sqlite3.DatabaseError):
            converter.convert(self.fixture, self.source)
        self.assert_unpublished()

    def test_snapshot_source_symlink_refuses(self):
        self.make_db()
        alias = self.source.with_name("snapshot-link.db")
        alias.symlink_to(self.source)
        before = digest(self.source)
        with self.assertRaises(OSError):
            converter.convert(self.fixture, alias)
        self.assertEqual(digest(self.source), before)
        self.assert_unpublished()

    def test_write_failure_cleans_stage(self):
        self.make_db([("job", "key", "", NOW)])
        before = digest(self.source)
        original = converter.write_synced

        def fail_at_marker(path, data):
            if path.name == ".store-format":
                raise OSError("injected I/O failure")
            original(path, data)

        with patch.object(converter, "write_synced", fail_at_marker):
            with self.assertRaisesRegex(OSError, "injected I/O failure"):
                converter.convert(self.fixture, self.source)
        self.assert_unpublished()
        self.assertEqual(digest(self.source), before)

    def test_parent_sync_failure_reports_complete_published_target(self):
        self.make_db([("job", "key", "", NOW)])
        original = converter.sync_directory

        def fail_at_parent(path):
            if path == self.cron.resolve():
                raise OSError("injected parent I/O failure")
            original(path)

        with patch.object(converter, "sync_directory", fail_at_parent):
            with self.assertRaisesRegex(OSError, "published but parent sync failed"):
                converter.convert(self.fixture, self.source)
        receipt = json.loads((self.target / ".conversion-receipt.json").read_bytes())
        self.assertEqual(receipt["row_count"], 1)
        self.assertEqual((self.target / ".store-format").read_bytes(), b"kotoba-notepad-v1\n")
        for name, hash_value in receipt["records_sha256_by_path"].items():
            self.assertEqual(digest(self.target / name), hash_value)

    def test_conflict_at_atomic_publish_preserves_empty_directory(self):
        self.make_db([("job", "key", "", NOW)])
        original = converter.publish

        def create_conflict(stage, target):
            target.mkdir()
            original(stage, target)

        with patch.object(converter, "publish", create_conflict):
            with self.assertRaises(FileExistsError):
                converter.convert(self.fixture, self.source)
        self.assertEqual(list(self.target.iterdir()), [])
        self.assertEqual(list(self.cron.glob(".notepad-stage-*")), [])

    def test_broken_target_symlink_refuses(self):
        self.make_db()
        self.target.symlink_to(self.fixture / "does-not-exist")
        with self.assertRaises(FileExistsError):
            converter.convert(self.fixture, self.source)
        self.assertTrue(self.target.is_symlink())

    def test_process_death_before_publish_leaves_target_absent(self):
        self.check_process_death(should_publish=False)

    def test_process_death_after_publish_leaves_complete_target(self):
        self.check_process_death(should_publish=True)

    def check_process_death(self, should_publish):
        self.make_db([("job", "key", "", NOW)])
        before = digest(self.source)
        code = (
            "import os, runpy, signal, sys\n"
            "from pathlib import Path\n"
            "ns = runpy.run_path(sys.argv[1])\n"
            "convert = ns['convert']\n"
            "publish = ns['publish']\n"
            "def interrupt(stage, target):\n"
            "    if sys.argv[4] == 'published':\n"
            "        publish(stage, target)\n"
            "    os.kill(os.getpid(), signal.SIGKILL)\n"
            "convert.__globals__['publish'] = interrupt\n"
            "convert(Path(sys.argv[2]), Path(sys.argv[3]))\n"
        )
        phase = "published" if should_publish else "staged"
        result = subprocess.run([sys.executable, "-c", code, str(SCRIPT),
                                 str(self.fixture), str(self.source), phase], check=False)
        self.assertEqual(result.returncode, -signal.SIGKILL)
        self.assertEqual(digest(self.source), before)
        if should_publish:
            receipt = json.loads((self.target / ".conversion-receipt.json").read_bytes())
            self.assertEqual(receipt["row_count"], 1)
            self.assertEqual((self.target / ".store-format").read_bytes(),
                             b"kotoba-notepad-v1\n")
            for name, hash_value in receipt["records_sha256_by_path"].items():
                self.assertEqual(digest(self.target / name), hash_value)
            self.assertEqual(list(self.cron.glob(".notepad-stage-*")), [])
        else:
            self.assertFalse(os.path.lexists(self.target))
            stage, = self.cron.glob(".notepad-stage-*")
            self.assertTrue((stage / ".store-format").is_file())
            self.assertEqual(converter.convert(self.fixture, self.source)["row_count"], 1)


if __name__ == "__main__":
    unittest.main()
