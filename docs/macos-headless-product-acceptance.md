# Darwin headless product acceptance

The diagnostic launcher in Itonami #26 keeps its current route and fixture
contract. The product gate remains open at 20,000,000 bytes of total idle RSS.
Real inference remains open. Amu's signed KSL1 broker evidence at `43a6a6ba`
covers one dispatch. `b68d252e` adds locked KSL2 fixture evidence and `8429fd79`
adds the scoped Darwin loopback adapter fixture. The next product composition
needs supported bounded input and scoped FS35/KFR1 in the long-lived resident,
with an independent host broker for each authorized turn.
[Amu #1903](https://github.com/kotoba-lang/amu/pull/1903) ·
[KSL2 evidence](https://github.com/kotoba-lang/amu/issues/1901#issuecomment-7234279746) ·
[Adapter evidence](https://github.com/kotoba-lang/amu/issues/1901#issuecomment-7234488495)

## Inputs needed from Amu

The smallest next input is a versioned Darwin arm64 candidate receipt with
the exact supported launch command, signed launcher, resident and broker image
paths and SHA-256 values, and the supported test adapter contract. That contract
needs to specify the readiness and shutdown observations, how a test client
opens a session and submits or resumes a turn, how a fresh independent authority
is presented for that turn, and how to observe broker start, dispatch and exit
with the provider counter, usage and receipt. The test adapter must identify any
required broker or bridge started outside the resident's process tree. Stage
the candidate and any contract-defined synthetic inputs in a private worktree
directory. Retain the approved package provenance and upstream verification
receipt with the run. [Amu #1901](https://github.com/kotoba-lang/amu/issues/1901)

## Sampling and ready commands

Run this accounting test from Itonami on Darwin arm64. It checks signed process
identity, sums a resident with a child broker and an external bridge, and tests
for an unknown executable, an absent required broker and a mismatched digest.
The fixture check in the same workflow separately covers same-PID sessions
and post-restart continuity with synthetic answers.

```sh
mkdir -p .agent-output
export PYTHONDONTWRITEBYTECODE=1
python3 test/native/measure_macos_headless_product.py self-test \
  .agent-output/headless-accounting
python3 test/native/check_macos_headless_fixture.py \
  .agent-output/headless-build .agent-output/headless-acceptance-fixture
```

The following is the ready command for a turn phase after the candidate
adapter starts the resident and identifies a broker outside its subtree. Set
the image paths and expected hashes from the candidate receipt. If a launcher
wrapper exits after starting the resident, verify its expected digest before
starting it and record it in the run manifest. If it remains and is required,
add its running image and PID as `launcher`. Add a required native bridge with
`--image bridge … --helper-pid … --require-role bridge`. Descendants of any
declared root are discovered and deduplicated.

```sh
python3 test/native/measure_macos_headless_product.py sample \
  --image resident "$RESIDENT_IMAGE" "$RESIDENT_SHA256" \
  --image broker "$BROKER_IMAGE" "$BROKER_SHA256" \
  --resident-pid "$RESIDENT_PID" --helper-pid "$BROKER_PID" --require-role broker \
  --phase turn-one --count 5 .agent-output/headless-product-turn-one
```

For a child broker omit the explicit helper PID. In idle phases, include every
required process still running and remove `--require-role broker` only when
the lifecycle receipt shows the broker already exited. Each raw sample records
PID, role, running executable path, pin, RSS and physical footprint, plus
simultaneous totals. The sampler checks signed on-disk bytes and resolves running
image paths for attribution. The upstream broker still owns process and grant
authentication. Keep a provider or model sidecar outside the product sum only
when it serves inference rather than launcher, grant, broker or bridge work.

The standalone command measures a labelled phase. The full adapter can verify
the pins once with `ProductCensus` and use a shared `Samples` callback with the
current resident and required helper PIDs through phase changes. Record broker
start and exit for each turn, including helpers that terminate between polls. Use a bounded fixture
wait when necessary to observe a per-turn broker concurrently with the resident.
A missed required process, an unregistered image, or a gap covering a broker's
entire lifetime leaves product memory accounting incomplete.

## Workload and evidence slots

For three isolated runs use a fresh store and two sessions with distinct
fictional markers. Open session A, submit the two fixture prompts in order, and
record the provider's actual prior-answer input on the second turn. Open session
B on the same resident PID and make a turn with its independent marker. Stop the
resident, record its exit and the new PID, reopen both sessions from the same
store, and resume each against its own committed history. Use a fresh independent
authority from the supported test issuer for every accepted turn. Retain these
observations regardless of the upstream receipt format.

| Evidence | Required observation |
| --- | --- |
| Run and images | Itonami and Amu revisions, supported profile and build receipt, launcher/resident/broker/bridge image digests, macOS and architecture, test adapter provenance and synthetic-store identity. |
| Authority for each accepted turn | Separate authority reference or digest for each attempt, policy/issuer and binding verified by the broker, validity interval, and correlation to the session, operation, attempt and broker lifetime. Store hashes and sanitized decisions, with secrets kept outside the evidence. |
| Accepted dispatch and usage | Broker admission and exactly one observed provider dispatch per authorized turn, provider usage or documented fixture usage, and receipt digest bound to the actual response and same turn. Commit count and stored history must agree with the receipt. |
| Zero-dispatch controls | Missing, rejected or mismatched authority, replay, and denied profile or endpoint. Record the refusal from the supported path, exact before/after dispatch counts, and unchanged committed session state. Record credential lookup counts when the contract exposes them. |
| Provider failure control | For unavailable or malformed provider results, record dispatch count, typed result or refusal, unchanged committed history, broker cleanup, and recovery on a freshly authorized attempt. A post-dispatch failure can have a nonzero count. |
| Session and restart trace | Resident PID with both sessions open, separate session identifiers and counters, provider-observed answers for reuse and isolation, resident stop and replacement PID, and both durable resume results. |
| Process lifecycle and totals | PID/image/digest/role and lifecycle for all required product processes, including detached helpers, plus separately identified provider/model and instrumentation. Retain 100 ms raw bytes and maxima for zero sessions, one session before and after two turns, both turn windows, two sessions, and resumed sessions. |

Evaluate the 20,000,000-byte criterion on the maximum simultaneous product RSS
sample at one-session idle after the two successful turns in every run. Report
the zero-session baseline, second-session increment, two-turn observed peak,
and physical footprint independently. A diagnostic fixture run or an accounting
self-test can validate the harness while supported product acceptance stays open.
