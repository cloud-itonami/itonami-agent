# Native macOS headless fixture

`itonami-agent headless fixture-stdio` starts one foreground macOS arm64
Kotoba/Amu process on private stdin/stdout. This mode accepts two exact synthetic
`itonami.edn` profiles. Each profile admits only a credential-free fixture on the
inherited stream. The unqualified `headless` invocation exits 78. The supported
resident inference route and the 20,000,000-byte idle gate remain open under
[AWAI-131](https://linear.app/kotobalabs/issue/AWAI-131) and
[AWAI-60](https://linear.app/kotobalabs/issue/AWAI-60).

The [product acceptance plan](macos-headless-product-acceptance.md) defines
how to qualify the supported images when Amu publishes them.

## Build and verify on Apple Silicon

Run these commands from this worktree. The build stages its source and verifies
the signed native compiler and packager against the pinned SHA-256 values. The
staged KSEED, native payload, and executable each have a digest in
`build-receipt.txt`. The compiler and packager run with the build directory at FD3.

```sh
mkdir -p .agent-output/amu-headless
git init .agent-output/amu-headless
git -C .agent-output/amu-headless remote add origin https://github.com/kotoba-lang/amu.git
git -C .agent-output/amu-headless sparse-checkout set --no-cone \
  '/seed/bootstrap/aarch64-macos/amu-full-root.macho' \
  '/seed/bootstrap/aarch64-macos/kotoba-packager-root.macho'
git -C .agent-output/amu-headless fetch --depth=1 --filter=blob:none origin \
  87ec570aff47a0a21b4876fcda4fa9d4e3b934fb
git -C .agent-output/amu-headless checkout --detach FETCH_HEAD
bin/build-macos-headless-fixture .agent-output/amu-headless "$PWD/.agent-output/headless-build"
bin/build-macos-headless-fixture .agent-output/amu-headless "$PWD/.agent-output/headless-rebuild"
cmp .agent-output/headless-build/bin/itonami-headless-fixture \
  .agent-output/headless-rebuild/bin/itonami-headless-fixture
PYTHONDONTWRITEBYTECODE=1 python3 test/native/check_macos_headless_fixture.py \
  .agent-output/headless-build .agent-output/headless-evidence
```

The check launches the packaged CLI in a private synthetic `ITONAMI_DIR`. Its
Python driver relays fixture requests from stdio to a separate, ephemeral
`127.0.0.1` HTTP fixture. It observes the exact prior answer given to the fixture
on the second turn. It opens two sessions under one PID, kills that process, and
uses each session's own prior answer under a new PID. Both the driver and loopback
provider stay outside the resident process. The native guest has scoped app-data
access and no tool, connector, MCP, cron, or network bindings.

The native controls cover missing, changed, and symlinked profiles, the Hiring
profile, invalid identifiers and input, stale turns, concurrent writers, a
mismatched or absent provider reply, and a failure before the history commit.
They verify that copied history from another profile is refused, a missing head
with existing history is refused, an orphaned turn is replaced on retry, and the
provider receives only the most recent four exchanges while all committed
exchanges remain on disk. Fixture message text is hex-framed, including the
Japanese text in the bounded-history control.

## Resident and storage contract

The launcher requires an explicit absolute `ITONAMI_DIR` and a pre-created
`headless-fixture-v1` directory, both private (mode 0700). The resident takes a
nonblocking store-wide lock. The fixed in-memory index holds up to 32 active
profile/session pairs and their turn counters, about 11 KiB of vector items.
Each request uses Amu scalar arena scopes to reclaim scratch handles and vectors.
`open` recovers metadata and defers transcript reads until a turn. A turn reads at
most four numbered records and loads at most 1 KiB of decoded prompt or answer
per record. Profiles and turn payloads are checked again before provider dispatch.

Requests are LF-terminated lines with tab-separated fields. `status` and `quit`
take no fields. `open` and `close` take a profile and a session ID. `turn` takes a
profile, a session ID, the expected committed count, and a lower-case hex prompt.
Session IDs have 1–31 lower-case letters, digits, or hyphens. The expected count
starts at 0. A provider request contains the profile/session key, next turn
number, hex prompt, and recent prompt/answer pairs in order. The trusted fixture
peer replies with `answer`, the same key and number, and the hex answer. A broken
stream during a turn exits 69 with the old history intact. The diagnostic
runtime can wait indefinitely on a peer that keeps the stream open.

The storage namespace belongs to this fixture version. It uses immutable numbered
turn pairs and an atomic head file, each bound to the profile/session key. The
writer stages and syncs the pair before publishing and syncing the head. A crash
before the head leaves the new pair invisible and eligible for replacement. If
directory sync fails after head publication, the process reports an unknown
commit and exits 74. After reconnecting, the client opens the session and reads
its committed count before retrying. The existing native cron store uses the
same file-sync, rename, directory-sync ordering. The fixture has no scheduler
admission or shared Hermes session format.

## Memory method and comparison

Three fresh initial residents each have zero-session idle, one-session idle,
two active turn phases, one-session idle after two answers, and two-session idle
phases. The two-turn observed peak includes the first post-turn idle window.
The 100 ms sampler queries Darwin `PROC_PIDTASKINFO` for RSS bytes and
`proc_pid_rusage` for resident size and physical footprint. It waits for at
least two observations in each measured wait and idle phase. Each sample records
the resident and its process descendants, plus the separately measured fixture
provider and test driver/stdio bridge. No model process is used. A zero increment
is an observed change at the OS page sampling granularity. The resident
preallocates the index.

`headless-evidence/run-*/samples.jsonl` contains raw phase lines and PID
categories. `protocol.json` records fixture requests, replies, and the PIDs
before and after restart. `summary.json` records OS and test versions, source and
binary SHA-256 values, PIDs, and per-phase minima, medians, and maxima. GitHub
Actions retains the same evidence for the PR head in its
`macos-arm64-headless-fixture-evidence` artifact.

Kanji Item #321 sampled the kbb gateway peak at 298.45 MiB RSS and 277.41 MiB
footprint, and the interactive peak at 278.81 MiB RSS and 257.75 MiB footprint.
The fixture reuses the two interactive prompts and the 100 ms interval. The
resident footprint counts the native session/history hot path, while the
fixture's protocol bridge and loopback server are measured independently. The
component comparison leaves the product idle gate open.

## Runtime dependency reproduction

At Amu `8429fd79ae71a3fe4a27487b87dfe0325f3a1035`, the scoped `amu-program-llm-v1`
guest consumes FD3 as the broker socket and closes it after its single dispatch.
Scoped FS35 also needs FD3 as the directory root. The public command FS35 profile
admits the scoped file read and traps on stdin. The diagnostic packager mode
admits both. The supported resident needs a reusable broker lifecycle with
independent descriptors for app data, input, and provider grants. The Amu issue
and broker PR own this boundary. [Amu #1901](https://github.com/kotoba-lang/amu/issues/1901)
· [Amu #1903](https://github.com/kotoba-lang/amu/pull/1903)
· [Pinned wire contract](https://github.com/kotoba-lang/amu/blob/8429fd79ae71a3fe4a27487b87dfe0325f3a1035/docs/native-llm-wire-v1.md)

Compile the same two-operation probe with the pinned wire-11 candidate images.
It prints the stdin byte or total KFR1 response length, including the
one-byte status. The LLM image packaging command supplies a minimal source
section for this direct execution probe. Scoped `run-llm` admission is exercised
by the Amu broker and Hiring PRs.

```sh
repo=$PWD
wire_revision=8429fd79ae71a3fe4a27487b87dfe0325f3a1035
git -C .agent-output/amu-headless fetch --depth=1 --filter=blob:none origin "$wire_revision"
umask 077
mkdir .agent-output/headless-runtime-probe
cd .agent-output/headless-runtime-probe
amu=$PWD
for image in amu-full-root.macho kotoba-packager-root.macho; do
  git -C "$repo/.agent-output/amu-headless" show "${wire_revision}:seed/bootstrap/aarch64-macos/$image" > "$image"
  chmod 700 "$image"
  /usr/bin/codesign --verify --strict "$image"
done
test "$(/usr/bin/shasum -a 256 < amu-full-root.macho | cut -d ' ' -f 1)" = \
  04b233354fdd012b26fd5ab2fdd3349f387c6dff5fedfc449b940e2ef59c7c96
test "$(/usr/bin/shasum -a 256 < kotoba-packager-root.macho | cut -d ' ' -f 1)" = \
  a4f9a0d24d7d9d63f67de3adf8292c2cb60953395156c5509e30af283e26bccb
cp "$repo/test/native/headless_runtime_profile_probe.kotoba" entry.kotoba
printf test > probe.txt
printf 'KSL1\n' > source.bundle
"$amu/amu-full-root.macho" compile entry.kotoba --target aarch64-macos --output entry.kseed 3<.
"$amu/amu-full-root.macho" extract-native entry.kseed --symbol main --output entry.raw 3<. > extract.log
offset=$(sed -n 's/.*:offset \([0-9][0-9]*\),.*/\1/p' extract.log)
for profile in fs2-cli-stdio-general fs2-cli-stdio-read amu-program-llm-v1; do
  "$amu/kotoba-packager-root.macho" "$profile.macho" entry.raw "$profile" "$offset" source.bundle 3<.
  chmod 700 "$profile.macho"
  /usr/bin/codesign --force --sign - "$profile.macho"
  /usr/bin/codesign --verify --strict "$profile.macho"
  for operation in stdin fs; do
    status=0
    printf Z | "./$profile.macho" "$operation" 3<. || status=$?
    printf '\n%s %s exit %s\n' "$profile" "$operation" "$status"
  done
done
```

| Signed package | Wire 41 stdin | Wire 35 KFR1 |
| --- | --- | --- |
| `fs2-cli-stdio-general` | SIGTRAP | exit 0, `5` |
| `fs2-cli-stdio-read` | exit 0, `Z` | exit 0, `5` |
| `amu-program-llm-v1` | SIGTRAP | SIGTRAP |

The Hiring preflight and one-shot QA package remain the separate approval path.
Real local-model inference, reusable provider grants, cron dispatch, and tools
remain unqualified for the resident. [Itonami #24](https://github.com/cloud-itonami/itonami-agent/pull/24)
· [Itonami #25](https://github.com/cloud-itonami/itonami-agent/pull/25)
