# AWAI-131 public-funds host policy

The ordinary `itonami-agent -p PROFILE -z INPUT` entry dispatches to the
release-installed `headless-product/itonami-profile-host`. The release must
install the host and a one-line SHA-256 pin in
`bin/macos-headless-product-host.sha256` together in its trusted package.
The launcher checks the pin and the native code signature before forwarding
the invocation. A missing or invalid package exits 78 without printing the
input. There is no environment-controlled host or fixture fallback.

The native product host must enforce the registered profile scope and submit
through the authenticated authority and receipt ports described below. The
launcher verifies the local executable identity. Product registration and
request authorization belong to the host, and a successful host process alone
does not qualify an origin receipt.
[Itonami #26](https://github.com/cloud-itonami/itonami-agent/pull/26) ·
[AWAI-131](https://linear.app/kotobalabs/issue/AWAI-131)

`kotoba/agent_cli/public_funds_broker_policy.kotoba` is the native decision
component for the host. It expects facts from an installed, authenticated
host, rather than treating raw controller input as authority.

- Compare the selected profile, bundle, signed artifact, rail, endpoint
  and model with the registered scope and verified authority. Bind that
  decision to the session, job, run, attempt number and input SHA-256.
  Require a prepared first attempt, an empty toolset, the signed output
  cap and at most 90 seconds within the live grant deadline.
- Leave the grant opaque to the agent. The authority port supplies the
  decision only after checking the authenticated holder and delegation,
  exact audience and action, current revocation, atomic single use, and
  expiry bounded by 15 minutes, delegation and session.
- Fold raw header pairs from the same authenticated response. Compare field
  names case-insensitively. Require exactly one exact, unjoined
  `X-Murakumo-Served-Model` and one trusted origin node. A duplicate,
  including an identical field, or a comma-folded value fails. Keep the
  origin status, response ID, finish and actual usage from that response.
  Compare the trusted served model to the registered model. The public
  response body's normalized `model` is outside the receipt input.
- Bind the receipt to the same attempt and scope. Require eligible origin
  status, coherent usage within the approved output cap and SHA-256 of
  exact UTF-8 stdout including its terminal LF.
- Keep outcome classification separate from submission. A committed result
  lacking an eligible origin receipt, including a KLR1-only journal entry,
  is ineligible. An unproven result is unknown. Only the original prepared
  first attempt may be submitted. Durably consume it before starting a
  send. Readback never reauthorizes, retries or selects another model.

The policy functions do not exchange grants, verify signatures, parse HTTP
or open a journal. Their inputs must come from a native broker that has
verified the signed executable and the immutable profile closure, holds the
journal lease, and owns the transport. The registered model is supplied by
that broker. The copied profile's declared `mishima` and the local synthetic
test model do not establish a product model registration. The existing #26
resident's stage, signed process identity, journal and KRR1 recovery retain
their current contract.

## Pinned integration inputs

| Input | Fixed identity |
| --- | --- |
| Itonami Bots normal-entry fixture | #27 `b8cd582e21f449d9e6ccd7d898a35e507ece56d2`, signed guest SHA-256 `db6ca3ab4969ad63f8dea6f0a87354a14d3ee4bc54fc03b655e7adbcd46795c1` |
| Dev Authn and verifier | `a7f46ec5cd046d1be6d67415c6b8d0e4491e5eef` and `45a35035ef6228ac14524a2ce9b7ca47d1ac7ca1` |
| Historical Dev routing overlay | SHA-256 `ece35e0ce44aa39454a6c42ee3ddc554b9a743919d4e254665c2fc59a681a0a8` for the original #27 `09a58992` combination |
| Dev Served-Model candidate | `1741001daea2747e2714e2ae75738816cd603512`; patch SHA-256 `9c983672c5e36e2b828620c300283cbbc6065454bc5698a0ec7af4caa7d4eeda`; consumer examples SHA-256 `56bd1edcfa1075dc67b62ae73e6e91ab1e572097b9bbc63e7f9d093c886b4e2a` |

The current mixed-input fixture uses #27's unchanged tests from `b8cd582e`
and Dev's fixed Served-Model candidate. Node and SCI run only the external
test controller. The fixtures use isolated loopback and do not register a
resolver or make public POSTs. [Fixed #27 procedure](https://github.com/cloud-itonami/itonami-agent/blob/b8cd582e21f449d9e6ccd7d898a35e507ece56d2/docs/native-public-funds-receipt.md)

## Native check

Use the exact **Amu #1906** checkout from the
[resident build guide](macos-headless-resident-candidate.md). On a supported
Darwin arm64 host or the stock macOS CI runner, run this from the worktree.

```sh
/bin/sh test/native/check_macos_public_funds_broker_policy.sh \
  "$amu" "$PWD/.agent-output/public-funds-policy"
```

The check source-locks the native decision component with Amu's pinned
SHA-256 source, builds and strictly verifies its Mach-O, then runs it with a
cleared environment. It exercises policy decisions, raw headers, exact
UTF-8 evidence and the ineligible versus unknown recovery distinction. A
separate negative command checks the actual closed entry with a private
input canary and fixture and legacy environment controls.

## Product registration dependencies

Dev's fixed verifier is synthetic test support. Its candidate authoritative
header needs the approved service release and registered Bot resolver. Itonami
needs the authenticated native interface that presents the verified opaque
authority decision and same-attempt origin response to the broker. Amu #1907
is an independent synthetic provider transport. KRJ2 persists a validated
KLR1 and KRR1 replays it. The trusted controller needs a versioned same-commit
origin receipt and lookup contract while existing KRR1 stays compatible.
Older records remain readable and cannot qualify a public-funds receipt.
[Amu #1907 transport and durability contract](https://github.com/kotoba-lang/amu/blob/d3ec11ce0ea9b01fe0b3fa9ae3af4f0224bb404e/docs/darwin-resident-provider-transport.md#durability-and-recovery)

AWAI-131 seven-profile acceptance also requires approved immutable scope,
operator-supplied inputs, budgets, empty toolsets and model registration for
each profile, then authorized real first turns with signed runtime and
durable result readback. The Darwin policy and memory retest under Kanji #362
has its own evidence and gate.
