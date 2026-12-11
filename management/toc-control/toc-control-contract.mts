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
  // Delivery, zero-.sh deploy, worktree GC, autonomous PR governance, and org-OSDK control
  recordDeliveryStageRun: "record-delivery-stage-run",
  registerDeployTarget: "register-deploy-target",
  executeDeployStage: "execute-deploy-stage",
  registerWorktreeControl: "register-worktree-control",
  recordWorktreeAction: "record-worktree-action",
  evaluatePrAutonomy: "evaluate-pr-autonomy",
  upsertOrgOsdkAdoption: "upsert-org-osdk-adoption",
  updateOrgOsdkAdoption: "update-org-osdk-adoption",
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
export const ID_PATTERN = "[a-zA-Z0-9][a-zA-Z0-9._:/-]{1,127}";
export const ISSUE_KEY_PATTERN = "[A-Z][A-Z0-9]{1,15}-[0-9]{1,8}";
export const SHA256_OR_EMPTY_PATTERN = "(?:|[0-9a-f]{64})";
export const SHA256_PATTERN = "[0-9a-f]{64}";
export const ISO_UTC_PATTERN = "[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\\.[0-9]{1,9})?Z";
export const ISO_UTC_OR_EMPTY_PATTERN = "(?:|[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\\.[0-9]{1,9})?Z)";
export const MIN_SPLIT_CHILDREN = 2;
export const MAX_SPLIT_CHILDREN = 10;
export const MIN_EDGE_WEIGHT = 0.01;

// Canonical delivery / deploy / worktree / PR autonomy / org-OSDK patterns
// aligned with @itonami/series-app/work-control (cloud-itonami/itonami-lib@31cad188766b).
export const OWNED_ORG_PATTERN = "cloud-itonami|network-awai|kotoba-lang|com-junkawasaki";
export const REPO_ID_PATTERN = "[a-zA-Z0-9._-]+/[a-zA-Z0-9._-]+";
export const DEPLOY_TARGET_KIND_PATTERN =
  "cloudflare-workers|cloudflare-pages|macos-tauri-app|android-apk-fdroid|mac-mini-lan-node";
export const DEPLOY_EXECUTOR_KIND_PATTERN = "osdk-typescript";
export const OSDK_TS_ENTRYPOINT_PATTERN =
  "(?!.*\\.(?:sh|bash|zsh|ksh|fish|csh|mjs|cjs|bat|cmd|ps1)(?:$|[?#\\s]))[a-zA-Z0-9._/@:-]+\\.m?ts";
export const DEPLOY_STAGE_PATTERN = "precheck|build|verify|deploy|live-readback|completed|rolled-back";
export const DEPLOY_PREV_STAGE_PATTERN = "(?:|precheck|build|verify|deploy|live-readback|completed|rolled-back)";
export const DELIVERY_STAGE_PATTERN =
  "plan|implement|test|verify|review|ci|pr-merge|merge|deploy|live-readback|worktree-gc|done|rolled-back|failed";
export const DELIVERY_PREV_STAGE_PATTERN =
  "(?:|plan|implement|test|verify|review|ci|pr-merge|merge|deploy|live-readback|worktree-gc|done|rolled-back|failed)";
export const DELIVERY_STATUS_PATTERN = "pending|running|passed|failed|rolled-back|skipped";
export const DEPLOY_STATUS_PATTERN = "passed|failed|rolled-back";
export const LIVE_READBACK_STATUS_PATTERN = "pending|healthy|degraded|failed|rolled-back";
export const WORKTREE_STATE_PATTERN = "clean|dirty|active|reclaimed";
export const WORKTREE_GC_ELIGIBILITY_PATTERN =
  "eligible-merged|eligible-stale|protected-active|protected-dirty|protected-primary|reclaimed";
export const WORKTREE_ACTION_PATTERN = "register|inspect|allocate|sync|lock|unlock|reclaim|prune";
export const LINKED_PR_STATE_PATTERN = "(?:|open|merged|closed|none)";
export const PR_POLICY_VERSION_PATTERN = "autonomous-pr-policy-v1";
export const PR_POLICY_RULE_PATTERN = "P0|P1|P2|P3|P4|P5|P6|P7|P8|P9|P10";
export const PR_AUTONOMY_DISPOSITION_PATTERN =
  "auto-merge|auto-undraft-and-merge|auto-remediate|auto-wait-upstream|auto-wait-ci|auto-hold-safety|auto-hold-editorial|deny-external";
export const PR_CI_STATUS_PATTERN = "passing|failing|pending|running|unknown";
export const PR_REVIEW_STATE_PATTERN = "approved|changes-requested|commented|pending|none";
export const AUTHORITY_TIER_PATTERN = "L2-auto|L3-delegated|L4-owner";
export const ACTOR_KIND_PATTERN = "human|agent";

export function matches(value: unknown, pattern: string): value is string {
  return typeof value === "string" && new RegExp(`^(?:${pattern})$`, "u").exec(value)?.[0] === value;
}

export function isIsoUtc(value: unknown): value is string {
  return matches(value, ISO_UTC_PATTERN);
}
