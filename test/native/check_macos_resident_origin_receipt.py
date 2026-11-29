#!/usr/bin/env python3
"""Run the Itonami receipt consumer against the exact signed Amu #1908 fixture."""

import argparse
from dataclasses import replace
import io
import json
import os
from pathlib import Path
import platform
import runpy
import signal
import struct
import subprocess
import sys
import tarfile
import zipfile

from macos_headless_measurement import DarwinProcesses
from measure_macos_headless_product import ROOT, arm64_cdhash, sha256
from resident_origin_receipt import Attempt, MODEL, NODE, decode_lookup, digest, require


REVISION = "6fc38def98ee6dc61f2d762b4033fa36ef94826c"
RUN = 46281051433
JOB = 141403075527
ARTIFACT = 15318193189
ZIP_SHA = "5ba926a3f73f17067a7516294841a98b713b60eedcf95a7ac6920f49060c300e"
TAR_SHA = "b9eb7a01c38be75a2c335fb832f2e8d3eb7828aa026f88099b8b733574ce00e7"
MANIFEST_SHA = "93a416c5e0db7e7ce7c3908bb91fcd37cde022136912f5448cce3dfb2a5966cc"
DRIVER_SHA = "37d9bf3d3ede5fb939e2592f81266a8b72d0d1800cb5fabce8d5b89e5ed5d467"
TAR = "darwin-resident-arm64.tar.gz"
ROLES = {"launcherAndBroker": "amu-cli.macho", "resident": "resident.macho",
         "compiler": "amu-full-root.macho", "packager": "kotoba-packager-root.macho",
         "providerFixture": "amu-resident-provider-fixture.macho"}
SOURCES = {"llm-v1-darwin-resident.kotoba": "fixtureSourceSha256",
           "macos-resident-provider-fixture.kotoba": "providerFixtureSourceSha256"}
ENV = {"PATH": "/usr/bin:/bin", "LC_ALL": "C"}


def verified_bundle(inputs, destination, driver):
    info = json.loads((inputs / "artifact.json").read_text())
    job = json.loads((inputs / "job.json").read_text())
    workflow = info["workflow_run"]
    require((info["id"], info["name"], info["expired"], info["digest"]) ==
            (ARTIFACT, f"darwin-resident-{REVISION}", False, "sha256:" + ZIP_SHA), "artifact identity mismatch")
    require((workflow["id"], workflow["head_sha"], workflow["repository_id"], workflow["head_repository_id"]) ==
            (RUN, REVISION, 1297097065, 1297097065), "artifact provenance mismatch")
    require((job["id"], job["run_id"], job["head_sha"], job["name"], job["status"], job["conclusion"]) ==
            (JOB, RUN, REVISION, "mac-resident", "completed", "success"), "mac-resident job not verified")
    require(sha256(driver) == DRIVER_SHA and sha256(inputs / "bundle.zip") == ZIP_SHA, "input SHA mismatch")
    with zipfile.ZipFile(inputs / "bundle.zip") as archive:
        require(archive.namelist() == [TAR], "unexpected ZIP members")
        compressed = archive.read(TAR)
    require(digest(compressed) == TAR_SHA, "tar SHA mismatch")
    with tarfile.open(fileobj=io.BytesIO(compressed), mode="r:gz") as tar:
        entries = tar.getmembers()
        require(len(entries) == 8 and {m.name for m in entries} == {*ROLES.values(), *SOURCES, "receipt.json"}
                and all(m.isfile() for m in entries), "unexpected tar members")
        data = {member.name: tar.extractfile(member).read() for member in entries}
    require(digest(data["receipt.json"]) == MANIFEST_SHA, "manifest SHA mismatch")
    pins = json.loads(data["receipt.json"])
    require(pins["sourceRevision"] == REVISION and pins["originReceipt"]["lookupKind"] == 7
            and set(pins["artifacts"]) == set(ROLES), "unexpected manifest")
    destination.mkdir(mode=0o700)
    for path, value in data.items():
        (destination / path).write_bytes(value)
    for role, name in ROLES.items():
        binary = destination / name
        spec = pins["artifacts"][role]
        require((name, digest(data[name]), len(data[name])) ==
                (spec["file"], spec["sha256"], spec["bytes"]), f"bad role: {role}")
        binary.chmod(0o700)
        subprocess.run(["/usr/bin/codesign", "--verify", "--strict", "--arch", "arm64", binary],
                       check=True, timeout=10, env=ENV)
        require(arm64_cdhash(binary) == spec["cdhash"], f"bad CDHash: {role}")
    for name, field in SOURCES.items():
        require(digest(data[name]) == pins[field], f"bad source SHA: {name}")
    return pins


def run(inputs, driver, output):
    bundle = output / "signed"
    pins = verified_bundle(inputs, bundle, driver)
    upstream = runpy.run_path(str(driver))
    cli, image, peer = [bundle / ROLES[role] for role in ("launcherAndBroker", "resident", "providerFixture")]
    peer_hash = pins["registeredProvider"]["tupleSha256"]
    assert digest(upstream["peer_tuple"](peer)) == peer_hash
    assert upstream["code_directory_page_size"](image) == upstream["code_directory_page_size"](peer) == 4096
    output.joinpath("verified.json").write_text(json.dumps({
        "revision": REVISION, "artifact": ARTIFACT, "run": RUN, "job": JOB, "zip_sha256": ZIP_SHA,
        "tar_sha256": TAR_SHA, "manifest_sha256": MANIFEST_SHA, "roles": pins["artifacts"],
    }, indent=2) + "\n")
    state = output / "state"
    staging = output / "stage"
    staging.mkdir(mode=0o700)
    state_id = upstream["initialize"](cli, state)
    processes = DarwinProcesses()
    cases = {}
    identities = {}
    journal = state / upstream["PROFILE"] / "journal"

    def launch(name, registered=False):
        return upstream["Resident"](cli, image, state, state_id, output / f"{name}.stderr", staging=staging,
                                    peer=peer if registered else None,
                                    peer_tuple_digest=peer_hash if registered else None, env=ENV)

    def ready(current, name):
        pid, run_id = current.start()
        launcher = current.process.pid
        resident_pin = processes.code_directory_hash(pid)
        launcher_pin = processes.code_directory_hash(launcher)
        assert pid in processes.subtree(launcher)
        assert launcher_pin == pins["artifacts"]["launcherAndBroker"]["cdhash"]
        assert resident_pin == pins["artifacts"]["resident"]["cdhash"] and not list(staging.iterdir())
        identities[name] = {"launcher_pid": launcher, "resident_pid": pid, "run": run_id,
                            "launcher_cdhash": launcher_pin, "resident_cdhash": resident_pin}

    def arm(current, pair, prompt):
        grant = current.arm(pair, prompt)
        klm = upstream["request"](prompt, upstream["PEER_MODEL"])
        http = upstream["provider_request_body"](prompt)
        return Attempt(pair, current.generation, peer_hash, digest(grant[44:]), digest(http), digest(klm), 42)

    def query(current, attempt, expected):
        current.write(attempt.query())
        decoded = decode_lookup(attempt, *current.read())
        assert decoded.status == expected, decoded.status
        return decoded

    def capture(current, pair):
        raw = current.expect(4, pair)
        current.expect(9, pair, b"")
        current.expect(2, pair, b"")
        assert len(raw) >= 4 and struct.unpack_from("<I", raw)[0] == len(raw) - 4
        return raw[4:]

    def counts(current, prompts=(), commits=0):
        sizes = [upstream["provider_request_size"](prompt) for prompt in prompts]
        _, evidence = upstream["provider_counts"](current, connect=len(sizes),
                                                 submitted=[("started", size) for size in sizes],
                                                 committed=commits, delivered=commits)
        assert evidence["fixtureRequestBytes"] == sizes
        return evidence

    positive_pair, denied_pair, lost_pair, legacy_pair, absent_pair = (
        upstream["ids"](392, turn) for turn in range(1, 6)
    )
    with launch("initial", registered=True) as initial:
        ready(initial, "initial")
        positive = arm(initial, positive_pair, "transport-ok")
        initial.input(positive_pair, "transport-ok")
        live_klr = capture(initial, positive_pair)
        exact = query(initial, positive, "eligible")
        assert exact.klr == live_klr and exact.response_id == "fixture-response-7" and exact.usage == (7, 1, 8)
        assert exact.finish == "stop" and exact.stdout == b"fixture answer\n"
        ineligible = arm(initial, denied_pair, "transport-error")
        initial.input(denied_pair, "transport-error")
        rejected_klr = capture(initial, denied_pair)
        assert query(initial, ineligible, "committed-ineligible").klr == rejected_klr
        initial.kill()
        cases["initial"] = counts(initial, ("transport-ok", "transport-error"), commits=2)

    # The signed provider delays long enough to observe its live identity.
    # Kill only after the peer independently reports the complete request.
    with launch("lost", registered=True) as lost:
        ready(lost, "lost")
        uncertain = arm(lost, lost_pair, "transport-delay-below")
        lost.input(lost_pair, "transport-delay-below")
        lost.wait_log("amu: resident fixture-request-bytes")
        peer_pid = upstream["fixture_child"](lost)
        assert peer_pid is not None
        live_peer = processes.code_directory_hash(peer_pid)
        assert live_peer == pins["artifacts"]["providerFixture"]["cdhash"]
        identities["lost"].update(provider_pid=peer_pid, provider_cdhash=live_peer)
        lost.kill()
        try:
            os.kill(peer_pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        assert lost.process.stdout.read() == b""
        # The launcher may die before its send instrumentation is emitted.
        # The peer's independent byte count is visible before this failpoint.
        lines = lost.log().splitlines()
        sent = upstream["provider_request_size"]("transport-delay-below")
        assert lines.count("amu: resident provider-connect") == 1
        assert [line for line in lines if line.startswith("amu: resident fixture-request-bytes ")] == [
            f"amu: resident fixture-request-bytes {sent}"]
        assert "amu: resident provider-commit" not in lines and "amu: resident provider-delivery" not in lines
        cases["lost"] = {"connectAttempts": 1, "fixtureRequestBytes": [sent], "commits": 0, "deliveries": 0}

    with launch("restart") as restart:
        ready(restart, "restart")
        assert restart.generation != positive.run and restart.pid != identities["initial"]["resident_pid"]
        recovered = query(restart, positive, "eligible")
        assert recovered == exact
        assert query(restart, ineligible, "committed-ineligible").klr == rejected_klr
        assert query(restart, replace(positive, run=restart.generation), "unknown").klr == b""
        assert query(restart, replace(positive, pair=absent_pair), "missing").klr == b""
        assert query(restart, uncertain, "unknown").klr == b""
        restart.finish(0, eof=True)
        cases["lookup_only_restart"] = counts(restart)

    with launch("legacy-writer") as old:
        ready(old, "legacy-writer")
        grant = old.arm(legacy_pair, "ok")
        old.input(legacy_pair, "ok")
        legacy_klr = capture(old, legacy_pair)
        old.calls(1)
        legacy = replace(positive, pair=legacy_pair, run=old.generation, approval_sha256=digest(grant[44:]),
                         klm_sha256=digest(upstream["request"]("ok")))
        old.finish(0, eof=True)
    journal_file = journal / positive_pair[:16].hex() / positive_pair[16:].hex()
    original = journal_file.read_bytes()
    assert original[:4] == b"KRJ3" and len((journal / lost_pair[:16].hex() / lost_pair[16:].hex()).read_bytes()) == 424
    header = b"KRJ2" + original[4:260]
    try:
        for label, offset in (("cross-attempt", 147), ("klr-digest-mismatch", 328)):
            wrong = exact.kor[:offset] + bytes([exact.kor[offset] ^ 1]) + exact.kor[offset + 1:]
            journal_file.write_bytes(upstream["seal_krj3"](original[:424], live_klr, wrong))
            with launch(label) as refused:
                ready(refused, label)
                assert query(refused, positive, "unknown").stdout == b""
                refused.finish(0, eof=True)
                cases[label] = counts(refused)
        journal_file.write_bytes(header + digest(header + live_klr).encode() + upstream["framed"](live_klr))
        with launch("legacy-readback") as old:
            ready(old, "legacy-readback")
            assert query(old, legacy, "legacy-absent").klr == legacy_klr
            assert query(old, positive, "legacy-absent").klr == live_klr
            old.finish(0, eof=True)
            cases["legacy_readback"] = counts(old)
    finally:
        journal_file.write_bytes(original)

    output.joinpath("accepted.klr1").write_bytes(exact.klr)
    output.joinpath("accepted.kor1").write_bytes(exact.kor)
    output.joinpath("restart.klr1").write_bytes(recovered.klr)
    output.joinpath("restart.kor1").write_bytes(recovered.kor)
    output.joinpath("initial.controller.stdout").write_bytes(exact.stdout)
    stdout_path = output / "restart.controller.stdout"
    stdout_path.write_bytes(recovered.stdout)
    stdout_sha = exact.stdout_sha256(stdout_path.read_bytes())
    assert stdout_sha == recovered.stdout_sha256(stdout_path.read_bytes()) and stdout_sha != digest(exact.klr)
    output.joinpath("summary.json").write_text(json.dumps({
        "scope": "Itonami fixture controller, signed Amu synthetic guest and provider",
        "host": platform.node(), "os": subprocess.check_output(["/usr/bin/sw_vers"], text=True).strip(),
        "revision": subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip(),
        "identities": identities, "counts": cases,
        "original_run": positive.run, "pair": positive.pair.hex(), "attempt": 1,
        "approval_sha256": positive.approval_sha256, "klm1_sha256": positive.klm_sha256,
        "http_request_body_sha256": positive.http_body_sha256,
        "klr1_sha256": digest(exact.klr), "kor1_sha256": digest(exact.kor), "stdout_sha256": stdout_sha,
        "recovery_resolver_exchanges": 0, "recovery_new_grants": 0,
        "response": {"status": 200, "id": exact.response_id, "served_model": MODEL.decode(),
                     "node": NODE.decode(), "finish": exact.finish, "usage": exact.usage},
        "legacy": ["live optionless KRJ1", "KRJ2 seeded while stopped from same signed live KRJ3"],
    }, indent=2) + "\n")
    sys.stdout.buffer.write(stdout_path.read_bytes())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("upstream_inputs", type=Path, help="bundle.zip, artifact.json and job.json")
    parser.add_argument("pinned_driver", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    output = args.output.resolve()
    require(platform.system() == "Darwin" and platform.machine() == "arm64", "requires Darwin arm64")
    require(ROOT / ".agent-output" in output.parents, "output must be in the worktree .agent-output")
    output.mkdir(mode=0o700)
    run(args.upstream_inputs.resolve(), args.pinned_driver.resolve(), output)
