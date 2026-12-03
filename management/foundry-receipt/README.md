# Isolated Foundry receipt registration

The management command registers one digest-only copy of an eligible AWAI-131
synthetic origin receipt. It consumes `summary.json` from the signed
[resident origin receipt fixture](../../docs/macos-resident-origin-receipt-controller.md).
Use the summary from the trusted fixture controller after its local checks and
recovery finish. The command expects the controller's synthetic scope, HTTP 200,
the original first attempt, and recovery with zero new exchanges or grants.
It copies only the original run ID, attempt, KOR1 SHA-256 and stdout SHA-256.
The local receipt files stay authoritative. The native launcher and resident
start independently of this management package.

`ontology.mts` defines the object and creation Action with Palantir Maker.
`pnpm generate` compiles the ontology and generates the SDK, including
the RID served by the isolated Yataverse server. The Action is create-only
and the original run ID is the primary key. The server checks bearer
authorization, required fields, the first attempt and the primary key.
The pinned Yataverse compatibility server applies the text constraints
through its existing criteria overlay. The isolated test starts a fresh
server instance on an ephemeral IPv4 loopback port with an empty scratch store.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm generate
pnpm check
YATAVERSE_TEST_CHECKOUT=/path/to/pinned/yataverse \
  ITONAMI_RECEIPT_TEST_INPUT=/path/to/verified/summary.json \
  ITONAMI_RECEIPT_TEST_OUTPUT=/path/to/scratch/evidence \
  pnpm test
```

Check out Yataverse at
`d84836bd5c2b37fa8287c6c8feb802a91cc08b9e` and install its locked
dependencies with pnpm 10.17.1 and Node 24. Without
`ITONAMI_RECEIPT_TEST_INPUT`, CI uses a generated synthetic summary to
exercise the same boundary. On an external development volume, stage a copy
of this package on that volume before running the commands. Set pnpm's
`--store-dir`, `--config.cache-dir` and `--config.state-dir`, and the
`TMPDIR` environment variable, to task directories on the same volume.
Maker IR, generated SDK, TypeScript output and `node_modules` are relative to
the staged package.

For an instance of the fixture server using the same Maker IR and criteria,
`pnpm --silent receipt register <loopback-url> <summary-file>` takes the
server's synthetic bearer on stdin, applies the generated Action once, and
reports success only after the same run ID and both digests read back.
Use `pnpm --silent receipt read <loopback-url> <run-id>` with the same
stdin convention for read-only reconciliation after a duplicate or an
uncertain outcome. A duplicate returns a failure and leaves the original
row intact. The command reports failed readback without resending.
The fixed resident Yataverse port 8788 is excluded. Use a scratch instance
and its in-memory test bearer.
