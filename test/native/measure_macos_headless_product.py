#!/usr/bin/env python3
"""Collect attributable memory evidence for a phase of a pinned Darwin resident run."""

import argparse
from contextlib import ExitStack
import hashlib
import json
import os
from pathlib import Path
import platform
import re
import subprocess
from time import monotonic, sleep

from macos_headless_measurement import DarwinProcesses, INTERVAL, Samples, product_totals


ROOT = Path(__file__).resolve().parents[2]
ROLES = ("resident", "launcher", "broker", "bridge")


def sha256(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def file_identity(path):
    info = path.stat()
    return (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)


class ProductCensus:
    """Identify every sampled product descendant or explicitly registered helper."""

    def __init__(self, pins, *, rebuilt_resident=False):
        self.pins = {}
        self.rebuilt_resident = rebuilt_resident
        self.resident_pin = None
        for role, spelling, digest in pins:
            path = Path(spelling)
            if role not in ROLES or not path.is_absolute() or not re.fullmatch(r"[a-f0-9]{64}", digest):
                raise ValueError("image pin requires ROLE ABSOLUTE_PATH LOWERCASE_SHA256")
            path = path.resolve(strict=True)
            if path in self.pins or not path.is_file() or not os.access(path, os.X_OK):
                raise ValueError(f"duplicate or non-executable image: {path}")
            identity = file_identity(path)
            if sha256(path) != digest:
                raise ValueError(f"image digest mismatch: {path}")
            subprocess.run(["/usr/bin/codesign", "--verify", "--strict", path], check=True, timeout=10)
            self.pins[path] = (role, digest, identity)
            if role == "resident" and rebuilt_resident:
                signature = subprocess.run(["/usr/bin/codesign", "-dv", "--verbose=4", "--arch", "arm64", path],
                                           capture_output=True, text=True, check=True, timeout=10).stderr
                match = re.search(r"^CDHash=([a-f0-9]{40})$", signature, re.MULTILINE)
                if match is None:
                    raise ValueError(f"missing arm64 CodeDirectory hash: {path}")
                self.resident_pin = (path, match[1])
        roles = [role for role, _, _ in self.pins.values()]
        if roles.count("resident") != 1:
            raise ValueError("pin exactly one resident image")
        self.verify_unchanged()

    def verify_unchanged(self):
        for path, (_, _, identity) in self.pins.items():
            if file_identity(path) != identity:
                raise ValueError(f"pinned image changed during collection: {path}")

    def collect(self, processes, resident_pid, helper_pids=(), required_roles=()):
        roots = (resident_pid, *helper_pids)
        pids = sorted({pid for root in roots for pid in processes.subtree(root)})
        measured = []
        for pid in pids:
            cdhash = None
            if pid == resident_pid and self.resident_pin is not None:
                path, expected = self.resident_pin
                cdhash = processes.code_directory_hash(pid)
                if cdhash != expected:
                    raise ValueError(f"PID {pid} CodeDirectory differs from the pinned resident")
            else:
                path = Path(processes.executable(pid)).resolve(strict=True)
            if path not in self.pins:
                raise ValueError(f"unregistered product PID {pid} image: {path}")
            role, digest, _ = self.pins[path]
            if (pid == resident_pid) != (role == "resident"):
                raise ValueError(f"wrong resident PID or image assignment for PID {pid}: {path}")
            identity = {"code_directory_hash": cdhash, "image_identity": "kernel-code-directory"} if cdhash else {}
            measured.append({**processes.measure(pid), "role": role, "image": str(path), "sha256": digest, **identity})
        missing = set(required_roles) - {process["role"] for process in measured}
        if missing:
            raise ValueError(f"required product roles absent: {', '.join(sorted(missing))}")
        return {**product_totals(measured), "resident_pid": resident_pid, "registered_root_pids": roots}


def sample_phase(output, phase, count, census, resident_pid, helper_pids=(), required_roles=()):
    with Samples(lambda processes: census.collect(processes, resident_pid, helper_pids, required_roles),
                 phase=phase) as observed:
        observed.ensure_samples(count)
    census.verify_unchanged()
    rows = observed.samples[:count]
    output.mkdir(mode=0o700)
    (output / "samples.jsonl").write_text("".join(json.dumps(row) + "\n" for row in rows))
    summary = {
        "scope": "process accounting only; product gate unevaluated",
        "phase": phase,
        "samples": len(rows),
        "sampling_interval_seconds": INTERVAL,
        "macos": platform.mac_ver()[0],
        "architecture": platform.machine(),
        "collector_source_sha256": sha256(Path(__file__)),
        "sampler_source_sha256": sha256(Path(__file__).with_name("macos_headless_measurement.py")),
        "resident_pid": resident_pid,
        "registered_root_pids": (resident_pid, *helper_pids),
        "required_roles": sorted(required_roles),
        "pins": [{"role": role, "path": str(path), "sha256": digest}
                 for path, (role, digest, _) in census.pins.items()],
        "peak_rss_bytes": max(row["product_rss_bytes"] for row in rows),
        "peak_physical_footprint_bytes": max(row["product_physical_footprint_bytes"] for row in rows),
    }
    (output / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")
    return rows


def stop(proc):
    if proc.poll() is None:
        proc.terminate()
    proc.wait(timeout=5)


def self_test(output):
    """Use signed OS executables to model a resident, child broker and external bridge."""
    output.mkdir(mode=0o700)
    pins = []
    for role, path in (("resident", Path("/bin/zsh")), ("broker", Path("/bin/sleep")), ("bridge", Path("/bin/cat"))):
        pins.append((role, path, sha256(path)))

    def expect_refusal(label, reason, function):
        try:
            function()
        except ValueError as error:
            if reason in str(error):
                refusals[label] = str(error)
                return
            raise
        raise AssertionError(f"{label} was accepted")

    refusals = {}
    census = ProductCensus(pins)
    with ExitStack() as cleanup:
        resident = subprocess.Popen(["/bin/zsh", "-f", "-c", 'read -r _'], stdin=subprocess.PIPE)
        cleanup.callback(resident.stdin.close)
        cleanup.callback(stop, resident)
        before = sample_phase(output / "idle-zero", "idle-zero", 3, census, resident.pid)
        assert all([p["role"] for p in row["product"]] == ["resident"] for row in before)
        rebuilt = ProductCensus(pins, rebuilt_resident=True)
        code_identity = sample_phase(output / "kernel-code-identity", "idle-zero", 2, rebuilt, resident.pid)
        assert all(row["product"][0]["image_identity"] == "kernel-code-directory" for row in code_identity)

        # The resident stays up while the sampler includes one required helper
        # outside its subtree. A separate stub tests discovery of a child broker.
        bridge = subprocess.Popen(["/bin/cat"], stdin=subprocess.PIPE)
        cleanup.callback(bridge.stdin.close)
        cleanup.callback(stop, bridge)
        expect_refusal("wrong-resident-cdhash", "CodeDirectory differs", lambda: sample_phase(
            output / "wrong-cdhash", "idle-zero", 2, rebuilt, bridge.pid))
        rows = sample_phase(output / "external-helper", "turn-two", 3, census, resident.pid, (bridge.pid,), ("bridge",))
        assert all({p["pid"] for p in row["product"]} == {resident.pid, bridge.pid} for row in rows)
        assert all(row["product_rss_bytes"] == sum(p["rss_bytes"] for p in row["product"]) for row in rows)
        expect_refusal("unregistered-executable", "unregistered product PID", lambda: sample_phase(
            output / "unexpected", "turn-two", 2, ProductCensus(pins[:1]), resident.pid, (bridge.pid,)))
        expect_refusal("missing-broker", "required product roles absent: broker", lambda: sample_phase(
            output / "missing", "turn-two", 2, census, resident.pid, required_roles=("broker",)))
        expect_refusal("wrong-pin", "image digest mismatch", lambda: ProductCensus(
            [("resident", "/bin/zsh", "0" * 64)]))

        tree = subprocess.Popen(["/bin/zsh", "-f", "-c", '/bin/sleep 30 & read -r _; kill "$!"; wait'],
                                stdin=subprocess.PIPE)
        try:
            # Let the child exec before establishing its measurement window.
            deadline = monotonic() + 5
            processes = DarwinProcesses()
            while True:
                children = processes.subtree(tree.pid)[1:]
                if children and processes.executable(children[0]) == "/bin/sleep":
                    break
                if monotonic() >= deadline:
                    raise TimeoutError("child broker did not start")
                sleep(0.02)
            rows = sample_phase(output / "all-required", "turn-two", 3, census, tree.pid,
                                (bridge.pid,), ("broker", "bridge"))
            assert all({p["pid"] for p in row["product"]} == {tree.pid, bridge.pid, children[0]} for row in rows)
            duplicated = census.collect(processes, tree.pid, (bridge.pid, children[0]), ("broker", "bridge"))
            assert len(duplicated["product"]) == 3
        finally:
            tree.stdin.close()
            tree.wait(timeout=5)
    (output / "refusals.json").write_text(json.dumps(refusals, indent=2) + "\n")
    print(f"PASS process accounting self-test ({output})")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_subparsers(dest="mode", required=True)
    sample = modes.add_parser("sample", help="observe a phase of an externally driven run")
    sample.add_argument("--image", nargs=3, action="append", metavar=("ROLE", "ABSOLUTE_PATH", "SHA256"), required=True)
    sample.add_argument("--resident-pid", type=int, required=True)
    sample.add_argument("--helper-pid", type=int, action="append", default=[])
    sample.add_argument("--require-role", choices=ROLES, action="append", default=[])
    sample.add_argument("--rebuilt-resident", action="store_true", help="identify an Amu rebuilt resident by kernel CDHash")
    sample.add_argument("--phase", required=True)
    sample.add_argument("--count", type=int, default=5)
    sample.add_argument("output", type=Path)
    modes.add_parser("self-test", help="verify accounting with signed local stand-ins").add_argument("output", type=Path)
    args = parser.parse_args()
    output = args.output.resolve()
    if platform.system() != "Darwin" or platform.machine() != "arm64":
        parser.error("requires Darwin arm64")
    if (ROOT / ".agent-output") not in output.parents or output.exists():
        parser.error("use a fresh output directory inside the worktree .agent-output")
    if args.mode == "self-test":
        self_test(output)
    else:
        if args.count < 2 or any(pid < 1 for pid in (args.resident_pid, *args.helper_pid)):
            parser.error("sample requires at least two observations and positive process IDs")
        sample_phase(output, args.phase, args.count, ProductCensus(args.image, rebuilt_resident=args.rebuilt_resident), args.resident_pid,
                     args.helper_pid, args.require_role)


if __name__ == "__main__":
    main()
