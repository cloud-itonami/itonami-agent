"""Drive the ordinary CLI with a synthetic resolver and a loopback HTTP host."""

import hashlib
import http.client
import json
import os
from pathlib import Path
import re
import select
import shutil
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from types import SimpleNamespace


ROOT = Path(__file__).resolve().parents[2]
MODEL = "inkling-2-mini-sq-10"
QUESTION = "Summarize the synthetic public funds fixture."
ANSWER = "合成結果: 予算12、決算9。"
FIELDS = ("prompt_tokens", "completion_tokens", "total_tokens")
USAGE = dict(zip(FIELDS, (7, 4, 11)))


def stream_rows(case):
    meta = {"id": f"reply-{case}", "model": MODEL}
    if case == "sse-missing-model":
        del meta["model"]
    finish_meta = dict(meta)
    if case == "sse-conflict":
        finish_meta["id"] = "different-id"
    tail = ({"timings": {"prompt_n": 7, "predicted_n": 4}} if case == "sse-timings"
            else {"usage": dict(USAGE, ignored="usage-canary")})
    rows = [
        {**meta, "choices": [{"index": 0, "delta": {"role": "assistant", "content": None}}], "usage": None},
        {**meta, "choices": [{"index": 0, "delta": {"content": ANSWER[:5]}}]},
        {**meta, "choices": [{"index": 0, "delta": {"content": ANSWER[5:]}}]},
        {**finish_meta, "choices": [{"index": 0, "delta": {}, "finish_reason": "stop"}]},
        {**tail, "choices": []},
    ]
    data = "".join("data: " + json.dumps(row) + "\r\n\r\n" for row in rows)
    return (": ping\r\n\r\n" + data + ("" if case == "sse-truncated" else "data: [DONE]\r\n\r\n")).encode()


def parse_stream(body):
    observed = {}
    content = []
    done = False

    def observe(key, value):
        if value is not None:
            if key in observed and observed[key] != value:
                raise ValueError("inconsistent SSE")
            observed[key] = value

    for line in body.decode().splitlines():
        if not line.startswith("data:"):
            continue
        if done:
            raise ValueError("data after end")
        data = line[5:].strip()
        if data == "[DONE]":
            done = True
            continue
        chunk = json.loads(data)
        if chunk.get("error"):
            raise ValueError("stream error")
        for field in ("id", "model", "usage"):
            observe(field, chunk.get(field))
        choices = chunk.get("choices", [])
        if choices:
            choice, = choices
            if choice["index"] != 0 or choice.get("delta", {}).get("tool_calls"):
                raise ValueError("unexpected choice")
            observe("finish", choice.get("finish_reason"))
            part = choice.get("delta", {}).get("content")
            if part is not None:
                content.append(part)
    if not done:
        raise ValueError("no SSE end")
    return observed, "".join(content)


def served_model(status, media_type, headers, requested):
    values = [value for name, value in headers if name.lower() == "x-murakumo-served-model"]
    if (200 <= status <= 299 and media_type.partition(";")[0].strip().lower() == "application/json"
            and values == [requested]):
        return values[0]
    return None


def completion(response, body, *, model_proof=None):
    media_type = response.getheader("content-type", "").partition(";")[0].strip().lower()
    if media_type == "text/event-stream":
        data, answer = parse_stream(body)
        observed_model = data.get("model")
    else:
        if model_proof is None:
            raise ValueError("missing served-model proof")
        observed_model = model_proof
        data = json.loads(body.decode())
        if data.get("error"):
            raise ValueError("response error")
        choice, = data["choices"]
        if choice["index"] != 0 or choice["message"].get("tool_calls"):
            raise ValueError("unexpected choice")
        data["finish"] = choice.get("finish_reason")
        answer = choice["message"]["content"]
    usage = data.get("usage")
    if not isinstance(usage, dict):
        raise ValueError("missing usage")
    values = [usage.get(key) for key in FIELDS]
    fields = [data.get("id"), observed_model, response.getheader("x-murakumo-node"), data.get("finish")]
    if (not isinstance(answer, str) or not answer.strip() or
            any(type(n) is not int or not 0 <= n < 10**10 for n in values) or
            any(not isinstance(f, str) or not re.fullmatch(r"[A-Za-z0-9._-]{1,128}", f) for f in fields)):
        raise ValueError("incomplete response")
    digest = hashlib.sha256((answer + "\n").encode()).hexdigest()
    return [str(response.status), *fields, *map(str, values), digest, answer.encode().hex()]


def dispatch(port, seconds, tokens, prompt, stream):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=seconds)
    try:
        payload = {"messages": [{"role": "user", "content": prompt}],
                   "model": MODEL, "max_tokens": tokens, "stream": stream}
        conn.request("POST", "/v1/chat/completions", json.dumps(payload),
                     {"Content-Type": "application/json"})
        response = conn.getresponse()
        body = response.read(16385)
        if not 200 <= response.status <= 299 or len(body) > 16384:
            return None
        proof = served_model(response.status, response.getheader("content-type", ""), response.getheaders(), MODEL)
        return completion(response, body, model_proof=proof)
    except (OSError, http.client.HTTPException, ValueError, KeyError, TypeError, AttributeError):
        return None
    finally:
        conn.close()


def read_frame(proc):
    if not select.select([proc.stdout], [], [], 10)[0]:
        raise TimeoutError("native fixture frame unavailable")
    return proc.stdout.readline().decode().rstrip("\n").split("|")


def send_frame(proc, fields):
    proc.stdin.write(("|".join(map(str, fields)) + "\n").encode())


def check(package, root, case, bridge=None):
    requests = []
    stream = case.startswith("sse")

    class Stub(BaseHTTPRequestHandler):
        def log_message(self, *_):
            pass

        def do_POST(self):
            request = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            requests.append((self.path, request, self.headers.get("Authorization")))
            if case in {"disconnect", "dev-disconnect"}:
                self.close_connection = True
                return
            if case == "redirect":
                self.send_response(307)
                self.send_header("Location", "/duplicate")
                self.end_headers()
                return
            self.send_response(201)
            if case != "json-missing-node":
                self.send_header("X-Murakumo-Node", "loopback-node")
            self.send_header("X-Unrelated", "header-canary")
            if bridge:
                # The gateway must discard this untrusted origin value.
                self.send_header("X-Murakumo-Served-Model", MODEL if case != "dev-json" else "forged-model")
            elif not stream and case != "json-missing-proof":
                value = "wrong-model" if case == "wrong-response-model" else MODEL
                self.send_header("X-Murakumo-Served-Model", value)
                if case == "json-duplicate-proof":
                    self.send_header("x-murakumo-served-model", value)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8" if stream else "application/json")
            self.end_headers()
            if stream:
                body = stream_rows(case)
            else:
                usage = None if case == "json-null-usage" else dict(USAGE, ignored="usage-canary")
                reply = {"id": f"reply-{case}", "usage": usage,
                         "model": "wrong-model" if case in {"wrong-response-model", "dev-model-mismatch"} else MODEL,
                         "choices": [{"index": 0, "message": {"content": ANSWER}, "finish_reason": "stop"}]}
                if case == "dev-model-missing":
                    del reply["model"]
                body = json.dumps(reply).encode()
            self.wfile.write(body)

    store = root / case
    store.mkdir(mode=0o700)
    profile = store / "profiles" / "awai-public-funds"
    source = ROOT / "itonami/profiles/awai-public-funds"
    for pin in (ROOT / "test/native/public_funds_profile.sha256").read_text().splitlines():
        relative = pin.split(maxsplit=1)[1]
        destination = profile / relative
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source / relative, destination)
    if case == "profile-mismatch":
        (profile / "data/ministries.edn").write_text("wrong\n")
    if case == "profile-extra":
        (profile / "data/unapproved.edn").write_text("wrong\n")
    (profile / ".env").symlink_to(root / "never-read")
    job = f"fixture-{case}"
    job_arg = "bad/job" if case == "job-invalid" else job
    env = {"PATH": "/usr/bin:/bin", "ITONAMI_DIR": str(store),
           "ITONAMI_PUBLIC_FUNDS_FIXTURE": "1", "ITONAMI_ON_DEMAND_JOB_ID": job_arg}
    early = case in {"profile-mismatch", "profile-extra", "bad-input", "wrong-profile", "production", "job-invalid"}
    denied = early or case.startswith("approval-") or case == "dev-exchange-denied"
    no_origin = denied or case in {"dev-revoked", "dev-expired"}
    allowed = case in {"json", "sse", "dev-json"}
    upstream = {}

    with ThreadingHTTPServer(("127.0.0.1", 0), Stub) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            port = server.server_port
            if case == "production":
                del env["ITONAMI_PUBLIC_FUNDS_FIXTURE"]
            command = ["/bin/sh", str(package / "bin/itonami-agent"), "-p",
                       "other" if case == "wrong-profile" else "awai-public-funds", "-z",
                       "canary secret input" if case == "bad-input" else QUESTION]
            with subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                  stderr=subprocess.PIPE, env=env, bufsize=0) as proc:
                try:
                    if not early:
                        prepare, run, seen_job, name, model, bundle, now = read_frame(proc)
                        assert (prepare, seen_job, name, model) == ("prepare", job, "awai-public-funds", MODEL)
                        assert re.fullmatch(r"[0-9a-f-]{36}", run)
                        expires = int(now) + 120
                        approval = ["approve", run, job, name, model, "murakumo", "127.0.0.1",
                                    port, 3, 32, expires, bundle]
                        changes = {"approval-model": (4, "unapproved"), "approval-endpoint": (6, "localhost"),
                                   "approval-run": (1, "wrong-run"), "approval-expired": (10, int(now)),
                                   "approval-budget": (8, 11), "approval-denied": (0, "deny"),
                                   "approval-bundle": (11, "wrong-bundle")}
                        if case in changes:
                            index, value = changes[case]
                            approval[index] = value
                        if bridge:
                            resolved = bridge(op="resolve", run=run, job=job, scenario=case)
                            assert resolved["approved"] is (not denied), case
                            if denied:
                                approval[0] = "deny"
                            else:
                                approval[10] = int(now) + resolved["ttlSeconds"]
                        send_frame(proc, approval)
                        if not denied:
                            kind, run_seen, job_seen, model_seen, endpoint, seconds, tokens, prompt = read_frame(proc)
                            assert (kind, run_seen, job_seen, model_seen) == ("dispatch", run, job, MODEL)
                            assert endpoint == f"http://127.0.0.1:{port}/v1/chat/completions"
                            assert (seconds, tokens) == ("3", "32")
                            assert prompt == "Summarize this synthetic fixture: budget 12; outturn 9. Draft only. No tools."
                            if bridge:
                                remote = bridge(op="dispatch", run=run, job=job, port=port, prompt=prompt,
                                                seconds=int(seconds), tokens=int(tokens))
                                upstream = {k: remote[k] for k in ("status", "executionPosts", "otherCalls", "healthCalls")}
                                unknown = case in {"dev-disconnect", "dev-model-mismatch", "dev-model-missing"}
                                assert upstream == {"status": 401 if no_origin else 502 if unknown else 201,
                                                    "executionPosts": 0 if no_origin else 1, "otherCalls": 0,
                                                    "healthCalls": 0 if no_origin else 2}
                                assert remote["unknown"] is unknown, case
                                result = None
                                headers = dict(remote["headers"])
                                if unknown:
                                    assert "x-murakumo-served-model" not in headers
                                proof = served_model(remote["status"], headers.get("content-type", ""),
                                                     remote["headers"], MODEL)
                                assert (proof == MODEL) is allowed
                                if proof is not None:
                                    assert allowed
                                    response_view = SimpleNamespace(status=remote["status"], getheader=headers.get)
                                    result = completion(response_view, json.dumps(remote["body"]).encode(), model_proof=proof)
                            else:
                                result = dispatch(port, int(seconds), int(tokens), prompt, stream)
                            response = ["unavailable"] if result is None else ["response", run, job, 1, *result]
                            if case == "receipt-wrong-run":
                                response[1] = "not-the-run"
                            if case == "receipt-wrong-digest":
                                response[-2] = "0" * 64
                            if case == "receipt-output-budget":
                                response[10] = "33"
                            send_frame(proc, response)
                    stdout, stderr = proc.communicate(timeout=8)
                except BaseException:
                    proc.kill()
                    proc.communicate()
                    raise
        finally:
            server.shutdown()
            thread.join()

    assert len(requests) == (0 if no_origin else 1), case
    assert all(canary not in stderr.decode() for canary in
               [ANSWER, "12; outturn", "canary secret input", "header-canary", "usage-canary"])
    if denied:
        assert proc.returncode == (78 if case in {"production", "wrong-profile"} else 2), (case, proc.returncode, stderr)
        assert not stdout and not stderr.startswith(b"{"), case
        return {"case": case, "post_count": 0, "exit": proc.returncode}
    if requests:
        path, payload, auth = requests[0]
        assert path == "/v1/chat/completions" and auth == ("Bearer " + "f" * 32 if bridge else None)
        assert set(payload) == {"messages", "model", "max_tokens", "stream"}
        assert payload["stream"] is stream and payload["model"] == MODEL and payload["max_tokens"] == 32
    row = json.loads(stderr)
    assert row["job-id"] == job and row["run-id"] == run and row["attempt"] == 1 and row["synthetic"] is True
    assert row["eligible"] is allowed and proc.returncode == (0 if allowed else 1)
    if allowed:
        assert stdout == (ANSWER + "\n").encode()
        assert row["stdout-sha256"] == hashlib.sha256(stdout).hexdigest()
        assert row["response"] == {"http-status": 201, "response-id": f"reply-{case}", "model": MODEL,
                                   "node": "loopback-node", "finish": "stop", "usage": USAGE}
    else:
        assert not stdout and row["response"] is None and row["stdout-sha256"] is None
    return {"case": case, "post_count": len(requests), "exit": proc.returncode, "receipt": row, **upstream}


def delegated_cases(package, out):
    cases = ["dev-json", "dev-exchange-denied", "dev-revoked", "dev-expired",
             "dev-disconnect", "dev-model-mismatch", "dev-model-missing"]
    command = ["node", str(ROOT / "test/native/dev373_public_funds_bridge.mjs")]
    names = ("PATH", "NODE_PATH", "DEV373_AUTHN_FIXTURE", "DEV373_VERIFIER_FIXTURE",
             "DEV373_CANONICAL_FLEET", "DEV373_KOTOBA_SRC", "DEV373_NBB_INDEX", "DEV373_RECEIPT_FIXTURES")
    with subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, text=True, bufsize=1,
                          env={key: os.environ[key] for key in names}) as proc:
        def bridge(**payload):
            proc.stdin.write(json.dumps(payload) + "\n")
            proc.stdin.flush()
            if not select.select([proc.stdout], [], [], 15)[0]:
                raise TimeoutError("fixed synthetic bridge unavailable")
            row = json.loads(proc.stdout.readline())
            if isinstance(row, dict) and "error" in row:
                raise RuntimeError(row["error"])
            return row

        try:
            controls = bridge(op="fixtures")
            assert len(controls) == 8
            for control in controls:
                result = served_model(control["status"], control["contentType"],
                                      control["rawHeaders"], control["requestedModel"])
                assert (result is not None) is control["eligible"], control["label"]
                assert not control["retry"]
            print("served-model consumer fixtures: 8 pass")
            return [check(package, out, case, bridge) for case in cases]
        finally:
            proc.terminate()
            proc.wait(timeout=5)


def main():
    package, out = map(lambda name: Path(name).resolve(), sys.argv[1:3])
    out.relative_to(ROOT / ".agent-output")
    out.mkdir(mode=0o700)
    cases = ["json", "sse", "json-missing-node", "json-null-usage", "json-missing-proof", "json-duplicate-proof",
             "sse-missing-model", "sse-timings", "sse-conflict",
             "sse-truncated", "redirect", "disconnect", "wrong-response-model", "receipt-wrong-run",
             "receipt-wrong-digest", "receipt-output-budget", "profile-mismatch", "profile-extra",
             "bad-input", "wrong-profile", "production",
             "job-invalid", "approval-model", "approval-endpoint", "approval-run", "approval-expired",
             "approval-budget", "approval-denied", "approval-bundle"]
    results = (delegated_cases(package, out) if sys.argv[3:] == ["--dev373"]
               else [check(package, out, case) for case in cases])
    run_ids = [row["receipt"]["run-id"] for row in results if "receipt" in row]
    assert len(set(run_ids)) == len(run_ids)
    (out / "receipt.json").write_text(json.dumps(results, indent=2) + "\n")
    for row in results:
        print(f'{row["case"]}: exit {row["exit"]}, POST {row["post_count"]}')


if __name__ == "__main__":
    main()
