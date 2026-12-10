import {
  ACTIONS,
  BUFFER_COLOR_PATTERN,
  COMPLETE_RUN_STATUS_PATTERN,
  GATE_STATUS_PATTERN,
  ID_PATTERN,
  ISO_UTC_PATTERN,
  ISSUE_KEY_PATTERN,
  SHA256_OR_EMPTY_PATTERN,
  SPAN_KIND_PATTERN,
  STAGE_PATTERN,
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
};

// Keep helper exported for custom overlay composition in tests/callers.
export { equalsStaticRule };
