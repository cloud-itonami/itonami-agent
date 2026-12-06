# KOTOBA-262 cron notepad candidate qualification

2026-11-26. The original Itonami work is integrated. The local change hardens its
offline fixture converter. Hermes still defaults to SQLite, and the KNP1 file
route remains a paused alternative pending the storage decision and paired
native/Hermes qualification. [KOTOBA-262](https://linear.app/kotobalabs/issue/KOTOBA-262)
· [AWAI-60](https://linear.app/kotobalabs/issue/AWAI-60)
· [KOTOBA-400](https://linear.app/kotobalabs/issue/KOTOBA-400)

## Source reconciliation

- Itonami `main` is `7c937c15bb86c651d0612a9512562b10dd07993c`. PR #157's
  integrated squash is `0318ab45365a022777b1b978d2dfbb6d41e2f493`.
  GitHub compare reports main 175 commits ahead and 0 behind the squash.
  A path-limited diff from the squash to main is empty for the converter, its
  historical receipt, the KNP1 core/adapter/render modules, the guest CLI
  and the Linux guest harness. The local clone has a shallow boundary, so
  the content comparisons and remote compare establish the match.
  The public repository also resolves the former `app-itonami-itonami-agent`
  name. The present PR #157 and Actions run 41491565411 endpoints return
  HTTP 404. [Itonami compare](https://github.com/cloud-itonami/itonami-agent/compare/0318ab45365a022777b1b978d2dfbb6d41e2f493...7c937c15bb86c651d0612a9512562b10dd07993c)
- The historical KNP1 writer `d8eb1ddc8ba07b4737a76aacd5e6a5597b2d4817`,
  marker and converter `29ffda9ca7ece048d67abd4db17db8d7ab52e10a`, converter
  evidence head `bd6a6d7d4d08e01a4028a96669d2a18c2b51168f` and evidence commit
  `37839493887d851d196d6caf1d288d49a9cea196` resolve. GitHub reports divergence
  from the `bd6a6d7` head at base `4340340033efbfc79c63ee359bda6efdf85596f1`
  (main 176 ahead, 124 behind). The converter on main before this change is
  byte-identical to the `bd6a6d7` converter (SHA-256
  `5082fa86ab14917380f8e80ae8d7db70cef621701ad3272098615ad9efb9d827`).
  The `3783949` evidence file also matches main byte for byte. Main includes
  the later native delete/clear qualification from `738193ec092f761789e71cf9dded4a080aefde80`
  by content. [Historical head compare](https://github.com/cloud-itonami/itonami-agent/compare/bd6a6d7d4d08e01a4028a96669d2a18c2b51168f...7c937c15bb86c651d0612a9512562b10dd07993c)
- Itonami PR #22's head is `77ea35fefce2b5e652410f3ea142cd0c84ed834e`.
  Its one-file diff repins the cron-store/pause-marker check to Amu
  `87ec570aff47a0a21b4876fcda4fa9d4e3b934fb`. Linux x86_64 job
  `45652181980/139339316055` passed for that head. The notepad workflow
  currently reports zero runs in the public repository. Its separate
  harness pins Amu `f1030901b86d80d2ea6e44fdcb8b25334a740624`.
  [PR #22](https://github.com/cloud-itonami/itonami-agent/pull/22)
  · [Cron-store job](https://github.com/cloud-itonami/itonami-agent/actions/runs/45652181980/job/139339316055)
- Hermes upstream `main` is `6e447b2c2f01c12c4a6544e2e92c5de4944743f1`.
  `cron/notepad.py` resolves the profile at call time and uses the shared
  SQLite transaction helpers. It has no marker or file backend. The closed
  unmerged draft #148068 changes that file at
  `b1289a6ee1ab08696ae9b3323139c699150e8ab9`. Its peer branch exists in the
  private, non-fork Hermes repository. That repo's own main is
  `c9754ff11172ce75fd158ff2dad9512f3aa20b0a`, two commits beyond the historical
  base `f0d94882e89ab8d4098b5bb2f166adfb9ee0a0ab`. Upstream is 15,554
  commits beyond the historical base, and the current upstream commit is
  absent from the private repo (HTTP 422). Private main's notepad file
  happens to be byte-identical to upstream's current module. A draft on it
  would still exercise a stale integration base. There is no managed Hermes
  checkout on this host or confirmed private Itonami base for this change.
  Retain the local commit and ask Organizer for a private base aligned with
  the current target before publishing. [Hermes draft #148068](https://github.com/NousResearch/hermes-agent/pull/148068)
- Amu main is `87ec570aff47a0a21b4876fcda4fa9d4e3b934fb`. Its experimental
  x86 project profile's admitted wire mask excludes hash (3) and browse
  (34), both used by the current notepad guest. A direct notepad repin to
  Amu main requires an admitted profile and independent guest execution.
  Kotoba main is `bab28344825c8a3f179f3d6217572eb778edf4e6`. Kotoba #1172
  and #1184 integrated SQLite design and bounded engine work. Amu #1791
  closed without merge. The KOTOBA-400 evidence covers selected
  four-TEXT-row shapes and scoped persistence. Standard SQLite cross-process
  locking, WAL/rollback recovery, crash behavior and the Itonami consumer
  contract still need qualification. [Kotoba #1172](https://github.com/kotoba-lang/kotoba/pull/1172)
  · [Kotoba #1184](https://github.com/kotoba-lang/kotoba/pull/1184)
  · [Amu #1791](https://github.com/kotoba-lang/amu/pull/1791)

## Shared fixture contract

| Surface | Candidate contract |
| --- | --- |
| Root and marker | `<explicit-profile>/cron/notepad/.store-format` is a regular file with exactly `kotoba-notepad-v1\n` bytes. A missing marker leaves Hermes on SQLite and makes the native file launcher refuse. An invalid, unreadable, or symlinked marker refuses file access and any automatic fallback. An explicit `NOTEPAD_FILE` still selects that SQLite database for Hermes fixtures. |
| Job and file | A job is one direct child with an ASCII ID matching `[A-Za-z0-9_-]{1,255}`. Require exact case and real directories/files. A note basename is `n` + hex of the 64 ASCII lowercase SHA-256 hex digits of the UTF-8 key + `.txt`. Verify both the complete name and embedded key on read and before mutation. Refuse directories, symlinks, mismatched hashes and malformed note files. |
| Record | UTF-8 `KNP1\n<updated_at>\n<key>\n<value>` with unchanged tail bytes. Empty, LF, CRLF and lone CR in values survive. Native sets emit UTC milliseconds with `Z`. The converter retains a parseable, LF/CR/NUL-free ISO timestamp as stored, including the original offset and fractional precision. |
| Limits | KNP1 subset is nonblank LF/NUL-free keys up to 128 UTF-8 bytes, NUL-free values up to 16,384 UTF-8 bytes and a 65,536-byte per-job sum of key and value bytes. An upsert excludes its old row from that sum. The native probe measured the 128-byte key boundary. Hermes SQLite's 128-character key policy remains in effect on the SQLite route. Existing unrepresentable rows cause export refusal. |
| Order | Preserve `updated_at` byte for byte as row metadata. Both shipped listing contracts sort by key, so a later `updated_at` never moves a key. Hermes displays rows in the same key order and retains the existing prompt text and trailing newlines. |

Hermes `get_note` returns `None` for absence and `""` for an empty value.
`list_notes` returns the four original fields, `set_note` returns the updated
row, `delete_note` returns a boolean, and `clear_notepad` returns the count for
the selected job. Missing jobs yield an empty list, zero clear count and an
empty prompt. A shared validator should reject corruption before any relevant
mutation. The existing renderer returns an empty section when listing raises.
Use the same root for marker selection and the operation, resolved once per
call under its existing profile context.

These are the target semantics. Current Itonami gets distinguish existence
from an empty value, but `notepad-has` checks only the filename, mutation can
accept or remove a mismatched record, list checks a loose filename pattern,
and the guest decoder accepts historical unversioned entries. The shell
marker uses command substitution, which accepts missing or extra trailing
newlines. It does not enforce the candidate job ID, exact bytes, or symlink
rules. The current native launcher takes a job directory and has no profile
cutover logic. Its clear loop may stop after unlinking some entries. File
format tightening requires both readers, a pinned guest package and negative
controls. The existing SQLite default and current native runtime files need
no change for the fixture converter.

## Offline converter and coverage

Reproduce only with an explicitly named disposable destination and a separate
detached SQLite snapshot. For a synthetic WAL-mode source, the fixture uses
SQLite `VACUUM INTO` to produce a complete rollback-mode snapshot that includes
committed WAL rows. A checkpointed backup is also suitable after verifying the
standalone header, sidecar absence and integrity on the backup. The converter
performs neither snapshot creation nor WAL/journal recovery on its input.

```sh
python3.13 bin/convert-hermes-notepad-to-kotoba.py /path/to/disposable-fixture \
  --source-snapshot /path/to/detached-snapshot.db --offline-confirmed
PYTHONDONTWRITEBYTECODE=1 python3.13 test/offline/test_notepad_converter.py -v
```

The converter rejects WAL-format input even if its sidecars are missing, and
rejects any observed WAL, SHM or rollback-journal sidecar. It opens the
original read-only without following a final symlink, compares its file
identity and metadata around capture, and invokes SQLite only on the captured
private copy in immutable read-only mode. All rows are preflighted for the
schema, type, representability, bounds and duplicate paths before constructing
output. The source digest is from the bytes actually validated. The receipt
contains counts, per-job bytes and SHA-256 per relative record path, retaining
the old sorted record hash list.

Fsync the records, marker, receipt, and staged directories, then publish the
whole tree with exclusive rename on the same filesystem. Linux uses
`renameat2(RENAME_NOREPLACE)` and macOS uses `renamex_np(RENAME_EXCL)`.
Unsupported exclusive rename refuses. Ordinary pre-publication failure cleans
the stage. Process death before rename may leave an unreferenced stage, which
consumers must ignore. An error syncing the parent after rename reports that a
complete tree is already visible. Retry refuses any existing target, including
an empty directory or a dangling symlink. Directory fsync and process-death
tests qualify visibility on the measured filesystem. Power-loss persistence,
network filesystems and the Linux exclusive-rename branch remain unmeasured.

- **Converter**. 14 tests passed on macOS 26.3.1 arm64 with Python 3.13.12 /
  SQLite 3.53.4 and with Python 3.9.6 / SQLite 3.51.0. Cases cover exact
  marker/record bytes, source hashes, receipt, empty/multiline/Unicode rows,
  byte caps, per-job isolation, invalid rows/schema/DB, WAL and rollback
  sidecar refusal, a detached snapshot preserving WAL rows, source and
  target symlinks, late empty-directory conflict, repeats, injected write
  and parent-sync failures, plus SIGKILL immediately before and after
  exclusive rename.
- **Hermes**. `PYTHONDONTWRITEBYTECODE=1 python3.13 .local-kotoba-262/hermes/fixture_checks.py`
  loads the fetched upstream and draft modules as-is, with fixture home,
  clock, directory and journal-policy seams. Hermes daemon startup, CLI, jobs
  integration and upstream pytest are outside that run. All six APIs,
  original `updated_at` in key order, offset preservation, empty/multiline
  UTF-8, per-job isolation, SQLite override, 16/64 KiB limits, and five
  mutation/read name-mismatch refusals ran against actual converted fixtures.
  Negative controls reproduced CRLF marker acceptance, CR/CRLF normalization
  in values, acceptance of oversized Unicode keys, and a get/list discrepancy
  on oversized corrupt records. Upstream module SHA-256 is
  `9dd738c4e3fb59f2d783b91c4578713b6c61c8517d487cf206fc6ebe4e1ba569`.
  Draft SHA-256 is
  `dd36ea705e35f02b9d60a5f9be86cbbacddf6bd12c39702b347e3bee3b47bbcc`.
  Fetches and transcripts stay in ignored worktree scratch.
- **Itonami native**. `bin/check-notepad-core-selfhost` passed with the
  digest-matching bootstrap bundle from Amu
  `a5d8620978daf6230244e5c8e723e15a61e4c647`, direct/locked/artifact masks
  `15/15/15` and changed-source refusal. The script's receipt labels the
  original `d673111` source PR while its configured binary digest
  `ee9a94e406f90dd1c899121708bed01b44818f2c3bc0b9780f266b0408c61ff0`
  matches the `a5d8620` bundle. The original `d673111`
  binary was refused by the current gate. The additional locked
  `native-probe.kotoba` returned `127` with both the exact bootstrap bundle
  and current Amu main's macOS CLI. It covered 128 versus 130 UTF-8 key bytes,
  the 16 KiB Unicode value boundary, byte accounting, KNP1 timestamp/key/value
  decoding including CRLF, and empty values. Local output and source locks
  are under `.local-kotoba-262/`.
- **Linux runtime boundary**. On this arm64 Darwin host,
  `python3.13 bin/check-notepad-guest-linux-native.py --output <scratch>`
  refused the host architecture. The analogous cron-store command fetched
  its pins and returned `Exec format error` at the first Linux ELF compile.
  The pause-marker CI result is the available Linux check for #22.
  Current effectful notepad launcher/render, 64 KiB mutation, malformed
  fixtures, reverse Hermes-to-native writes, and an exact-head KX64 run
  remain open.

The native commands used the bundle exported from the read-only Amu
checkout and an absent output directory on first run.

```sh
scratch="$PWD/.local-kotoba-262"
bootstrap="$scratch/amu-a5d862/seed/bootstrap/aarch64-macos/amu-cli.macho"
bin/check-notepad-core-selfhost "$bootstrap" "$scratch/macos-notepad-core-pinned"
"$bootstrap" run "$scratch/native-probe.kotoba" --source-lock "$scratch/native-probe.ksl"
/Users/node/github/kotoba-lang/amu/bin/amu run "$scratch/native-probe.kotoba" --source-lock "$scratch/native-probe.ksl"
python3.13 bin/check-notepad-guest-linux-native.py --output "$scratch/notepad-linux"
python3.13 bin/check-cron-store-linux-native.py --output "$scratch/cron-linux"
```

## Follow-up and cutover gate

1. Keep SQLite as the default. Compare native SQLite on the exact Hermes
   schema against KNP1 after KOTOBA-400 qualifies transaction semantics,
   busy behavior and lock interoperability, WAL and hot-journal recovery,
   crash and reopen, byte quotas, and both target architectures. Native
   SQLite could retain a single store and avoid conversion, while KNP1
   needs a format change on both readers plus atomic mutation and a
   controlled switch. No owner storage choice has been applied.
2. In an Organizer-approved managed Hermes workspace aligned to the current
   upstream base, reuse the draft's file adapter behind an explicit fixture
   selection. Preserve the current late-bound SQLite implementation and
   explicit DB override. Compare marker bytes strictly, resolve the profile
   once, use binary reads with strict UTF-8, validate the exact job/name/hash,
   check the full record and quotas for all APIs, and reject symlinks and
   case aliases. Keep the existing renderer fallback and CLI return
   semantics. Run the upstream cron/notepad tests plus marker absent, valid,
   invalid, extra-LF, CRLF, unreadable, dangling symlink, and explicit DB
   override tests. Test the job removal path with another job's notes
   present, including a case-fold alias. Exercise malformed/misnamed and
   oversized records and verify their bytes are retained on refusal.
3. Until both implementations share a tested protocol, permit exactly one
   active store writer in the disposable fixture supervisor. Give only that
   actor write access to the profile and both store roots. Keep the other
   actor stopped or isolated from those paths, and pause readers during
   clear, migration, handoff and recovery. The real control must operate
   across direct CLI, scheduler and migration processes. A shell
   environment flag or the draft's Hermes-only lock cannot enforce this.
   For paired qualification, use a stable exclusive profile lock outside
   the replaced tree, held by the only process authorized to start either
   actor. Test second-writer/bypass refusal, opposite backend attempts,
   process death, lock release on restart, and no profile/lock-path alias
   escapes. Pin an Amu profile built with all notepad wires and test this
   with the real guest on Linux. A future mixed-writer implementation would
   also need a common lock on quota-check plus mutation, atomic entry
   replacement, a clear recovery contract, and paired race/crash controls.
4. If Organizer chooses files, authorize a separate switch with both
   schedulers/CLIs stopped, writes to the old SQLite path fenced and a
   detached validated snapshot and receipt bound to the same profile. Stage
   and verify row counts/hashes, then switch the marker and writer ownership
   while the fence is held. Check both clients in a disposable copy first,
   including legacy same-profile override refusal by the supervisor and
   rollback before new writes. After file mutations, reconcile and verify
   those changes before allowing a return to SQLite. Keep the old DB for
   audit. A missing marker after activation must cause an operational
   refusal rather than resurrecting stale SQLite state. Live migration
   needs separate authorization.
