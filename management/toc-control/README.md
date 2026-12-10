# Itonami TOC + Dijkstra Work-Control OSDK (`management/toc-control`)

Operational Palantir OSDK ontology and hardened two-phase client for the
Syachi/Itonami Theory-of-Constraints (DBR) and Dijkstra Shortest-Expected-Delay
agent work-control architecture.

This package mirrors `management/foundry-receipt/` and is completely separate
from `osdk/` (dual-maintenance EDN parity) and from the Kotoba/Amu selfhost
native execution path. Never hand-edit `osdk/ontology.mts` or
`osdk/data/*.osdk.mts`.

## Ontology Surface

- **9 Object Types**: `WorkItem`, `StageTransition`, `StageEstimateBaseline`,
  `WorkerProfile`, `ComputeNode`, `InferenceRail`, `TocConstraintDrum`,
  `ExecutionRun`, `RoutingDecision`.
- **10 Directed Links**: `work-item-children`, `work-item-transitions`,
  `work-item-runs`, `work-item-routing-decisions`, `worker-runs`, `node-rails`,
  `node-runs`, `rail-runs`, `run-transitions`, `drum-work-items`.
- **7 Actions**: `estimate-and-gate-work-item`, `decompose-work-item`,
  `admit-and-route-work-run`, `record-stage-transition`,
  `complete-execution-run`, `update-rail-and-node-telemetry`,
  `rebalance-toc-drum`.

## Client Guarantees

- Isolated loopback-only custom `fetch` transport (origin pinned, port `8788`
  refused, `redirect: "error"`, strict allowlist of OSDK paths).
- Two-phase action execution: `VALIDATE_ONLY` -> `VALIDATE_AND_EXECUTE`
  (`returnEdits: "ALL"`) -> typed readback verification.

## Commands

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm generate
pnpm check
YATAVERSE_TEST_CHECKOUT=/path/to/pinned/yataverse pnpm test
```
