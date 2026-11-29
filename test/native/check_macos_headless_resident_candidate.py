#!/usr/bin/env python3
"""Exercise the packaged Itonami app using the pinned first-party Amu controller."""

import argparse
import errno
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import platform
import struct
import subprocess

from statistics import median

from check_macos_headless_fixture import dump, metrics
from macos_headless_measurement import INTERVAL, DarwinProcesses, Samples, product_totals
from measure_macos_headless_product import ProductCensus, sha256


ROOT = Path(__file__).resolve().parents[2]
AMU_REVISION = "257586f2b03513b4ed2fbdc6edcdb5ac3341eba6"
CONTROLLER_SHA = "a9bb4c509f03e8ea120d96a5436280d4fc686630d67017b672c1a1d79ef65e3d"
CLI_SHA = "745a688ca63f34ae9b95f844ba665ebbbe939ecab5b06b5ecf2db5fa31ba2b4d"
ANSWER = b"fixture answer".hex()
ZERO_ID = "0" * 32
STARTUP_INTERVAL = 0.02
SCALE_COUNTS = (0, 1, 10, 100)
SCALE_TURNS = 8
SCALE_QUESTION = "Record the synthetic assembly label."


def first_party_controller(checkout):
    script = checkout / "scripts/seed/check-macos-resident.py"
    revision = subprocess.check_output(["git", "-C", checkout, "rev-parse", "HEAD"], text=True).strip()
    assert revision == AMU_REVISION and sha256(script) == CONTROLLER_SHA
    spec = importlib.util.spec_from_file_location("amu_resident_test_controller", script)
    controller = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(controller)
    return controller


def request_digest(prompt):
    model, system, prompt = b":synthetic/model", b"Itonami headless resident v1", prompt.encode("ascii")
    payload = model + system + prompt
    header = struct.pack("<4s15I", b"KLM1", 1, 11, len(model), len(system), len(prompt), 42, 125,
                         len(payload), 65536, 0, 0, 0, 0, 0, 0)
    return hashlib.sha256(header + payload).hexdigest()


def startup_snapshot(processes, root_pid, pinned, resident_cdhash):
    measured = []
    try:
        for pid in processes.subtree(root_pid):
            image = Path(processes.executable(pid)).resolve()
            if image in pinned:
                role, digest = pinned[image]
            elif pid != root_pid and processes.code_directory_hash(pid) == resident_cdhash:
                role, digest = "resident", None
            else:
                role, digest = "startup_preflight", None
            measured.append({**processes.measure(pid), "role": role, "image": image.name, "sha256": digest})
    except OSError as error:
        if error.errno not in (errno.ESRCH, errno.ENOENT):
            raise
        # A short-lived child can exit during the census. Keep the gap visible
        # instead of counting a partial tree as a simultaneous total.
        return {"incomplete_process_transition": True}
    transient = [row for row in measured if row["role"] not in ("launcher_and_broker", "resident")]
    return {**product_totals(measured), "transient_rss_bytes": sum(row["rss_bytes"] for row in transient),
            "transient_footprint_bytes": sum(row["physical_footprint_bytes"] for row in transient)}


def run(amu, package, output, sessions=None):
    output.mkdir(mode=0o700)
    bundle = package / "headless-resident"
    launcher = package / "bin/itonami-agent"
    cli, guest = (bundle / name for name in ("amu-cli.macho", "resident.macho"))
    build = dict(line.split("=", 1) for line in (bundle / "build-receipt.txt").read_text().splitlines())
    receipt_sha = sha256(bundle / "amu-receipt.json")
    assert build["amu_revision"] == AMU_REVISION and receipt_sha == build["amu_receipt_sha256"]
    assert sha256(launcher) == build["launcher_sha256"] and build["amu_launcher_and_broker_sha256"] == CLI_SHA
    census = ProductCensus([("launcher", cli, CLI_SHA), ("resident", guest, build["resident_sha256"])],
                           rebuilt_resident=True)
    pinned = {cli: ("launcher_and_broker", CLI_SHA),
              bundle / "amu-full-root.macho": ("rebuild_compiler", build["compiler_sha256"]),
              bundle / "kotoba-packager-root.macho": ("rebuild_packager", build["packager_sha256"]),
              Path("/usr/bin/codesign"): ("signature_tool", None)}
    state = output / "state"
    stage = output / "stage"
    stage.mkdir(mode=0o700)
    state_id = amu.initialize(cli, state)
    transcript = []
    process_info = DarwinProcesses()

    def application_head(session):
        return state / amu.PROFILE / "app" / f"{session:032x}" / "data" / "head"

    second_pending = application_head(2).with_name("pending")

    class Product(amu.Resident):
        def __init__(self, name):
            self.diagnostics = output / f"{name}.stderr"
            with self.diagnostics.open("wb") as log:
                self.process = subprocess.Popen([launcher, "headless", "resident", state, state_id, "--staging-root", stage],
                                                stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=log, bufsize=0,
                                                env={"PATH": "/usr/bin:/bin", "LC_ALL": "C"})
            self.pid = self.generation = None
            self.artifact = build["resident_sha256"]

        def send_input(self, pair, message):
            self.write(amu.controller_record(1, pair, message.encode("ascii")))

        def app(self, session, operation, message, observed):
            pair = amu.ids(session, operation)
            self.send_input(pair, message)
            self.expect(2, pair, b"")
            assert f"itonami:{observed}\n" in self.log(), self.log()

        def prepare(self, session, number, question, history):
            pair = amu.ids(session, number)
            identifier = pair[16:].hex()
            prompt = "".join(f"user: {text}\nassistant: fixture answer\n" for text in history) + f"user: {question}"
            self.app(session, number + 100, f"prepare|{identifier}|{question.encode().hex()}",
                     f"prepared|{identifier}|{prompt.encode().hex()}")
            return pair, prompt

        def submit(self, session, number, question, history, samples):
            pair, prompt = self.prepare(session, number, question, history)
            authority = self.approval(pair, prompt, request=request_digest(prompt))
            self.write(authority)
            self.expect(3, pair, b"")
            identifier = pair[16:].hex()
            samples.capture(process_info, "before-input")
            self.send_input(pair, f"generate|{identifier}")
            result = amu.result_payload(self.expect(4, pair), 1)
            samples.capture(process_info, "broker-commit")
            self.expect(9, pair, b"")
            self.expect(2, pair, b"")
            assert f"itonami:saved|{identifier}|{ANSWER}|7|1\n" in self.log(), self.log()
            head = application_head(session)
            expected = identifier + "\n" + "".join(f"{text.encode().hex()}|{ANSWER}\n" for text in [*history, question][-4:])
            assert head.read_text() == expected
            samples.capture(process_info, "guest-head")
            result_path = output / f"turn-{number}.klr1"
            result_path.write_bytes(result[4:])
            transcript.append({"pid": self.pid, "generation": self.generation, "pair": pair.hex(),
                               "authority_sha256": hashlib.sha256(authority).hexdigest(),
                               "request_sha256": request_digest(prompt), "result_sha256": sha256(result_path),
                               "guest_head_sha256": sha256(head), "broker_commit": True, "reply_sent": True,
                               "usage": struct.unpack_from("<QQ", result, 36)})
            return authority, result

    with Product("initial") as current:
        launcher_pid = current.process.pid
        with Samples(lambda p: startup_snapshot(p, launcher_pid, pinned, census.resident_pin[1]),
                     phase="rebuild-startup", interval=STARTUP_INTERVAL) as startup:
            identity = current.start()
        assert not list(stage.iterdir())

        def snapshot(processes):
            result = census.collect(processes, current.pid, (launcher_pid,), ("launcher",))
            for row in result["product"]:
                row["image"] = Path(row["image"]).name
                if row["role"] == "launcher":
                    row["role"] = "launcher_and_broker"
            result["fixture_controller"] = processes.measure(os.getpid())
            return result

        with Samples(snapshot, phase="ready") as observed:
            if sessions is None:
                old_grant, completion, original_heads, pending_sha = acceptance(
                    current, observed, application_head, second_pending, amu)
            else:
                scale = measure_scale(current, observed, process_info, application_head, sessions)
        if sessions is not None:
            current.calls(SCALE_TURNS)
            current.finish(0, eof=True)
            assert not list(stage.iterdir())
            census.verify_unchanged()
            scale.update(build=build, startup=startup_metrics(startup.samples), turns=transcript)
            write_samples(output, observed.samples, startup.samples)
            dump(output / "summary.json", scale)
            return scale
        current.kill()

    with Product("restarted") as current:
        restarted = current.start()
        assert restarted[0] != identity[0] and restarted[1] != identity[1]
        current.write(old_grant)
        current.expect(5, amu.ids(1, 1), amu.u32(1))
        current.calls(0)
        current.app(1, 203, "open", f"opened|{2:032x}|2|{2:032x}")
        current.app(2, 204, "open", f"opened|{ZERO_ID}|0|{1:032x}")
        current.prepare(2, 1, "Keep Beta.", [])
        pair = amu.ids(1, 2)
        current.lookup(pair, 10, completion)
        for _ in range(2):
            current.write(amu.controller_record(4, pair))
            current.expect(11, pair, b"")
            current.expect(2, pair, b"")
        assert current.log().count(f"itonami:already-applied|{pair[16:].hex()}\n") == 2
        assert (application_head(1).read_bytes(), application_head(2).exists()) == original_heads
        assert sha256(second_pending) == pending_sha
        current.calls(0)
        current.finish(0, eof=True)

    for case, session in (("missing", 3), ("denied", 4)):
        with Product(case) as current:
            current.start()
            pair, prompt = current.prepare(session, 1, "Refusal control.", [])
            if case == "denied":
                wrong_digest = current.approval(pair, prompt, request="0" * 64)
                current.write(wrong_digest)
                current.expect(3, pair, b"")
            current.send_input(pair, f"generate|{pair[16:].hex()}")
            current.expect(5, pair, amu.u32(1))
            current.finish(69)
            current.calls(0)
            assert "itonami:saved|" not in current.log()
    with Product("refusal-restart") as current:
        current.start()
        for session in (3, 4):
            current.lookup(amu.ids(session, 1), 8, b"")
            current.app(session, 209, "open", f"opened|{ZERO_ID}|0|{1:032x}")
            current.app(session, 210, f"prepare|{2:032x}|41", "refused|unresolved")
        current.calls(0)
        current.finish(0, eof=True)

    census.verify_unchanged()
    assert not list(stage.iterdir())
    assert len({turn["authority_sha256"] for turn in transcript}) == 2
    write_samples(output, observed.samples, startup.samples)
    summary = {
        "scope": "pre-release fixed-response product candidate", "build": build,
        "launcher_and_broker_sha256": CLI_SHA, "upstream_receipt_sha256": receipt_sha,
        "initial": identity, "initial_launcher_and_broker_pid": launcher_pid,
        "restarted": restarted, "phase_samples": metrics(observed.samples),
        "independent_session_pending_sha256": pending_sha, "startup": startup_metrics(startup.samples),
        "turns": transcript, "provider_calls": 2,
        "zero_dispatch_controls": ["same-generation replay", "old-generation replay", "missing authority",
                                   "denied request", "recovery delivery twice", "refusal restart"],
    }
    dump(output / "summary.json", summary)
    print(f"PASS candidate product entry and fixed-response controls ({output})")
    return summary


def acceptance(current, observed, application_head, second_pending, amu):
    observed.idle("idle-zero")
    current.app(1, 201, "open", f"opened|{ZERO_ID}|0|")
    observed.idle("idle-one-open")
    observed.phase = "turn-one"
    old_grant, _ = current.submit(1, 1, "Keep Alpha.", [], observed)
    observed.ensure_samples()
    observed.phase = "turn-two"
    _, completion = current.submit(1, 2, "Summarize Alpha.", ["Keep Alpha."], observed)
    observed.ensure_samples()
    observed.idle("idle-one-after-two")
    current.app(2, 202, "open", f"opened|{ZERO_ID}|0|")
    current.prepare(2, 1, "Keep Beta.", [])
    current.app(1, 203, "open", f"opened|{2:032x}|2|{2:032x}")
    current.app(2, 204, "open", f"opened|{ZERO_ID}|0|{1:032x}")
    observed.idle("idle-two-open")
    current.write(old_grant)
    current.expect(5, amu.ids(1, 1), amu.u32(6))
    current.calls(2)
    original_heads = (application_head(1).read_bytes(), application_head(2).exists())
    pending_sha = sha256(second_pending)
    assert second_pending.read_text() == f"{1:032x}|{b'Keep Beta.'.hex()}"
    assert not original_heads[1]
    return old_grant, completion, original_heads, pending_sha


def write_samples(output, steady, startup):
    for name, samples in (("samples.jsonl", steady), ("startup-samples.jsonl", startup)):
        (output / name).write_text("".join(json.dumps(row) + "\n" for row in sorted(samples, key=lambda row: row["t_s"])))


def startup_metrics(samples):
    complete = [row for row in samples if "product" in row]
    stages = {}
    for row in complete:
        roles = {process["role"] for process in row["product"]}
        stage = next((name for name in ("resident", "signature_tool", "rebuild_packager", "rebuild_compiler",
                                        "launcher_and_broker") if name in roles), "startup_preflight")
        summary = stages.setdefault(stage, {"samples": 0, "rss_peak_bytes": 0, "footprint_peak_bytes": 0})
        summary["samples"] += 1
        summary["rss_peak_bytes"] = max(summary["rss_peak_bytes"], row["product_rss_bytes"])
        summary["footprint_peak_bytes"] = max(summary["footprint_peak_bytes"], row["product_physical_footprint_bytes"])
    return {
        "interval_seconds": STARTUP_INTERVAL, "samples": len(complete), "incomplete": len(samples) - len(complete),
        "observed_role_phases": stages,
        "observed_rss_peak_bytes": max(row["product_rss_bytes"] for row in complete),
        "observed_footprint_peak_bytes": max(row["product_physical_footprint_bytes"] for row in complete),
        "observed_transient_rss_peak_bytes": max(row["transient_rss_bytes"] for row in complete),
    }


def measure_scale(current, samples, processes, application_head, sessions):
    samples.idle("scale-ready-zero")
    enrollment_rss = [samples.capture(processes, "enrollment-0")["product_rss_bytes"]]
    samples.phase = "scale-enroll"
    for session in range(1, sessions + 1):
        current.prepare(session, 1, SCALE_QUESTION, [])
        pending = application_head(session).with_name("pending")
        assert pending.read_text() == f"{1:032x}|{SCALE_QUESTION.encode().hex()}"
        assert not application_head(session).exists()
        enrollment_rss.append(samples.capture(processes, f"enrollment-{session}")["product_rss_bytes"])
    samples.idle("scale-idle")

    # Move the same eight-turn workload through one probe at every N. The
    # first enrolled session is the probe, or a new session if N is zero.
    samples.phase = "scale-active"
    history = []
    for number in range(1, SCALE_TURNS + 1):
        current.submit(1, number, SCALE_QUESTION, history, samples)
        history = [*history, SCALE_QUESTION][-4:]
    samples.idle("scale-post-load-idle")
    for session in range(2, sessions + 1):
        assert not application_head(session).exists()
        assert application_head(session).with_name("pending").read_text() == f"{1:032x}|{SCALE_QUESTION.encode().hex()}"

    def phase(label):
        rows = [row for row in samples.samples if row["phase"] == label]
        return {"samples": len(rows), "rss_median_bytes": median(row["product_rss_bytes"] for row in rows),
                "rss_peak_bytes": max(row["product_rss_bytes"] for row in rows),
                "footprint_median_bytes": median(row["product_physical_footprint_bytes"] for row in rows),
                "footprint_peak_bytes": max(row["product_physical_footprint_bytes"] for row in rows)}

    return {
        "sessions_at_idle": sessions, "sessions_during_active_load": max(1, sessions),
        "max_simultaneous_requests": 1, "active_turns": SCALE_TURNS, "active_sessions": 1,
        "resident_pid": current.pid, "launcher_and_broker_pid": current.process.pid,
        "zero": phase("scale-ready-zero"), "idle": phase("scale-idle"), "active": phase("scale-active"),
        "post_load_idle": phase("scale-post-load-idle"), "enrollment_rss_bytes": enrollment_rss,
        "largest_observed_enrollment_step_bytes": max((b - a for a, b in zip(enrollment_rss, enrollment_rss[1:])), default=0),
    }


def scale_trials(upstream, package, output, repeat):
    trials = []
    for number in range(1, repeat + 1):
        rows = [run(upstream, package, output / f"trial-{number}-sessions-{sessions}", sessions) for sessions in SCALE_COUNTS]
        trials.append({"measurements": rows,
                       "bands": [session_cost(a, b) for a, b in zip(rows, rows[1:])],
                       "overall": [session_cost(rows[0], row) for row in rows[1:]]})
    cap = 1_000_000
    passed = all(value < cap for trial in trials for row in (*trial["bands"], *trial["overall"])
                 for key, value in row.items() if key.endswith("_rss_per_added_session")) and all(
        row["largest_observed_enrollment_step_bytes"] < cap for trial in trials for row in trial["measurements"])
    print(f"{'PASS' if passed else 'FAIL'} observed per-added-session RSS < {cap} B ({repeat} trials)")
    return {"strict_rss_per_added_session_limit_bytes": cap, "observed_gate_passed": passed, "trials": trials}


def session_cost(left, right):
    start, end = left["sessions_at_idle"], right["sessions_at_idle"]
    return {"from": start, "to": end, **{
        f"{phase}_rss_per_added_session": (right[phase][metric] - left[phase][metric]) / (end - start)
        for phase, metric in (("idle", "rss_median_bytes"), ("active", "rss_peak_bytes"),
                              ("post_load_idle", "rss_median_bytes"))}}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("amu_checkout", type=Path)
    parser.add_argument("package", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--runs", type=int, default=3)
    parser.add_argument("--scale", action="store_true", help="measure 0/1/10/100 isolated sessions in each trial")
    args = parser.parse_args()
    if args.runs < 1:
        parser.error("provide at least one run")
    output = args.output.resolve()
    assert (ROOT / ".agent-output") in output.parents
    output.mkdir(mode=0o700)
    upstream = first_party_controller(args.amu_checkout.resolve())
    if args.scale:
        dump(output / "summary.json", scale_trials(upstream, args.package.resolve(), output, args.runs))
        raise SystemExit(0)
    runs = [run(upstream, args.package.resolve(), output / f"run-{number}") for number in range(1, args.runs + 1)]
    passed = all(item["phase_samples"]["idle_one_under_20m_observed"] for item in runs)
    dump(output / "summary.json", {"idle_gate_max_bytes": 20_000_000, "product_idle_gate_passed": passed,
                                  "host": platform.node(), "architecture": platform.machine(),
                                  "os": subprocess.check_output(["/usr/bin/sw_vers"], text=True).strip(),
                                  "python": platform.python_version(), "ready_sampling_interval_seconds": INTERVAL,
                                  "controller_sha256": sha256(Path(__file__)), "runs": runs})
    print(f"{'PASS' if passed else 'FAIL'} 20,000,000-byte one-session idle RSS gate ({len(runs)} runs)")
