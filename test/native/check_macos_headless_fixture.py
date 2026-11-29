#!/usr/bin/env python3
"""Drive and measure the Darwin diagnostic package through its CLI entry."""

import argparse
import ctypes
import hashlib
import http.client
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from pathlib import Path
import platform
import select
import statistics
import subprocess
import sys
import threading
import time


ROOT = Path(__file__).resolve().parents[2]
INTERVAL = 0.1
IDLE_SECONDS = 0.55
FIRST = "Reply with exactly this synthetic code and nothing else: SILVER-73"
SECOND = "What was the synthetic code in the previous answer? Reply with just the code."
RESUME = "Return the previous answer with -resumed appended."
OTHER = "Start the independent session with EMBER-42."


def profile_bytes(name):
    return (f'{{:profile "{name}" :inference {{:provider :stdio-fixture-v1 '
            ':allow true :deny-hosts ["openrouter"]}}\n').encode()


def make_store(path, profiles=("fixture-a", "fixture-b")):
    path.mkdir(mode=0o700)
    (path / "headless-fixture-v1").mkdir(mode=0o700)
    for name in profiles:
        profile = path / "profiles" / name / "itonami.edn"
        profile.parent.mkdir(parents=True, mode=0o700)
        profile.write_bytes(profile_bytes(name))
    return path / "headless-fixture-v1"


def dump(path, value):
    path.write_text(json.dumps(value, indent=2, sort_keys=True) + "\n")


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


class FixtureHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        size = int(self.headers.get("Content-Length", "0"))
        if self.path != "/fixture" or not 0 < size < 65536:
            self.send_error(400)
            return
        request = json.loads(self.rfile.read(size))
        prompt, history = request["prompt"], request["history"]
        if prompt == FIRST:
            answer = "SILVER-73"
        elif prompt == OTHER:
            answer = "EMBER-42"
        elif prompt == SECOND:
            answer = history[-1][1] if history else "no prior answer"
        elif prompt == RESUME:
            answer = history[-1][1] + "-resumed" if history else "no prior answer"
        else:
            answer = "fixture:" + prompt
        # Hold a turn across multiple 100 ms observations, like a provider wait.
        time.sleep(request["delay_seconds"])
        data = json.dumps({"answer": answer}).encode()
        self.send_response(200)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *args):
        pass


def run_provider():
    with HTTPServer(("127.0.0.1", 0), FixtureHandler) as server:
        print(server.server_port, flush=True)
        server.serve_forever()


def read_line(stream):
    if not select.select([stream], [], [], 10)[0]:
        raise TimeoutError("timed out waiting for a native or fixture protocol line")
    data = stream.readline()
    if not data.endswith(b"\n"):
        raise RuntimeError(f"incomplete protocol line: {data[:100]!r}")
    return data[:-1].decode("ascii")


class Resident:
    def __init__(self, package, store, trace):
        self.package, self.store, self.trace = package, store, trace

    def __enter__(self):
        self.proc = subprocess.Popen(
            [str(self.package / "bin/itonami-agent"), "headless", "fixture-stdio"],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, bufsize=0,
            env={"ITONAMI_DIR": str(self.store), "PATH": "/usr/bin:/bin",
                 "KEXE_LOADER": "/no-legacy-loader"},
        )
        return self

    def __exit__(self, *_):
        if self.proc.poll() is None:
            self.proc.kill()
        self.proc.wait(timeout=10)
        for pipe in (self.proc.stdin, self.proc.stdout, self.proc.stderr):
            pipe.close()

    def send(self, *parts):
        line = "\t".join(str(part) for part in parts)
        self.trace.append({"pid": self.proc.pid, "send": line})
        self.proc.stdin.write((line + "\n").encode("ascii"))

    def receive(self):
        line = read_line(self.proc.stdout)
        self.trace.append({"pid": self.proc.pid, "receive": line})
        return line

    def expect(self, line):
        observed = self.receive()
        assert observed == line, (line, observed)

    def request(self, expected, *parts):
        self.send(*parts)
        self.expect(expected)

    def start_turn(self, profile, session, count, prompt, history):
        self.send("turn", profile, session, count, prompt.encode().hex())
        fields = self.receive().split("\t")
        assert fields[:3] == ["provider", f"{profile}.{session}", str(count + 1)], fields
        body = [bytes.fromhex(field).decode() for field in fields[3:]]
        observed = list(zip(body[1::2], body[2::2], strict=True))
        assert body[0] == prompt and observed == history, (body, history)
        return fields[1], count + 1, {"prompt": body[0], "history": observed}

    def turn(self, port, profile, session, count, prompt, history, answer, delay=0, observe=None):
        key, number, request = self.start_turn(profile, session, count, prompt, history)
        if observe is not None:
            observe()
        transport = http.client.HTTPConnection("127.0.0.1", port, timeout=5)
        try:
            transport.request("POST", "/fixture", json.dumps({**request, "delay_seconds": delay}))
            reply = transport.getresponse()
            assert reply.status == 200, reply.status
            completion = json.load(reply)["answer"]
        finally:
            transport.close()
        assert completion == answer, (answer, completion)
        encoded = completion.encode().hex()
        self.request(f"ok\tturn\t{number}\t{encoded}", "answer", key, number, encoded)

    def exit(self, status):
        assert self.proc.wait(timeout=10) == status
        assert self.proc.stderr.read() == b""

    def quit(self):
        self.send("quit")
        self.exit(0)


class RusageInfoV4(ctypes.Structure):
    # macOS sys/resource.h: UUID followed by the rusage_info_v4 counters.
    _fields_ = [("uuid", ctypes.c_uint8 * 16), ("counters", ctypes.c_uint64 * 35)]


class ProcTaskInfo(ctypes.Structure):
    # macOS sys/proc_info.h, PROC_PIDTASKINFO response.
    _fields_ = [("virtual_size", ctypes.c_uint64), ("resident_size", ctypes.c_uint64),
                ("times", ctypes.c_uint64 * 4), ("scheduler_counters", ctypes.c_int32 * 12)]


class DarwinProcesses:
    def __init__(self):
        library = ctypes.CDLL("/usr/lib/libproc.dylib", use_errno=True)
        self.rusage = library.proc_pid_rusage
        self.rusage.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_void_p]
        self.taskinfo = library.proc_pidinfo
        self.taskinfo.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_uint64, ctypes.c_void_p, ctypes.c_int]
        self.children = library.proc_listchildpids
        self.children.argtypes = [ctypes.c_int, ctypes.c_void_p, ctypes.c_int]

    def measure(self, pid):
        task = ProcTaskInfo()
        record = RusageInfoV4()
        if (self.taskinfo(pid, 4, 0, ctypes.byref(task), ctypes.sizeof(task)) != ctypes.sizeof(task)
                or self.rusage(pid, 4, ctypes.byref(record)) != 0):
            error = ctypes.get_errno()
            raise OSError(error, f"cannot sample PID {pid}: {os.strerror(error)}")
        return {"pid": pid, "rss_bytes": task.resident_size,
                "rusage_resident_bytes": record.counters[6], "physical_footprint_bytes": record.counters[7],
                "lifetime_peak_footprint_bytes": record.counters[28]}

    def subtree(self, root):
        result = [root]
        children = (ctypes.c_int * 256)()
        for pid in result:
            n = self.children(pid, children, ctypes.sizeof(children))
            if not 0 <= n < len(children):
                raise RuntimeError(f"incomplete child process census for PID {pid}")
            result.extend(child for child in children[:n] if child and child not in result)
        return result


class Samples:
    def __init__(self, resident, provider_pid):
        self.resident = resident
        self.provider_pid = provider_pid
        self.phase = "startup"
        self.samples = []
        self.available = threading.Condition()
        self.error = None
        self.stop = threading.Event()
        self.thread = threading.Thread(target=self.watch)

    def __enter__(self):
        self.thread.start()
        return self

    def __exit__(self, exc_type, *_):
        self.stop.set()
        self.thread.join()
        if self.error and exc_type is None:
            raise self.error

    def idle(self, phase):
        self.phase = phase
        time.sleep(IDLE_SECONDS)
        self.ensure_samples()

    def ensure_samples(self):
        phase = self.phase
        with self.available:
            ready = self.available.wait_for(
                lambda: self.error or sum(s["phase"] == phase for s in self.samples) >= 2, timeout=5)
            if self.error:
                raise self.error
            if not ready:
                raise TimeoutError(f"insufficient memory samples in {phase}")

    def watch(self):
        root_pid = self.resident.proc.pid
        origin = time.monotonic()
        try:
            processes = DarwinProcesses()
            while not self.stop.is_set():
                start = time.monotonic()
                phase = self.phase
                measured = [processes.measure(pid) for pid in processes.subtree(root_pid)]
                sample = {
                    "t_s": round(start - origin, 6), "phase": phase,
                    "product": measured, "product_rss_bytes": sum(p["rss_bytes"] for p in measured),
                    "product_physical_footprint_bytes": sum(p["physical_footprint_bytes"] for p in measured),
                    "fixture_provider": processes.measure(self.provider_pid), "model_pids": [],
                    "test_driver_and_stdio_bridge": processes.measure(os.getpid()),
                }
                with self.available:
                    self.samples.append(sample)
                    self.available.notify_all()
                self.stop.wait(max(0, INTERVAL - (time.monotonic() - start)))
        except Exception as error:
            with self.available:
                self.error = error
                self.available.notify_all()


def metrics(samples):
    phases = {}
    for phase in dict.fromkeys(sample["phase"] for sample in samples):
        selected = [sample for sample in samples if sample["phase"] == phase]
        phases[phase] = {"samples": len(selected)}
        for key in ("product_rss_bytes", "product_physical_footprint_bytes"):
            values = [sample[key] for sample in selected]
            phases[phase][key] = {"min": min(values), "median": statistics.median(values), "max": max(values)}
    required = ("idle-zero", "idle-one-open", "turn-one", "turn-two", "idle-one-after-two", "idle-two-open")
    assert all(phases[name]["samples"] >= 2 for name in required), phases
    idle_one = phases["idle-one-after-two"]["product_rss_bytes"]
    two_turn_window = ("turn-one", "turn-two", "idle-one-after-two")
    return {
        "phases": phases,
        "idle_one_under_20m_observed": idle_one["max"] <= 20_000_000,
        "two_session_open_increment_rss_bytes": (
            phases["idle-two-open"]["product_rss_bytes"]["median"] - idle_one["median"]),
        "two_session_open_increment_footprint_bytes": (
            phases["idle-two-open"]["product_physical_footprint_bytes"]["median"]
            - phases["idle-one-after-two"]["product_physical_footprint_bytes"]["median"]),
        "two_turn_observed_peak_rss_bytes": max(phases[p]["product_rss_bytes"]["max"] for p in two_turn_window),
        "two_turn_observed_peak_footprint_bytes": max(
            phases[p]["product_physical_footprint_bytes"]["max"] for p in two_turn_window),
    }


def measured_run(package, output, port, provider_pid):
    output.mkdir()
    store = output / "store"
    make_store(store)
    trace = []
    with Resident(package, store, trace) as resident:
        resident.expect("ready\tstdio-fixture-v1")
        initial_pid = resident.proc.pid
        image = subprocess.check_output(["/bin/ps", "-ww", "-p", str(initial_pid), "-o", "comm="], text=True).strip()
        assert image == str(package / "bin/itonami-headless-fixture"), image
        with Samples(resident, provider_pid) as observed:
            resident.request("ok\tstatus\t0", "status")
            observed.idle("idle-zero")
            observed.phase = "open-one"
            resident.request("ok\topen\t0", "open", "fixture-a", "one")
            observed.idle("idle-one-open")
            observed.phase = "turn-one"
            resident.turn(port, "fixture-a", "one", 0, FIRST, [], "SILVER-73", observe=observed.ensure_samples)
            observed.phase = "turn-two"
            resident.turn(port, "fixture-a", "one", 1, SECOND, [(FIRST, "SILVER-73")], "SILVER-73",
                          observe=observed.ensure_samples)
            observed.idle("idle-one-after-two")
            observed.phase = "open-two"
            resident.request("ok\topen\t0", "open", "fixture-a", "two")
            resident.request("ok\tstatus\t2", "status")
            observed.idle("idle-two-open")
            observed.phase = "second-session-turn"
            resident.turn(port, "fixture-a", "two", 0, OTHER, [], "EMBER-42", delay=0.25)
            observed.idle("idle-two-after-turn")
        resident.proc.kill()
        resident.exit(-9)
    with Resident(package, store, trace) as restarted:
        restarted_pid = restarted.proc.pid
        assert restarted_pid != initial_pid
        restarted.expect("ready\tstdio-fixture-v1")
        restarted.request("ok\tstatus\t0", "status")
        restarted.request("ok\topen\t2", "open", "fixture-a", "one")
        restarted.request("ok\topen\t1", "open", "fixture-a", "two")
        first_history = [(FIRST, "SILVER-73"), (SECOND, "SILVER-73")]
        restarted.turn(port, "fixture-a", "one", 2, RESUME, first_history, "SILVER-73-resumed")
        restarted.turn(port, "fixture-a", "two", 1, RESUME, [(OTHER, "EMBER-42")], "EMBER-42-resumed")
        restarted.quit()
    (output / "samples.jsonl").write_text("".join(json.dumps(row) + "\n" for row in observed.samples))
    dump(output / "protocol.json", trace)
    summary = {"phase_samples": metrics(observed.samples), "initial_resident_pid": initial_pid,
               "initial_resident_image": Path(image).name,
               "restarted_resident_pid": restarted_pid, "fixture_provider_pid": provider_pid,
               "required_product_helpers_at_sample_times": sorted({p["pid"] for row in observed.samples
                   for p in row["product"] if p["pid"] != initial_pid})}
    dump(output / "summary.json", summary)
    return summary


def check_refusals(package, output, port):
    output.mkdir()
    store = output / "store"
    state = make_store(store, profiles=("fixture-a",))
    trace = []
    launcher = package / "bin/itonami-agent"
    denied = subprocess.run([launcher, "headless"], capture_output=True, timeout=5)
    assert denied.returncode == 78 and b"diagnostic fixture-stdio" in denied.stderr
    denied = subprocess.run([ROOT / "bin/itonami-agent", "headless", "fixture-stdio"],
                            capture_output=True, timeout=5)
    assert denied.returncode == 78 and b"diagnostic package missing" in denied.stderr
    with Resident(package, store, trace) as resident:
        resident.expect("ready\tstdio-fixture-v1")
        resident.request("error\tprofile-refused", "open", "fixture-b", "same")
        wrong_profile = store / "profiles/fixture-b/itonami.edn"
        wrong_profile.parent.mkdir()
        wrong_profile.symlink_to("../fixture-a/itonami.edn")
        resident.request("error\tprofile-refused", "open", "fixture-b", "same")
        wrong_profile.unlink()
        wrong_profile.write_bytes(profile_bytes("fixture-b").replace(b":allow true", b":allow false"))
        resident.request("error\tprofile-refused", "open", "fixture-b", "same")
        resident.request("error\tprofile-refused", "open", "awai-hiring-ops", "same")
        resident.request("error\tinput", "open", "fixture-a", "../same")
        assert sorted(path.name for path in state.iterdir()) == [".writer"]
        wrong_profile.write_bytes(profile_bytes("fixture-b"))
        resident.request("ok\topen\t0", "open", "fixture-a", "same")
        contender = subprocess.run([launcher, "headless", "fixture-stdio"], capture_output=True, timeout=5,
                                   env={"ITONAMI_DIR": str(store), "PATH": "/usr/bin:/bin"})
        assert (contender.returncode, contender.stdout) == (73, b"error\tstore-busy-or-unavailable\n")
        resident.request("error\tinput", "turn", "fixture-a", "same", 0, "xy")
        resident.request("error\tstale-turn", "turn", "fixture-a", "same", 1, FIRST.encode().hex())
        history_file = state / "fixture-a.same.head"
        start = history_file.read_bytes()
        key, number, _ = resident.start_turn("fixture-a", "same", 0, FIRST, [])
        resident.request("error\tprovider-refused", "answer", "fixture-b.same", number, "61")
        assert history_file.read_bytes() == start and not (state / f"{key}.turn.1").exists()
        resident.turn(port, "fixture-a", "same", 0, FIRST, [], "SILVER-73")
        resident.request("error\tstale-turn", "turn", "fixture-a", "same", 0, FIRST.encode().hex())
        resident.request("ok\topen\t0", "open", "fixture-b", "same")
        resident.turn(port, "fixture-b", "same", 0, OTHER, [], "EMBER-42")
        prior = [(FIRST, "SILVER-73")]
        before = history_file.read_bytes()
        obstruction = state / "fixture-a.same.turn.2"
        obstruction.mkdir()
        key, number, _ = resident.start_turn("fixture-a", "same", 1, SECOND, prior)
        resident.request("error\tstorage", "answer", key, number, "61")
        assert history_file.read_bytes() == before
        obstruction.rmdir()
        resident.turn(port, "fixture-a", "same", 1, SECOND, prior, "SILVER-73")
        resident.request("ok\tclose", "close", "fixture-b", "same")
        foreign = state / "fixture-b.same.head"
        own_head = foreign.read_bytes()
        foreign.write_bytes(history_file.read_bytes())
        resident.request("error\thistory-invalid", "open", "fixture-b", "same")
        foreign.write_bytes(own_head)
        resident.request("ok\topen\t1", "open", "fixture-b", "same")
        resident.turn(port, "fixture-b", "same", 1, SECOND, [(OTHER, "EMBER-42")], "EMBER-42")
        prior += [(SECOND, "SILVER-73")]
        resident.start_turn("fixture-a", "same", 2, RESUME, prior)
        before = history_file.read_bytes()
        resident.proc.stdin.close()
        resident.expect("error\tprovider-unavailable")
        resident.exit(69)
        assert history_file.read_bytes() == before and not (state / "fixture-a.same.turn.3").exists()

    with Resident(package, store, trace) as resident:
        resident.expect("ready\tstdio-fixture-v1")
        resident.request("ok\topen\t2", "open", "fixture-a", "same")
        copied = state / "fixture-a.same.turn.2"
        good_pair = copied.read_bytes()
        copied.write_bytes((state / "fixture-b.same.turn.2").read_bytes())
        resident.request("error\thistory-invalid", "turn", "fixture-a", "same", 2, RESUME.encode().hex())
        copied.write_bytes(good_pair)
        hidden = state / "fixture-a.same.head.save"
        history_file.rename(hidden)
        resident.request("ok\tclose", "close", "fixture-a", "same")
        resident.request("error\thistory-invalid", "open", "fixture-a", "same")
        assert not history_file.exists()
        hidden.rename(history_file)
        resident.request("ok\topen\t2", "open", "fixture-a", "same")

        # Simulate a crash after the pair rename and before the head commit.
        orphan = state / "fixture-a.same.turn.3"
        orphan.write_bytes(b"uncommitted bytes")
        for i in range(2, 10):
            prompt = f"bounded-history-{i}-日本語"
            answer = f"fixture:{prompt}"
            resident.turn(port, "fixture-a", "same", i, prompt, prior[-4:], answer)
            prior.append((prompt, answer))
        assert len(list(state.glob("fixture-a.same.turn.*"))) == 10
        assert orphan.read_bytes().startswith(b"v1\tfixture-a.same\t3\t")
        resident.quit()
    dump(output / "protocol.json", trace)


def main(package, output):
    assert platform.system() == "Darwin" and platform.machine() == "arm64"
    receipt = dict(line.split("=", 1) for line in (package / "build-receipt.txt").read_text().splitlines())
    assert digest(package / "bin/itonami-headless-fixture") == receipt["guest_sha256"]
    assert digest(package / "bin/itonami-agent") == receipt["launcher_sha256"]
    output = output.resolve()
    assert (ROOT / ".agent-output") in output.parents, "write evidence inside the worktree .agent-output"
    output.mkdir(mode=0o700)
    with subprocess.Popen([sys.executable, str(Path(__file__).resolve()), "--provider"],
                          stdout=subprocess.PIPE, bufsize=0) as fixture:
        try:
            port = int(read_line(fixture.stdout))
            check_refusals(package, output / "controls", port)
            results = [measured_run(package, output / f"run-{number}", port, fixture.pid) for number in range(1, 4)]
        finally:
            fixture.terminate()
    dump(output / "summary.json", {
        "scope": "Darwin arm64 diagnostic stdio fixture; supported native product gate open",
        "macos": subprocess.check_output(["/usr/bin/sw_vers"], text=True).strip(),
        "kernel": subprocess.check_output(["/usr/bin/uname", "-mr"], text=True).strip(),
        "python": platform.python_version(), "sampling_interval_seconds": INTERVAL,
        "rss_source": "proc_pidinfo(PROC_PIDTASKINFO).pti_resident_size",
        "footprint_source": "proc_pid_rusage(RUSAGE_INFO_V4).ri_phys_footprint",
        "build": receipt,
        "measurement_source_sha256": digest(Path(__file__)),
        "resident_artifact_sha256": digest(package / "bin/itonami-headless-fixture"),
        "loopback_fixture_port": port, "fixture_provider_pid": fixture.pid,
        "test_driver_and_stdio_bridge_pid": os.getpid(), "model_pids": [],
        "runs": results,
    })
    print(f"PASS diagnostic resident continuity, refusal controls and three measurement runs ({output})")


if __name__ == "__main__":
    if sys.argv[1:] == ["--provider"]:
        run_provider()
    else:
        parser = argparse.ArgumentParser(description=__doc__)
        parser.add_argument("package", type=Path)
        parser.add_argument("output", type=Path)
        args = parser.parse_args()
        main(args.package.resolve(strict=True), args.output)
