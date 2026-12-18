# OSDK definitions (dual-maintenance mode)

Generated Palantir OSDK definitions for this repository's EDN data
(Kanji #655, Phase 2 / Wave 1, Yataverse item 880).

**The `.edn` files remain canonical.** Nothing here replaces them; every `.edn`
file in the repository is unchanged. The `.mts` files mirror them and are
checked against them by `osdk/parity.mts`. Until cutover, edit the `.edn` and
regenerate; never hand-edit the generated `.mts`. (The generated file headers
say ".mts is canonical"; that is the generator's cutover wording, not the
current mode.)

`osdk/` is hosted tooling. It is not part of the Kotoba/Amu selfhost native
path or the Otehon path: no native gate, build, packaging or runtime reads it,
the CI job is not a required check, and it grants no runtime authority.

| Path | What |
|---|---|
| `ontology.mts` | `@osdk/maker` ontology: `EdnArtifactIndex` + 250 inferred object types, 250 links, create/modify actions |
| `data/*.osdk.mts` | one typed data module per parseable EDN data file (151), with `CANONICAL_EDN_FORMS` |
| `index.mts` | barrel with package metadata and module list |
| `parity.mts` | lossless EDN ↔ `.osdk.mts` parity gate, including the deferral and invalid-fixture rules |
| `tools/edn-parser.mts` | EDN parser vendored unchanged from the generator |

## Commands

```sh
pnpm osdk:parity    # no install needed (Node >= 22.18); exits 1 on any drift
pnpm install        # only for osdk:compile
pnpm osdk:compile   # compiles ontology.mts to osdk/ontology.json (gitignored)
```

CI runs both in `.github/workflows/osdk-parity.yml`.

`osdk:parity` covers the git-tracked `.edn` files only. It skips toolchain
configs (`deps.edn`, `cljk-origin.edn`, `kotoba-harness.pin.edn`, …), sensitive
files and GFTD/MITHRIL paths, and fails on: canonical EDN mismatch, source
sha256 drift (the `.edn` changed without regenerating), unmapped keys,
tagged-literal count mismatch, malformed seed records, a data `.edn` with no
module that no deferral rule covers, a module for a deferred file, an
unparseable `.edn` that is not a listed invalid fixture, a listed invalid
fixture that now parses, or an orphan module.

## Deferred files

The deferral rules are the `DEFERRAL` constant in `parity.mts`, the same
contract as cloud-itonami/app-itonami-global-energy-datoms#18 and
cloud-itonami/app-itonami-itonami-registry#142: a file above 2 MiB (the
generator's inline ceiling) gets no module and no compact `.rows.jsonl`; the
gate still parses it and reports `DEFER`. No tracked EDN data file here is
above 2 MiB (the largest is 602 KB), so nothing is deferred today. There are no
path rules.

## Invalid test fixtures

`INVALID_TEST_FIXTURES` in `parity.mts` lists two upstream Otehon test files
that are not valid EDN: each ends with an unmatched closing `]`. They are not
fixed here. The gate parses each one, reports `SKIP` with the reason, and fails
if one of them starts to parse (then remove the entry and generate its module).

| File | Parser error |
|---|---|
| `otehon/test/cases.edn` | `Unmatched closing delimiter ']' (at line 5211, col 3)` |
| `otehon/test/must-fail.edn` | `Unmatched closing delimiter ']' (at line 521, col 3)` |

## Provenance

Generated from `origin/main` at `d487f8d` with the EDN-to-OSDK generator
(Kanji #655), run unmodified with repo-relative source paths,
`maxFileBytes = 2 MiB` and the default inline output (no `--compact`):

| File | sha256 |
|---|---|
| `generator.mts` | `00e342a75345da024858c794280aba19e26fd8bfbfe10f4bab62debc566872fb` |
| `edn-parser.mts` (vendored as `tools/edn-parser.mts`) | `d85210019e88110cdb3724321a133de841497060f2e2db00bbbd1c0ee3203c39` |
| `parity.mts` (generator side) | `adea4eacd6f3645301dc08132d5b2eb078302321af2c53dbfc348b8ee8ec28a2` |
| `exclusions.mts` | `9c9b29340f19d196d2af26734a22fe683ef828234a2389f61711a8cd0728757c` |
| `scan.mts` | `0c4ec6fd74f9df436ca2b03db7aac99144076fbef414fdad22de6763ca4a1fb4` |

This generator version is newer than the one used for #18 and #142
(`2b0d807a…`). It adds a compact row-table output that switches on only for
files above 2 MiB; inline output for files up to 2 MiB is expected to be
unchanged, and a #142 module regenerated with this version was identical
except for `generatedAt`.
