import {
  ACTIONS,
  ACTOR_KIND_PATTERN,
  AUTHORITY_TIER_PATTERN,
  BUFFER_COLOR_PATTERN,
  COMPLETE_RUN_STATUS_PATTERN,
  DELIVERY_PREV_STAGE_PATTERN,
  DELIVERY_STAGE_PATTERN,
  DELIVERY_STATUS_PATTERN,
  DEPLOY_EXECUTOR_KIND_PATTERN,
  DEPLOY_PREV_STAGE_PATTERN,
  DEPLOY_STAGE_PATTERN,
  DEPLOY_STATUS_PATTERN,
  DEPLOY_TARGET_KIND_PATTERN,
  GATE_STATUS_PATTERN,
  ID_PATTERN,
  ISO_UTC_OR_EMPTY_PATTERN,
  ISO_UTC_PATTERN,
  ISSUE_KEY_PATTERN,
  LINKED_PR_STATE_PATTERN,
  LIVE_READBACK_STATUS_PATTERN,
  OSDK_TS_ENTRYPOINT_PATTERN,
  OWNED_ORG_PATTERN,
  PR_AUTONOMY_DISPOSITION_PATTERN,
  PR_CI_STATUS_PATTERN,
  PR_POLICY_RULE_PATTERN,
  PR_POLICY_VERSION_PATTERN,
  PR_REVIEW_STATE_PATTERN,
  REPO_ID_PATTERN,
  SHA256_OR_EMPTY_PATTERN,
  SPAN_KIND_PATTERN,
  STAGE_PATTERN,
  WORKTREE_ACTION_PATTERN,
  WORKTREE_GC_ELIGIBILITY_PATTERN,
  WORKTREE_STATE_PATTERN,
} from "./toc-control-contract.mts";

function matchRule(parameterId: string, pattern: string, failureMessage = `Invalid ${parameterId}.`) {
  return {
    condition: {
      type: "comparison",
      comparison: {
        operator: "MATCHES",
        left: { type: "parameterId", parameterId },
        right: { type: "staticValue", staticValue: { type: "string", string: `${pattern}(?![\\s\\S])` } },
      },
    },
    failureMessage,
  };
}

function equalsParamPropRule(
  parameterId: string,
  objectParameterId: string,
  propertyTypeId: string,
  failureMessage: string,
) {
  return {
    condition: {
      type: "comparison",
      comparison: {
        operator: "EQUALS",
        left: {
          type: "objectParameterPropertyValue",
          objectParameterPropertyValue: { parameterId: objectParameterId, propertyTypeId },
        },
        right: { type: "parameterId", parameterId },
      },
    },
    failureMessage,
  };
}

function equalsStaticRule(parameterId: string, value: string | boolean | number, failureMessage: string) {
  const staticValue =
    typeof value === "string"
      ? { type: "string", string: value }
      : typeof value === "boolean"
        ? { type: "boolean", boolean: value }
        : { type: "integer", integer: value };
  return {
    condition: {
      type: "comparison",
      comparison: {
        operator: "EQUALS",
        left: { type: "parameterId", parameterId },
        right: { type: "staticValue", staticValue },
      },
    },
    failureMessage,
  };
}

// The pinned Yataverse compatibility server evaluates regex constraints and
// explicit transition overlays through withCriteriaOverlay.
export const criteria = {
  [ACTIONS.estimateAndGateWorkItem]: [
    matchRule("workItemId", ID_PATTERN),
    matchRule("drumId", ID_PATTERN),
    matchRule("issueKey", ISSUE_KEY_PATTERN),
    matchRule("stage", STAGE_PATTERN),
    matchRule("bufferColor", BUFFER_COLOR_PATTERN),
    matchRule("gateStatus", GATE_STATUS_PATTERN),
    matchRule("doneMeans", "\\S[\\s\\S]{2,511}", "doneMeans must be a non-empty acceptance specification."),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.decomposeWorkItem]: [
    matchRule("parentWorkItemId", ID_PATTERN),
    matchRule("childWorkItemId", ID_PATTERN),
    matchRule("drumId", ID_PATTERN),
    matchRule("issueKey", ISSUE_KEY_PATTERN),
    matchRule("stage", STAGE_PATTERN),
    matchRule("bufferColor", BUFFER_COLOR_PATTERN),
    matchRule("doneMeans", "\\S[\\s\\S]{2,511}", "Child doneMeans must be non-empty."),
    matchRule("updatedAt", ISO_UTC_PATTERN),
    equalsParamPropRule("parentWorkItemId", "parentWorkItem", "workItemId", "parentWorkItemId transition mismatch."),
  ],
  [ACTIONS.admitAndRouteWorkRun]: [
    matchRule("runId", ID_PATTERN),
    matchRule("decisionId", ID_PATTERN),
    matchRule("workItemId", ID_PATTERN),
    matchRule("workerProfileId", ID_PATTERN),
    matchRule("nodeId", ID_PATTERN),
    matchRule("railId", ID_PATTERN),
    matchRule("stage", STAGE_PATTERN),
    matchRule("startedAt", ISO_UTC_PATTERN),
    equalsParamPropRule("workItemId", "workItem", "workItemId", "workItem reference mismatch."),
    {
      condition: {
        type: "comparison",
        comparison: {
          operator: "EQUALS",
          left: {
            type: "objectParameterPropertyValue",
            objectParameterPropertyValue: { parameterId: "drum", propertyTypeId: "ropeReleaseOpen" },
          },
          right: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
        },
      },
      failureMessage: "TOC rope release must be open before admission.",
    },
  ],
  [ACTIONS.recordStageTransition]: [
    matchRule("transitionId", ID_PATTERN),
    matchRule("workItemId", ID_PATTERN),
    matchRule("runId", ID_PATTERN),
    matchRule("fromStage", STAGE_PATTERN),
    matchRule("toStage", STAGE_PATTERN),
    matchRule("spanKind", SPAN_KIND_PATTERN),
    matchRule("recordedAt", ISO_UTC_PATTERN),
    equalsParamPropRule("fromStage", "workItem", "stage", "Stage transition guard: workItem.stage must equal fromStage."),
  ],
  [ACTIONS.completeExecutionRun]: [
    matchRule("status", COMPLETE_RUN_STATUS_PATTERN),
    matchRule("exitReason", "\\S[\\s\\S]{0,119}", "exitReason must be non-empty."),
    matchRule("receiptSha256", SHA256_OR_EMPTY_PATTERN, "receiptSha256 must be empty or 64-hex sha256."),
    matchRule("completedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.updateRailAndNodeTelemetry]: [
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.rebalanceTocDrum]: [
    matchRule("bufferColor", BUFFER_COLOR_PATTERN),
    matchRule("approvalBufferZone", BUFFER_COLOR_PATTERN),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.recordDeliveryStageRun]: [
    matchRule("deliveryStageRunId", ID_PATTERN),
    matchRule("workItemId", ID_PATTERN),
    matchRule("repoId", REPO_ID_PATTERN),
    matchRule("org", OWNED_ORG_PATTERN, "SCOPE_EXCLUSION_EXTERNAL_ORG: org must be an owned org."),
    matchRule("stage", DELIVERY_STAGE_PATTERN),
    matchRule("previousStage", DELIVERY_PREV_STAGE_PATTERN),
    matchRule("status", DELIVERY_STATUS_PATTERN),
    matchRule("executorKind", DEPLOY_EXECUTOR_KIND_PATTERN, "SHELL_EXECUTOR_FORBIDDEN: executorKind must be osdk-typescript."),
    matchRule("entrypointPath", OSDK_TS_ENTRYPOINT_PATTERN, "SHELL_SCRIPT_FORBIDDEN: entrypointPath must be a .ts/.mts OSDK module."),
    matchRule("startedAt", ISO_UTC_PATTERN),
    matchRule("finishedAt", ISO_UTC_OR_EMPTY_PATTERN),
    matchRule("receiptSha256", SHA256_OR_EMPTY_PATTERN),
    matchRule("actorKind", ACTOR_KIND_PATTERN),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.registerDeployTarget]: [
    matchRule("targetId", ID_PATTERN),
    matchRule("repoId", REPO_ID_PATTERN),
    matchRule("targetOrg", OWNED_ORG_PATTERN, "SCOPE_EXCLUSION_EXTERNAL_ORG: targetOrg must be an owned org."),
    matchRule("targetKind", DEPLOY_TARGET_KIND_PATTERN),
    matchRule("executorKind", DEPLOY_EXECUTOR_KIND_PATTERN, "SHELL_EXECUTOR_FORBIDDEN: executorKind must be osdk-typescript."),
    matchRule("entrypointPath", OSDK_TS_ENTRYPOINT_PATTERN, "SHELL_SCRIPT_FORBIDDEN: deploy entrypointPath must be a .ts/.mts OSDK module."),
    matchRule("authorityTier", AUTHORITY_TIER_PATTERN),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.executeDeployStage]: [
    matchRule("receiptId", ID_PATTERN),
    matchRule("targetId", ID_PATTERN),
    matchRule("deploymentId", ID_PATTERN),
    matchRule("workItemId", ID_PATTERN),
    matchRule("stage", DEPLOY_STAGE_PATTERN),
    matchRule("previousStage", DEPLOY_PREV_STAGE_PATTERN),
    matchRule("executorKind", DEPLOY_EXECUTOR_KIND_PATTERN, "SHELL_EXECUTOR_FORBIDDEN: executorKind must be osdk-typescript."),
    matchRule("entrypointPath", OSDK_TS_ENTRYPOINT_PATTERN, "SHELL_SCRIPT_FORBIDDEN: deploy entrypointPath must be a .ts/.mts OSDK module."),
    matchRule("status", DEPLOY_STATUS_PATTERN),
    matchRule("artifactSha256", SHA256_OR_EMPTY_PATTERN),
    matchRule("liveReadbackStatus", LIVE_READBACK_STATUS_PATTERN),
    matchRule("startedAt", ISO_UTC_PATTERN),
    matchRule("finishedAt", ISO_UTC_PATTERN),
    matchRule("actorKind", ACTOR_KIND_PATTERN),
    equalsParamPropRule("targetId", "deployTarget", "targetId", "deployTarget targetId mismatch."),
  ],
  [ACTIONS.registerWorktreeControl]: [
    matchRule("worktreeId", ID_PATTERN),
    matchRule("hostId", ID_PATTERN),
    matchRule("repoId", REPO_ID_PATTERN),
    matchRule("org", OWNED_ORG_PATTERN, "SCOPE_EXCLUSION_EXTERNAL_ORG: org must be an owned org."),
    matchRule("state", WORKTREE_STATE_PATTERN),
    matchRule("gcEligibility", WORKTREE_GC_ELIGIBILITY_PATTERN),
    matchRule("linkedPrState", LINKED_PR_STATE_PATTERN),
    matchRule("lastAction", WORKTREE_ACTION_PATTERN),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.recordWorktreeAction]: [
    matchRule("state", WORKTREE_STATE_PATTERN),
    matchRule("gcEligibility", WORKTREE_GC_ELIGIBILITY_PATTERN),
    matchRule("linkedPrState", LINKED_PR_STATE_PATTERN),
    matchRule("lastAction", WORKTREE_ACTION_PATTERN),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.evaluatePrAutonomy]: [
    matchRule("policyRunId", ID_PATTERN),
    matchRule("repoId", REPO_ID_PATTERN),
    matchRule("policyVersion", PR_POLICY_VERSION_PATTERN),
    matchRule("matchedRule", PR_POLICY_RULE_PATTERN),
    matchRule("disposition", PR_AUTONOMY_DISPOSITION_PATTERN),
    matchRule("ciStatus", PR_CI_STATUS_PATTERN),
    matchRule("reviewState", PR_REVIEW_STATE_PATTERN),
    matchRule("evaluatedAt", ISO_UTC_PATTERN),
    equalsStaticRule(
      "requiresHumanDecision",
      false,
      "REQUIRES_HUMAN_DECISION_FORBIDDEN: autonomous-pr-policy-v1 strictly forbids requiresHumanDecision=true.",
    ),
  ],
  [ACTIONS.upsertOrgOsdkAdoption]: [
    matchRule("repoId", REPO_ID_PATTERN),
    matchRule("org", OWNED_ORG_PATTERN, "SCOPE_EXCLUSION_EXTERNAL_ORG: org must be an owned org."),
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
  [ACTIONS.updateOrgOsdkAdoption]: [
    matchRule("updatedAt", ISO_UTC_PATTERN),
  ],
};

// Keep helper exported for custom overlay composition in tests/callers.
export { equalsStaticRule };
