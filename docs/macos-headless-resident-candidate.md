# Darwin fixed-response resident candidate

`itonami-agent headless resident <absolute-state-dir> <state-id> --staging-root <absolute-stage-dir>`
is the candidate product entry on Darwin arm64. It requires a package built with
the version-matched Amu artifact receipt and an explicit staging root. It verifies the signed resident and
companion images and execs the native launcher. Amu owns the wire-11 broker,
per-turn admission and provider journal. The fixture-stdio route remains
separate. There is no provider selection, credential path, optional connector
initialization, or legacy runtime fallback in this candidate.

The build pin is Amu `8d57273107772679171f81d0a6deb0f0269458b5`. This revision
signs the resident with fixed 4,096-byte CodeDirectory pages and qualifies
explicit Darwin worktree staging in the producer fixture. The controller
exercises a pre-release fixed-response profile. Real inference stays open.
[Amu PR](https://github.com/kotoba-lang/amu/pull/1904) ·
[Exact wire contract](https://github.com/kotoba-lang/amu/blob/8d57273107772679171f81d0a6deb0f0269458b5/docs/native-llm-wire-v1.md#darwin-resident-v1-proposal) ·
[Staging contract](https://github.com/kotoba-lang/amu/blob/8d57273107772679171f81d0a6deb0f0269458b5/docs/native-public-entry.md#explicit-resident-staging-root-proposal)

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
git -C "$amu" fetch --depth=1 --filter=blob:none origin 8d57273107772679171f81d0a6deb0f0269458b5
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

Obtain the named artifact from the exact producer run at `8d572731` and verify
its archive before extracting. The builder checks the exact upstream receipt
and strict signatures and SHA-256 pins for all four native roles. The producer
fixture resident establishes producer evidence. The Itonami resident is rebuilt
from this repository and has its own hash. [Producer artifact](https://github.com/kotoba-lang/amu/actions/runs/46241899546/artifacts/15303025684)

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
bundle="$PWD/.agent-output/amu-bundle-8d572731"
mkdir -m 700 "$bundle"
gh run download 46241899546 -R kotoba-lang/amu \
  --name darwin-resident-8d57273107772679171f81d0a6deb0f0269458b5 --dir "$bundle"
printf '%s  %s\n' a6325f44a39e877c5d9c19b8eb8afb7d6a11fbf8fb303c4508d494cca107cc37 \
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
controller or bridge if it is required to serve the route. Startup uses 20 ms
samples that include all observed descendants and report transient rebuild and
signing work separately. Raw rows flag process transitions that prevented a
complete census. Observed peaks are sample maxima.

The current fixed-response product passes the functional checks and exceeds the
20,000,000-byte one-session idle limit. The persistent Amu launcher and broker
dominates RSS, including when it launches the independent producer fixture.
The supported memory gate needs a signed upstream host that releases or
isolates startup working memory while preserving artifact identity and broker
semantics. The approved real-provider comparison and the `awai-public-funds`
adapter contract remain pending. [Acceptance evidence slots](macos-headless-product-acceptance.md)
