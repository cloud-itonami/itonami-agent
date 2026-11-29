# AWAI-131 resident origin receipt consumer

The Itonami fixture controller exercises Amu #1908's kind 7 lookup on
Darwin arm64. It uses the verified Amu broker, resident and local synthetic
provider. The ordinary `itonami-agent -p awai-public-funds -z` entry still
returns 78 without a registered product host.
[Amu contract](https://github.com/kotoba-lang/amu/blob/6fc38def98ee6dc61f2d762b4033fa36ef94826c/docs/darwin-resident-origin-receipt.md) ·
[Product policy](native-public-funds-broker-policy.md)

## Lookup boundary

Retain the original pair, generation and first-attempt scope from the
accepted admission. Send only KRC1 kind 7 for readback. The test controller
checks the launcher's and resident's live arm64 CodeDirectory identities
after each launch. It checks the pair echoed by KRO1, then compares the
original generation, attempt, approval payload, canonical KLM1, HTTP
request body and immutable provider tuple against the KOR1 fields. It
validates the KLR1 bytes and digest and checks the origin's status, response
ID, served model, node, finish and usage from that one reply.

Kind 12 is the only eligible outcome. The controller compares both KLR1 and
KOR1 byte-for-byte before and after restart. The stdout evidence is SHA-256
of the exact emitted UTF-8 answer and LF. It is a different byte sequence
from either binary record. Kind 13 denotes a legacy result with receipt
absent. Kind 14 denotes a committed result with ineligible origin evidence.
Kind 6 is unknown and kind 8 is missing. None of those four outcomes emits
eligible stdout. Restart readback uses no registration, exchange, grant,
provider connection or resend.

The fixture uses the fixed response ID, model and node from the Amu synthetic
provider. Its stdout is emitted by the Itonami **fixture controller**. The
closed product entry has no stdout against which to check a product receipt.
The separate #27/Dev mixed fixture verifies an authoritative Served-Model
response and its own native stdout. Those bytes belong to that fixture's
attempt and cannot stand in for a #1908 attempt.
[Fixed #27 procedure](https://github.com/cloud-itonami/itonami-agent/blob/b8cd582e21f449d9e6ccd7d898a35e507ece56d2/docs/native-public-funds-receipt.md)

## Reproduction

Use exact Amu `6fc38def98ee6dc61f2d762b4033fa36ef94826c`, run
`46281051433`, successful `mac-resident` job `141403075527` and artifact
`15318193189`. The consumer verifies the GitHub metadata, ZIP digest
`5ba926a3f73f17067a7516294841a98b713b60eedcf95a7ac6920f49060c300e`, nested
tar and receipt hashes, all archive member hashes, five strict arm64
signatures and their CodeDirectory hashes. The provider peer is also
observed live in the delayed-send control.
[Pinned job](https://github.com/kotoba-lang/amu/actions/runs/46281051433/job/141403075527) ·
[Pinned artifact](https://github.com/kotoba-lang/amu/actions/runs/46281051433/artifacts/15318193189)

```sh
mkdir -p .agent-output
out=$(mktemp -d "$PWD/.agent-output/origin-392.XXXXXX")
head=6fc38def98ee6dc61f2d762b4033fa36ef94826c
gh api repos/kotoba-lang/amu/actions/artifacts/15318193189 > "$out/artifact.json"
gh api repos/kotoba-lang/amu/actions/jobs/141403075527 > "$out/job.json"
gh api repos/kotoba-lang/amu/actions/artifacts/15318193189/zip > "$out/bundle.zip"
gh api "repos/kotoba-lang/amu/contents/scripts/seed/check-macos-resident.py?ref=$head" \
  --jq .content | /usr/bin/base64 -D > "$out/driver.py"
python3 -B test/native/test_resident_origin_receipt.py
python3 -B test/native/check_macos_resident_origin_receipt.py \
  "$out" "$out/driver.py" "$out/run" > "$out/controller.stdout"
cmp "$out/controller.stdout" "$out/run/restart.controller.stdout"
cmp "$out/run/accepted.klr1" "$out/run/restart.klr1"
cmp "$out/run/accepted.kor1" "$out/run/restart.kor1"
```

The signed-fixture run checks real KRJ1, KRJ2 seeded from a live KRJ3 commit
while the launcher is stopped, and ineligible KRJ3. It kills a launcher only
after the delayed peer reports request bytes, and checks recovery is unknown
with zero new submissions. It also reseals deliberately wrong attempt and
KLR1 digest bindings within its private test journal. The pinned producer
job separately covers pending-file sync failure and post-sync loss before
delivery. The later `279db5fa` upstream head only changes the producer test
driver, scheduling the historical-writer rollback probe after durable
consume. The consumer uses the exact pinned driver and does not run a
historical writer.

## Product dependency

Real use requires the approved registered model and endpoint binding,
authoritative Dev transport and native live authority under #373. The
synthetic pins cannot qualify the real product. The fixture controller is
test infrastructure, and the existing product paths, staged identity and
guest KRR1 contract retain their behavior. Kanji #362's startup and memory
measurements are separate.
