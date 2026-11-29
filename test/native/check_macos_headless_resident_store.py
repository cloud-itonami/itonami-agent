#!/usr/bin/env python3
"""Check the consumer's app-data logic without a broker or provider."""

import argparse
import hashlib
import json
from pathlib import Path
import subprocess


ROOT = Path(__file__).resolve().parents[2]
ZERO = "0" * 32
FIXTURE_ANSWER = b"fixture answer".hex()


def main(build, output):
    image = build / "store-test.macho"
    receipt = dict(line.split("=", 1) for line in (build / "build-receipt.txt").read_text().splitlines())
    assert hashlib.sha256(image.read_bytes()).hexdigest() == receipt["store_test_sha256"]
    subprocess.run(["/usr/bin/codesign", "--verify", "--strict", image], check=True)
    assert (ROOT / ".agent-output") in output.parents
    output.mkdir(mode=0o700)
    scopes = {}
    for name in ("a", "b"):
        scopes[name] = output / name
        scopes[name].mkdir(mode=0o700)
        (scopes[name] / "data").mkdir(mode=0o700)
    observations = []

    def check(scope, request, response, status=0):
        result = subprocess.run(["/bin/sh", "-c", 'exec "$1" "$2" 3<"$3"', "scope", image, request, scopes[scope]],
                                capture_output=True, text=True, timeout=5)
        assert (result.returncode, result.stdout, result.stderr) == (status, f"itonami:{response}\n", ""), result
        observations.append({"scope": scope, "request": request, "response": response, "exit": status})

    def id_at(number):
        return f"{number:032x}"

    def prepare(scope, number, question, transcript):
        check(scope, f"prepare|{id_at(number)}|{question.encode().hex()}", f"prepared|{id_at(number)}|{transcript.encode().hex()}")

    check("a", "open", f"opened|{ZERO}|0|")
    prepare("a", 1, "Alpha", "user: Alpha")
    prepare("a", 1, "Alpha", "user: Alpha")
    check("a", "prepare|" + id_at(2) + "|42657461", "refused|unresolved")
    check("a", "generate|" + id_at(2), "refused|pending")
    check("a", "test-save", f"saved|{id_at(1)}|{FIXTURE_ANSWER}|7|1")
    check("a", "open", f"opened|{id_at(1)}|1|{id_at(1)}")
    check("b", "open", f"opened|{ZERO}|0|")
    prepare("b", 1, "Independent", "user: Independent")
    check("b", "test-save", f"saved|{id_at(1)}|{FIXTURE_ANSWER}|7|1")
    questions = ["Alpha"]
    for number in range(2, 7):
        question = f"Alpha {number}"
        transcript = "".join(f"user: {previous}\nassistant: fixture answer\n" for previous in questions[-4:])
        prepare("a", number, question, transcript + f"user: {question}")
        check("a", "test-save", f"saved|{id_at(number)}|{FIXTURE_ANSWER}|7|1")
        questions.append(question)
    check("a", "open", f"opened|{id_at(6)}|4|{id_at(6)}")
    check("b", "open", f"opened|{id_at(1)}|1|{id_at(1)}")
    launcher = ROOT / "bin/itonami-agent"
    result = subprocess.run([launcher, "headless", "resident", output, ZERO],
                            capture_output=True, text=True, timeout=5)
    assert result.returncode == 78 and "explicit --staging-root" in result.stderr, result
    observations.append({"scope": "unpackaged launcher", "response": "missing staging root", "exit": 78})
    for args, diagnostic in ((["relative-state", ZERO], "state path must be absolute"),
                             ([output, "bad"], "invalid state ID"),
                             ([output, ZERO], "candidate package missing")):
        result = subprocess.run([launcher, "headless", "resident", *args, "--staging-root", output],
                                capture_output=True, text=True, timeout=5)
        assert result.returncode == 78 and diagnostic in result.stderr, result
        observations.append({"scope": "unpackaged launcher", "response": diagnostic, "exit": 78})
    (output / "receipt.json").write_text(json.dumps({"scope": "FS35 consumer app data only", "build": receipt,
                                                     "observations": observations}, indent=2) + "\n")
    print(f"PASS product consumer scoped storage checks ({output})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("build", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    main(args.build.resolve(), args.output.resolve())
