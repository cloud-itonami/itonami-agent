# Native public-funds on-demand fixture

The Darwin arm64 diagnostic builder adds an explicit fixture opt-in to its
private copy of the ordinary `itonami-agent -p awai-public-funds -z` entry.
The source launcher retains the closed product policy and returns 78 even
with the fixture environment flag. The diagnostic launcher without opt-in
also returns 78. The fixture refuses
other profiles, mutable profile members and arbitrary questions, and accepts
only the checked-in fictional task. It uses the repository's existing
awai-public-funds bundle CID. The fixture pins every tracked member byte for
byte, including the manifest and configuration, and checks both again in the
native guest through scoped FD3. Only the fictional prompt flows to HTTP.

The Amu guest exchanges bounded private stdio frames with the test controller.
The controller supplies a synthetic resolver decision bound to the job, fresh
run ID, profile, bundle, rail, model, loopback origin, expiry and budget. The
guest emits one dispatch only after validating those fields. The controller
performs one isolated loopback HTTP POST and supplies response metadata from
that reply. The guest checks the run, attempt, status, real response model,
response ID, node, finish, actual usage counters, output budget and SHA-256
before returning the draft. Unqualified post-dispatch results return 1 with an
ineligible receipt; pre-dispatch scope refusals return 2 with zero calls.
The frame transport is private to the fixture harness. The test fixture
package is not a distribution artifact.

The stdout SHA covers the accepted UTF-8 answer and final newline. Evidence
contains allowlisted metadata and the digest; the prompt, answer and unrelated
headers are not retained in receipts or logs. The lab transport does not read
credential files or send an Authorization header. The receipt carries
`synthetic: true`. The fixture arm has no redirect, second provider or retry.

## Upstream registration

AWAI-131 owns native profile-aware host enforcement. Itonami #26 supplies the
native signing and scoped fixture pattern, and #344 exercises an isolated
resident/UDS pilot. Their fixed-response wire-11 arm cannot expose the HTTP
response ID, node and status needed here. The Python controller is test
instrumentation for the missing arm. The production path still requires an
approved native broker and controller with an authenticated receipt boundary.
No alternative host or broker is installed.

The production resolver belongs on the authority side of the broker. It must
bind the verified Bot DID, delegator and delegation reference, `inference:chat`,
audience `https://api.murakumo.cloud`, one approved model and output budget to
the grant. The broker will pass the inference Biscuit as Bearer to
`https://api.murakumo.cloud/v1/chat/completions`. The expiry is bounded by
both 15 minutes from issuance and the delegation expiry. Failure to obtain or
validate authorization or confirm revocation status, expiry, target mismatch
and refusal stop the call. After an uncertain dispatch, there is no automatic
resend or reauthorization. The Dev #373 resolver interaction and public
credential exchange are outside the fixture. The repository profile still
declares `mishima`; the synthetic pin to `inkling-2-mini-sq-10` does not change
that profile or register a live model. Production remains unavailable until
these dependencies are resolved and the normal entry passes an approved live
acceptance with a short-lived reference and eligible public model.

## Reproduce the native fixture

Run under the task worktree on Darwin arm64 with a fresh output directory.
Obtain the exact Amu checkout `87ec570aff47a0a21b4876fcda4fa9d4e3b934fb`.
The builder verifies the compiler, packager and SHA-256 source pins.

```sh
bin/build-macos-public-funds-fixture .agent-output/amu "$PWD/.agent-output/fixture"
python3 -B test/native/check_macos_public_funds_receipt.py .agent-output/fixture .agent-output/evidence
```

The test drives the packaged ordinary shell entry, the signed selfhost Mach-O
guest, and the isolated HTTP stub. Its JSON artifact reports case results,
actual POST counts and redacted synthetic receipts. The previous SCI oracle
at `02b6b9ef49b33068ae85396bdb770b4a386241c9` informed the response fields and
negative controls. It is outside the build and execution path.

## Local integration with the fixed Dev #373 fixtures

The optional `--dev373` control drives the same native entry. Stage the
`authn/` tree at `a7f46ec5cd046d1be6d67415c6b8d0e4491e5eef` and
`packages/api/test-support/delegated_inference.mjs` at
`45a35035ef6228ac14524a2ce9b7ca47d1ac7ca1` with `git archive` under
`.agent-output`. Authn creates an SCI scratch overlay beside its staged
fixture.

Set `DEV373_AUTHN_FIXTURE` and `DEV373_VERIFIER_FIXTURE` to those staged
modules. Set `DEV373_CANONICAL_FLEET` to `src/fleet_gateway_origin.js`
at Dev's served-model head `1741001daea2747e2714e2ae75738816cd603512`.
To reproduce it, archive parent `a19259c3bdfc3704f0c52af22d1a2a1cc714eab8`
into a separate Git directory under `.agent-output` and check/apply the
Dev patch with SHA-256
`9c983672c5e36e2b828620c300283cbbc6065454bc5698a0ec7af4caa7d4eeda`.
Run `node --test test/fleet_served_model.test.mjs` there and point
`DEV373_RECEIPT_FIXTURES` to Dev's attached `receipt-fixtures.mjs`. Set
`DEV373_KOTOBA_SRC` to Dev's pinned Kotoba extraction,
`DEV373_NBB_INDEX` to the SCI fork at
`1675e6aab65d5a99e37840cc5012bc2eca6f4a07` and `NODE_PATH` to the Dev
Authn fixture dependencies. Node 26 runs the local test controller.

```sh
python3 -B test/native/check_macos_public_funds_receipt.py \
  .agent-output/fixture .agent-output/dev373-evidence --dev373
```

The resolver requests one synthetic grant per fresh DID session. Its opaque
Bearer stays inside the controller. The fixed verifier receives an in-process
request for the logical public URL with one model, 32 output tokens and
`stream: false`. Only the synthetic origin sees a literal loopback POST.
Exchange refusal, revocation and expiry result in zero origin traffic. A
dropped response yields an unknown outcome with one origin attempt.

The merged [native broker policy](native-public-funds-broker-policy.md)
owns product admission, receipt eligibility and recovery. This fixture tests
the same-attempt HTTP handoff through the fixed Dev components without
installing an authenticated native broker.

The fixed gateway verifies the original model at the synthetic origin
boundary and returns `X-Murakumo-Served-Model` on the same successful JSON
response. The controller requires one exact value under that
case-insensitive name. Duplicate and comma-folded fields are ineligible.
It passes the observed model and remaining same-attempt metadata to the
native guest. The separate SSE fixture still exercises the existing
development control. AWAI-131 and #26/#344 own the production host and
broker registration. Production needs the served-model gateway contract
on the approved path plus an independently approved live acceptance.
