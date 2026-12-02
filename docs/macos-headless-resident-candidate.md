# Darwin fixed-response resident candidate

`itonami-agent headless resident <absolute-state-dir> <state-id> --staging-root <absolute-stage-dir>`
is the candidate product entry on Darwin arm64. It requires a package built with
the version-matched Amu artifact receipt and an explicit staging root. It verifies the signed resident and
companion images and execs the native launcher. Amu owns the wire-11 broker,
per-turn admission and provider journal. The fixture-stdio route remains
separate. There is no provider selection, credential path, optional connector
initialization, or legacy runtime fallback in this candidate.

The build pin is Amu `3f07eea1ea154b533d243a0e16c1ae6d37c625e5`. Its launcher
hashes native helpers in bounded chunks and binds execution to the verified
file identity. The launcher and packager retain the rebuild allocation
reclamation, explicit worktree staging, and 4,096-byte CodeDirectory signing
pages. The test controller exercises the pre-release fixed-response provider.
[Amu PR](https://github.com/kotoba-lang/amu/pull/1906) ·
[Exact wire contract](https://github.com/kotoba-lang/amu/blob/3f07eea1ea154b533d243a0e16c1ae6d37c625e5/docs/native-llm-wire-v1.md#darwin-resident-v1-proposal) ·
[Staging contract](https://github.com/kotoba-lang/amu/blob/3f07eea1ea154b533d243a0e16c1ae6d37c625e5/docs/native-public-entry.md#explicit-resident-staging-root-proposal)

## Local build and independent controls

Run from the Itonami worktree on Darwin arm64. The following commands use
only worktree directories and verify the upstream signed toolchain. The build
uses Amu's scoped compile, extraction, packaging, and signing recipe.

```sh
mkdir -p .agent-output/amu-resident-candidate
amu=.agent-output/amu-resident-candidate
git init "$amu"
git -C "$amu" remote add origin https://github.com/kotoba-lang/amu.git
git -C "$amu" sparse-checkout set --no-cone '/seed/bootstrap/aarch64-macos/*.macho' \
  '/scripts/seed/check-macos-resident.py'
git -C "$amu" fetch --depth=1 --filter=blob:none origin 3f07eea1ea154b533d243a0e16c1ae6d37c625e5
git -C "$amu" checkout --detach FETCH_HEAD
bin/build-macos-headless-resident "$amu" "$PWD/.agent-output/resident-build"
python3 test/native/check_macos_headless_resident_store.py \
  .agent-output/resident-build .agent-output/resident-store-controls
```

The app-data control uses a separate extracted entry under scoped FS35. It
checks independent session state, durable reopen, prior-answer prompt reuse,
the four-exchange bound and the unresolved-pending refusal. A fixed completion
stand-in exercises the application write order. It never exercises broker
authorization or runs the product entry with a complete package.

## App contract

The trusted controller owns KRC1 and sends these ASCII app messages inside
authorized Amu frames. Its envelope must use the same turn ID as `generate`.
Amu scopes FD3 to the envelope's session and validates the active signed
process and request against the independent grant. `open` and `prepare` use
separate non-provider operation IDs in the same session.

- `open` reopens the session head, syncs the application directory and reports
  the last saved ID, retained exchange count and pending ID.
- `prepare|<turn-id>|<question-hex>` writes the pending turn before dispatch
  and emits the canonical prompt as hex for the independent authority. A
  distinct request cannot overwrite an unresolved pending turn. A repeat
  preparation syncs that record and does not call the broker.
- `generate|<turn-id>` requires a matching, durable pending record. It uses
  the registered fixed model and bounded prompt and calls wire 11 once. The
  exact completion and usage are recorded with the committed head. An absent
  or refused grant belongs to the upstream broker and cannot save a result.
- Recovery uses Amu's explicit lookup and recovery delivery for the original
  pair. A verified fixed completion can be applied to the matching pending
  turn. An already committed head is re-synced and reported without change.
  Startup and `open` never submit or replay pending work. Unknown outcomes
  remain blocked pending reconciliation.

Application logs travel through launcher stderr and stay separate from
host-owned KRO1. The head retains at most four exchanges and 1 KiB per text
field. It accepts printable ASCII prompts in this increment. The broker's
journal and the app head have independent commit and recovery boundaries.

## Candidate artifact and scoped launch gate

Obtain the named artifact from the exact producer run at `3f07eea` and verify
its archive before extracting. The builder checks the exact upstream receipt
and strict signatures and SHA-256 pins for all four native roles. The producer
fixture resident establishes producer evidence. The Itonami resident is rebuilt
from this repository and has its own hash. [Producer artifact](https://github.com/kotoba-lang/amu/actions/runs/46254814370/artifacts/15308052248)

The optional third build argument is the extracted matching artifact directory.
The build checks it and stages `bin/itonami-agent` and `headless-resident/`
together. The package contains the Itonami resident plus the signed Amu native
launcher, compiler, and packager. Amu's launcher and broker are the same
long-lived PID. At readiness Amu removes its rebuilt child image, so the
collector uses the executing child's kernel CodeDirectory hash against the
verified resident pin. It counts every required process once.

The controller creates separate owned state and staging directories under its
worktree output directory. Amu checks the staging root and directory ancestry.
The product entry forwards `--staging-root` and requires the flag before it
can exec. Startup readiness follows cleanup of the signed rebuild child.

```sh
bundle="$PWD/.agent-output/amu-bundle-3f07eea"
mkdir -m 700 "$bundle"
gh run download 46254814370 -R kotoba-lang/amu \
  --name darwin-resident-3f07eea1ea154b533d243a0e16c1ae6d37c625e5 --dir "$bundle"
printf '%s  %s\n' d68b4bb57263e1770da10217c91951b07f77ccf4d32def445cda41856ef7b029 \
  "$bundle/darwin-resident-arm64.tar.gz" | /usr/bin/shasum -a 256 -c -
/usr/bin/tar -xf "$bundle/darwin-resident-arm64.tar.gz" -C "$bundle"
bin/build-macos-headless-resident "$amu" "$PWD/.agent-output/resident-package" "$bundle"
PYTHONDONTWRITEBYTECODE=1 python3 test/native/check_macos_headless_resident_candidate.py \
  "$amu" .agent-output/resident-package .agent-output/resident-product-run --runs 3
```

Each run opens two isolated sessions in one PID. Session A makes two separately
authorized calls, with turn two reusing the first answer. Session B keeps an
independent pending turn. The controller checks broker commit, reply-sent,
KLR1 usage, and the durable guest head. It kills and restarts the resident,
reopens both sessions, and checks idempotent recovery with zero calls. Replay,
missing authority, denied request and reopen after refusal make zero calls.

`summary.json` reports the functional controls and `product_idle_gate_passed`
separately. `samples.jsonl` includes the resident and the persistent launcher
and broker PID, 100 ms samples and turn-boundary observations. The external
test controller supplies synthetic approvals and is measured separately. There
is no shipped controller or bridge in this package. Include any future product
controller or bridge if it is required to serve the route. Initial startup
requests 2 ms sampling. The census includes observed product descendants and
classifies the compiler/extractor, packager and signing tool. It reports
latency from process launch to KRO1 ready and takes the startup peak across
complete samples ending before ready. Raw rows flag incomplete censuses. A
short-lived child can run between samples, so these peaks are observed lower
bounds. [Upstream startup phase diagnosis](https://github.com/kotoba-lang/amu/blob/3f07eea1ea154b533d243a0e16c1ae6d37c625e5/docs/evidence/darwin-resident-startup-20261129/README.md)

Use the same current harness with the retained Amu #1905 checkout and the
signed Itonami package built from `4884eba6f47e50e5d5b713ba7b7fc79a2e325697`
for a matched comparison. `--baseline` selects the old receipt and first-party
controller in the test only.

```sh
PYTHONDONTWRITEBYTECODE=1 python3 test/native/check_macos_headless_resident_candidate.py \
  .agent-output/resident-257586f/amu .agent-output/resident-257586f/exact-4884eba/package \
  .agent-output/resident-product-baseline --baseline --runs 3
```

## Isolated-session scaling

```sh
PYTHONDONTWRITEBYTECODE=1 python3 test/native/check_macos_headless_resident_candidate.py \
  "$amu" .agent-output/resident-package .agent-output/resident-scale --scale --runs 3
```

Each trial starts fresh processes and state for 0, 1, 10 and 100 sessions. Each
enrolled session has the same size of independent pending state. The active
probe performs eight sequential fixed-response turns in session 1 for every
configuration, creating the probe session after the 0-session idle measurement.
The maximum concurrency is one request. At 100 sessions this uses 124 of the
192 allowed controller records. The sweep reports idle median, active observed
peak, post-load idle median, physical footprint, aggregate and band-specific
RSS per added session, and the largest RSS rise between successive enrollments.
These are process-memory observations for that workload and concurrency.

The pinned native entry exposes only its fixed synthetic provider. There is no
approved real-model loopback entry or `awai-public-funds` adapter in this package.
[Acceptance evidence slots](macos-headless-product-acceptance.md)
