# Darwin fixed-response resident candidate

`itonami-agent headless resident <absolute-state-dir> <state-id>` is the
candidate product entry on Darwin arm64. It requires a package built with the
version-matched Amu artifact receipt. It verifies the signed resident and
companion images and execs the native launcher. Amu owns the wire-11 broker,
per-turn admission and provider journal. The fixture-stdio route remains
separate. There is no provider selection, credential path, optional connector
initialization, or legacy runtime fallback in this candidate.

The build pin is Amu `52794e0964e97d77792a828598979f0ae982816d`. This revision
signs the resident with fixed 4,096-byte CodeDirectory pages. Its launch
contract remains pre-release. The 20,000,000-byte product gate and the
approved real-provider row remain open. [Amu PR](https://github.com/kotoba-lang/amu/pull/1904)
· [Exact contract](https://github.com/kotoba-lang/amu/blob/52794e0964e97d77792a828598979f0ae982816d/docs/native-llm-wire-v1.md#darwin-resident-v1-proposal)
· [Exact producer run](https://github.com/kotoba-lang/amu/actions/runs/46239901270)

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
git -C "$amu" fetch --depth=1 --filter=blob:none origin 52794e0964e97d77792a828598979f0ae982816d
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

Obtain the named `darwin-resident-<head>` artifact from the exact producer run
and verify its receipt revision and role hashes against the reviewed head.
The producer fixture resident establishes producer evidence. The Itonami
resident is rebuilt from this repository and has its own hash.

The optional third build argument is the extracted matching artifact directory.
The build checks it and stages `bin/itonami-agent` and `headless-resident/`
together. The package contains the Itonami resident plus the signed Amu native
launcher, compiler, and packager. Amu's launcher and broker are the same
long-lived PID. At readiness Amu removes its rebuilt child image, so the
collector uses the executing child's kernel CodeDirectory hash against the
verified resident pin. It counts every required process once.

The candidate launcher at this pin internally stages under `/private/tmp`
without a worktree override. The Itonami entry verifies the package and then
refuses before launch at this pin. The application build and controls above
run independently. `init-resident-state` can initialize a worktree directory,
while only `run-resident` performs the signed rebuild, live identity check,
state lease and private broker descriptor setup. It requires the upstream
signed worktree-staging candidate and its contract.

Once the matched artifact and staging are accepted, exercise the packaged
product route with the pinned first-party controller and collect the evidence
for Kanji #337. The tested artifact must be from the current approved Amu head.

```sh
bin/build-macos-headless-resident "$amu" "$PWD/.agent-output/resident-package" "$AMU_BUNDLE"
PYTHONDONTWRITEBYTECODE=1 python3 test/native/check_macos_headless_resident_candidate.py \
  "$amu" .agent-output/resident-package .agent-output/resident-product-run
```

The gate records authority and request digests, completion and usage evidence,
same-PID sessions, hard stop and restart, explicit zero-dispatch recovery,
and missing, replayed or denied authorization. The phase samples give the
zero-, one-, two-session RSS, second-session increment, and observed two-turn
peak and footprint. A fast fixed response can complete between samples.
The approved real-provider comparison and the `awai-public-funds` adapter
contract are pending. [Acceptance evidence slots](macos-headless-product-acceptance.md)
