export const ontologyId = "itonami-toc-work-control";
export const ontologyRid = `ri.ontology.yataverse.ontology.${ontologyId}`;

export const ACTIONS = {
  estimateAndGateWorkItem: "estimate-and-gate-work-item",
  decomposeWorkItem: "decompose-work-item",
  admitAndRouteWorkRun: "admit-and-route-work-run",
  recordStageTransition: "record-stage-transition",
  completeExecutionRun: "complete-execution-run",
  updateRailAndNodeTelemetry: "update-rail-and-node-telemetry",
  rebalanceTocDrum: "rebalance-toc-drum",
} as const;

export const ALLOWED_ACTION_API_NAMES: ReadonlySet<string> = new Set(Object.values(ACTIONS));

export const STAGES = [
  "queued",
  "estimate",
  "plan",
  "implement",
  "test",
  "review",
  "ci",
  "merge",
  "done",
] as const;

export type StageName = (typeof STAGES)[number];

export const STAGE_PATTERN = STAGES.join("|");
export const SPAN_KIND_PATTERN = "touch|wait";
export const BUFFER_COLOR_PATTERN = "green|yellow|red";
export const GATE_STATUS_PATTERN = "pending|admitted|split-required|held|refused|completed";
export const RUN_STATUS_PATTERN = "admitted|running|completed|failed|held|refused";
export const COMPLETE_RUN_STATUS_PATTERN = "completed|failed|held|refused";
export const WORKER_ROLE_PATTERN = "implementer|reviewer|planner|steward";
export const ID_PATTERN = "[a-zA-Z0-9][a-zA-Z0-9._:-]{1,63}";
export const ISSUE_KEY_PATTERN = "[A-Z][A-Z0-9]{1,15}-[0-9]{1,8}";
export const SHA256_OR_EMPTY_PATTERN = "(?:|[0-9a-f]{64})";
export const SHA256_PATTERN = "[0-9a-f]{64}";
export const ISO_UTC_PATTERN = "[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\\.[0-9]{1,9})?Z";
export const MIN_SPLIT_CHILDREN = 2;
export const MAX_SPLIT_CHILDREN = 10;
export const MIN_EDGE_WEIGHT = 0.01;

export function matches(value: unknown, pattern: string): value is string {
  return typeof value === "string" && new RegExp(`^(?:${pattern})$`, "u").exec(value)?.[0] === value;
}

export function isIsoUtc(value: unknown): value is string {
  return matches(value, ISO_UTC_PATTERN);
}
