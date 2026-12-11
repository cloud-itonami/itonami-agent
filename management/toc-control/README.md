# Itonami TOC + Dijkstra Work-Control OSDK (`management/toc-control`)

Operational Palantir OSDK ontology and hardened two-phase client for the
Syachi/Itonami Theory-of-Constraints (DBR) and Dijkstra Shortest-Expected-Delay
agent work-control architecture.

This package mirrors `management/foundry-receipt/` and is completely separate
from `osdk/` (dual-maintenance EDN parity) and from the Kotoba/Amu selfhost
native execution path. Never hand-edit `osdk/ontology.mts` or
`osdk/data/*.osdk.mts`.

## Ontology Surface

- **15 Object Types**: `WorkItem`, `StageTransition`, `StageEstimateBaseline`,
  `WorkerProfile`, `ComputeNode`, `InferenceRail`, `TocConstraintDrum`,
  `ExecutionRun`, `RoutingDecision`, plus the canonical delivery/deploy/worktree/PR/org-OSDK
  plane (`DeliveryStageRun`, `DeployPipelineTarget`, `DeployExecutionReceipt`,
  `WorktreeControlRecord`, `PrGovernancePolicyRun`, `OrgOsdkAdoptionRecord`).
- **14 Directed Links**: `work-item-children`, `work-item-transitions`,
  `work-item-runs`, `work-item-routing-decisions`, `worker-runs`, `node-rails`,
  `node-runs`, `rail-runs`, `run-transitions`, `drum-work-items`,
  `deploy-target-receipts`, `work-item-delivery-stage-runs`,
  `work-item-deploy-receipts`, `repo-worktree-controls`.
- **15 Actions**: `estimate-and-gate-work-item`, `decompose-work-item`,
  `admit-and-route-work-run`, `record-stage-transition`,
  `complete-execution-run`, `update-rail-and-node-telemetry`,
  `rebalance-toc-drum`, `record-delivery-stage-run`, `register-deploy-target`,
  `execute-deploy-stage`, `register-worktree-control`, `record-worktree-action`,
  `evaluate-pr-autonomy`, `upsert-org-osdk-adoption`, `update-org-osdk-adoption`.

## Autonomous Delivery & Stage-Progression Controller

- `delivery-control.mts`: contract-aligned with `@itonami/series-app/work-control`
  (`cloud-itonami/itonami-lib@31cad188766b`) — zero-`.sh` deploy validation,
  ordered deploy stage state machine, TOC worktree cap & dirty/active GC guard,
  `autonomous-pr-policy-v1` (`P0..P10`, `ScopeExclusionPolicy` fail-closed,
  `requiresHumanDecision: false`), cross-org Dijkstra OSDK adoption planner,
  and `planNextEngineeringStep`.
- `lifecycle-controller.mts`: `advanceEngineeringLifecycle` selects the single
  highest-leverage TOC + Dijkstra step, validates via `VALIDATE_ONLY`, executes
  via `VALIDATE_AND_EXECUTE` (`returnEdits: "ALL"`) or emits a structured
  dispatch receipt, and records Touch/Wait flow telemetry with zero human
  decision escalation.
- `cli.mts`: TypeScript `.mts` CLI/dispatcher hook (`plan`, `advance`,
  `evaluate-pr`, `evaluate-worktree-gc`, `org-osdk-plan`).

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
