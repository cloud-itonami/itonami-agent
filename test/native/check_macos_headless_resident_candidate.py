#!/usr/bin/env python3
"""Exercise the packaged Itonami app using the pinned first-party Amu controller."""

import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import struct
import subprocess

from check_macos_headless_fixture import dump, metrics
from macos_headless_measurement import Samples
from measure_macos_headless_product import ProductCensus, sha256


ROOT = Path(__file__).resolve().parents[2]
AMU_REVISION = "52794e0964e97d77792a828598979f0ae982816d"
CONTROLLER_SHA = "892116eac95a49d8fb15587cc8e71b380ab8a13adb3f213b2280cacfa9e6ec22"
CLI_SHA = "db281962428f2fb4f44272fa2d432f2359df573f1ea7ede87bc86890714bdb4d"
ANSWER = b"fixture answer".hex()
ZERO_ID = "0" * 32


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


def run(amu, package, output):
    bundle = package / "headless-resident"
    launcher = package / "bin/itonami-agent"
    cli, guest = (bundle / name for name in ("amu-cli.macho", "resident.macho"))
    build = dict(line.split("=", 1) for line in (bundle / "build-receipt.txt").read_text().splitlines())
    receipt_sha = sha256(bundle / "amu-receipt.json")
    assert build["amu_revision"] == AMU_REVISION and receipt_sha == build["amu_receipt_sha256"]
    assert sha256(launcher) == build["launcher_sha256"] and build["amu_launcher_and_broker_sha256"] == CLI_SHA
    census = ProductCensus([("launcher", cli, CLI_SHA), ("resident", guest, build["resident_sha256"])],
                           rebuilt_resident=True)
    state = output / "state"
    state_id = amu.initialize(cli, state)
    transcript = []

    class Product(amu.Resident):
        def __init__(self, name):
            self.diagnostics = output / f"{name}.stderr"
            with self.diagnostics.open("wb") as log:
                self.process = subprocess.Popen([launcher, "headless", "resident", state, state_id],
                                                stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=log, bufsize=0)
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

        def submit(self, session, number, question, history):
            pair, prompt = self.prepare(session, number, question, history)
            authority = self.approval(pair, prompt, request=request_digest(prompt))
            self.write(authority)
            self.expect(3, pair, b"")
            identifier = pair[16:].hex()
            self.send_input(pair, f"generate|{identifier}")
            result = amu.result_payload(self.expect(4, pair), 1)
            self.expect(9, pair, b"")
            self.expect(2, pair, b"")
            assert f"itonami:saved|{identifier}|{ANSWER}|7|1\n" in self.log(), self.log()
            transcript.append({"pid": self.pid, "generation": self.generation, "pair": pair.hex(),
                               "authority_sha256": hashlib.sha256(authority).hexdigest(),
                               "request_sha256": request_digest(prompt), "result_sha256": hashlib.sha256(result).hexdigest(),
                               "usage": [7, 1]})
            return authority, result

    with Product("initial") as current:
        identity = current.start()
        snapshot = lambda processes: census.collect(processes, current.pid, (current.process.pid,), ("launcher",))
        with Samples(snapshot) as observed:
            observed.idle("idle-zero")
            current.app(1, 201, "open", f"opened|{ZERO_ID}|0|")
            observed.idle("idle-one-open")
            observed.phase = "turn-one"
            old_grant, _ = current.submit(1, 1, "Keep Alpha.", [])
            observed.ensure_samples()
            observed.phase = "turn-two"
            _, completion = current.submit(1, 2, "Summarize Alpha.", ["Keep Alpha."])
            observed.ensure_samples()
            observed.idle("idle-one-after-two")
            current.app(2, 202, "open", f"opened|{ZERO_ID}|0|")
            observed.idle("idle-two-open")
            current.submit(2, 1, "Keep Beta.", [])
            observed.idle("idle-two-after-turn")
        current.write(old_grant)
        current.expect(5, amu.ids(1, 1), amu.u32(6))
        current.calls(3)
        current.kill()

    with Product("restarted") as current:
        restarted = current.start()
        assert restarted[0] != identity[0] and restarted[1] != identity[1]
        current.write(old_grant)
        current.expect(5, amu.ids(1, 1), amu.u32(1))
        current.calls(0)
        current.app(1, 203, "open", f"opened|{2:032x}|2|{2:032x}")
        current.app(2, 204, "open", f"opened|{1:032x}|1|{1:032x}")
        pair = amu.ids(1, 2)
        current.lookup(pair, 10, completion)
        current.write(amu.controller_record(4, pair))
        current.expect(11, pair, b"")
        current.expect(2, pair, b"")
        assert f"itonami:already-applied|{pair[16:].hex()}\n" in current.log()
        current.calls(0)
        current.submit(1, 3, "Resume Alpha.", ["Keep Alpha.", "Summarize Alpha."])
        current.submit(2, 2, "Resume Beta.", ["Keep Beta."])
        current.calls(2)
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
    (output / "samples.jsonl").write_text("".join(json.dumps(row) + "\n" for row in observed.samples))
    dump(output / "summary.json", {"scope": "pre-release fixed-response product candidate", "build": build,
                                  "launcher_and_broker_sha256": CLI_SHA, "upstream_receipt_sha256": receipt_sha,
                                  "initial": identity, "restarted": restarted, "phase_samples": metrics(observed.samples),
                                  "turns": transcript, "zero_dispatch_controls": ["same-generation replay", "old-generation replay",
                                      "missing authority", "denied request", "recovery delivery", "refusal restart"]})
    print(f"PASS candidate product entry and fixed-response controls ({output})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("amu_checkout", type=Path)
    parser.add_argument("package", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    output = args.output.resolve()
    assert (ROOT / ".agent-output") in output.parents
    output.mkdir(mode=0o700)
    run(first_party_controller(args.amu_checkout.resolve()), args.package.resolve(), output)
