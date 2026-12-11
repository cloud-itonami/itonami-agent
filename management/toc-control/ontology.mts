import {
  defineAction,
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
  extractAllowedValuesFromActionParameterType,
  MODIFY_OBJECT_PARAMETER,
  type ActionLevelValidationDefinition,
  type ActionParameter,
  type ActionType,
} from "@osdk/maker";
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
  MAX_SPLIT_CHILDREN,
  MIN_EDGE_WEIGHT,
  MIN_SPLIT_CHILDREN,
  OSDK_TS_ENTRYPOINT_PATTERN,
  OWNED_ORG_PATTERN,
  PR_AUTONOMY_DISPOSITION_PATTERN,
  PR_CI_STATUS_PATTERN,
  PR_POLICY_RULE_PATTERN,
  PR_POLICY_VERSION_PATTERN,
  PR_REVIEW_STATE_PATTERN,
  REPO_ID_PATTERN,
  RUN_STATUS_PATTERN,
  SHA256_OR_EMPTY_PATTERN,
  SPAN_KIND_PATTERN,
  STAGE_PATTERN,
  WORKER_ROLE_PATTERN,
  WORKTREE_ACTION_PATTERN,
  WORKTREE_GC_ELIGIBILITY_PATTERN,
  WORKTREE_STATE_PATTERN,
} from "./toc-control-contract.mts";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

// ---------------------------------------------------------------------------
// 9 Object Types
// ---------------------------------------------------------------------------

const workItem = defineObject({
  apiName: "WorkItem",
  displayName: "Work Item",
  pluralDisplayName: "Work Items",
  primaryKeyPropertyApiName: "workItemId",
  titlePropertyApiName: "title",
  properties: {
    workItemId: string,
    parentWorkItemId: string,
    drumId: string,
    issueKey: string,
    title: string,
    stage: string,
    scopeScore: double,
    maxTouchMs: integer,
    maxTokensPerRun: integer,
    doneMeans: string,
    estimatedTouchMs: integer,
    estimatedWaitMs: integer,
    actualTouchMs: integer,
    actualWaitMs: integer,
    reworkCount: integer,
    bufferColor: string,
    gateStatus: string,
    splitChildCount: integer,
    updatedAt: string,
  },
});

const stageTransition = defineObject({
  apiName: "StageTransition",
  displayName: "Stage Transition",
  pluralDisplayName: "Stage Transitions",
  primaryKeyPropertyApiName: "transitionId",
  titlePropertyApiName: "transitionId",
  properties: {
    transitionId: string,
    workItemId: string,
    runId: string,
    fromStage: string,
    toStage: string,
    spanKind: string,
    durationMs: integer,
    reason: string,
    recordedAt: string,
  },
});

const stageEstimateBaseline = defineObject({
  apiName: "StageEstimateBaseline",
  displayName: "Stage Estimate Baseline",
  pluralDisplayName: "Stage Estimate Baselines",
  primaryKeyPropertyApiName: "baselineId",
  titlePropertyApiName: "stage",
  properties: {
    baselineId: string,
    stage: string,
    workerProfileId: string,
    p50TouchMs: integer,
    p90TouchMs: integer,
    p50WaitMs: integer,
    reworkRate: double,
    sampleCount: integer,
    updatedAt: string,
  },
});

const workerProfile = defineObject({
  apiName: "WorkerProfile",
  displayName: "Worker Profile",
  pluralDisplayName: "Worker Profiles",
  primaryKeyPropertyApiName: "workerProfileId",
  titlePropertyApiName: "name",
  properties: {
    workerProfileId: string,
    name: string,
    role: string,
    maxScopeScore: double,
    maxTouchMs: integer,
    maxTokensPerRun: integer,
    maxConcurrentRuns: integer,
    activeRuns: integer,
    stopped: boolean,
    preferredRail: string,
  },
});

const computeNode = defineObject({
  apiName: "ComputeNode",
  displayName: "Compute Node",
  pluralDisplayName: "Compute Nodes",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  properties: {
    nodeId: string,
    did: string,
    baseUrl: string,
    activeRuns: integer,
    maxRuns: integer,
    pressureLevel: integer,
    queueWaitMs: integer,
    bundleCacheWarm: boolean,
    ropeReleaseOpen: boolean,
    stopped: boolean,
    updatedAt: string,
  },
});

const inferenceRail = defineObject({
  apiName: "InferenceRail",
  displayName: "Inference Rail",
  pluralDisplayName: "Inference Rails",
  primaryKeyPropertyApiName: "railId",
  titlePropertyApiName: "railName",
  properties: {
    railId: string,
    nodeId: string,
    railName: string,
    baseUrl: string,
    priority: integer,
    queueWaitMs: integer,
    touchMs: integer,
    errorReworkProb: double,
    retryBackoffMs: integer,
    reworkMs: integer,
    breakerOpen: boolean,
    ropeReleaseOpen: boolean,
    stopped: boolean,
    updatedAt: string,
  },
});

const tocConstraintDrum = defineObject({
  apiName: "TocConstraintDrum",
  displayName: "TOC Constraint Drum",
  pluralDisplayName: "TOC Constraint Drums",
  primaryKeyPropertyApiName: "drumId",
  titlePropertyApiName: "drumName",
  properties: {
    drumId: string,
    drumName: string,
    constraintStage: string,
    wipLimit: integer,
    activeWip: integer,
    ropeReleaseOpen: boolean,
    bufferGreenPct: integer,
    bufferYellowPct: integer,
    bufferColor: string,
    approvalBufferZone: string,
    updatedAt: string,
  },
});

const executionRun = defineObject({
  apiName: "ExecutionRun",
  displayName: "Execution Run",
  pluralDisplayName: "Execution Runs",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  properties: {
    runId: string,
    workItemId: string,
    workerProfileId: string,
    nodeId: string,
    railId: string,
    stage: string,
    status: string,
    exitReason: string,
    hasReceipt: boolean,
    receiptSha256: string,
    turnsUsed: integer,
    maxTurns: integer,
    runBudgetSeconds: integer,
    touchMs: integer,
    waitMs: integer,
    tokensUsed: integer,
    startedAt: string,
    completedAt: string,
  },
});

const routingDecision = defineObject({
  apiName: "RoutingDecision",
  displayName: "Routing Decision",
  pluralDisplayName: "Routing Decisions",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  properties: {
    decisionId: string,
    workItemId: string,
    selectedNodeId: string,
    selectedRailId: string,
    expectedDelayMs: double,
    queueWaitMs: double,
    touchMs: double,
    reworkPenaltyMs: double,
    cacheColdPenaltyMs: double,
    prunedCandidates: integer,
    fallbackUsed: boolean,
    decidedAt: string,
  },
});

// ---------------------------------------------------------------------------
// 6 Delivery / Zero-.sh Deploy / Worktree / PR Autonomy / Org-OSDK Object Types
// (aligned with @itonami/series-app/work-control, cloud-itonami/itonami-lib@31cad188766b)
// ---------------------------------------------------------------------------

const deliveryStageRun = defineObject({
  apiName: "DeliveryStageRun",
  displayName: "Delivery Stage Run",
  pluralDisplayName: "Delivery Stage Runs",
  primaryKeyPropertyApiName: "deliveryStageRunId",
  titlePropertyApiName: "deliveryStageRunId",
  properties: {
    deliveryStageRunId: string,
    workItemId: string,
    repoId: string,
    org: string,
    branchName: string,
    stage: string,
    previousStage: string,
    status: string,
    executorKind: string,
    entrypointPath: string,
    worktreeId: string,
    deployTargetId: string,
    prPolicyRunId: string,
    startedAt: string,
    finishedAt: string,
    waitMs: double,
    touchMs: double,
    receiptSha256: string,
    actorId: string,
    actorKind: string,
    updatedAt: string,
  },
});

const deployPipelineTarget = defineObject({
  apiName: "DeployPipelineTarget",
  displayName: "Deploy Pipeline Target",
  pluralDisplayName: "Deploy Pipeline Targets",
  primaryKeyPropertyApiName: "targetId",
  titlePropertyApiName: "displayName",
  properties: {
    targetId: string,
    displayName: string,
    repoId: string,
    targetOrg: string,
    targetKind: string,
    executorKind: string,
    entrypointPath: string,
    requiredPrechecksJson: string,
    rollbackRef: string,
    liveReadbackEndpoint: string,
    authorityTier: string,
    enabled: boolean,
    updatedAt: string,
  },
});

const deployExecutionReceipt = defineObject({
  apiName: "DeployExecutionReceipt",
  displayName: "Deploy Execution Receipt",
  pluralDisplayName: "Deploy Execution Receipts",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  properties: {
    receiptId: string,
    targetId: string,
    deploymentId: string,
    workItemId: string,
    stage: string,
    previousStage: string,
    executorKind: string,
    entrypointPath: string,
    precheckPassed: boolean,
    status: string,
    touchMs: double,
    waitMs: double,
    artifactSha256: string,
    liveReadbackStatus: string,
    rollbackRef: string,
    startedAt: string,
    finishedAt: string,
    actorId: string,
    actorKind: string,
  },
});

const worktreeControlRecord = defineObject({
  apiName: "WorktreeControlRecord",
  displayName: "Worktree Control Record",
  pluralDisplayName: "Worktree Control Records",
  primaryKeyPropertyApiName: "worktreeId",
  titlePropertyApiName: "branchName",
  properties: {
    worktreeId: string,
    hostId: string,
    repoId: string,
    org: string,
    worktreePath: string,
    branchName: string,
    state: string,
    gcEligibility: string,
    diskKiB: integer,
    linkedPrId: string,
    linkedPrState: string,
    worktreeCap: integer,
    lastAction: string,
    hasUncommittedChanges: boolean,
    hasActiveSession: boolean,
    updatedAt: string,
  },
});

const prGovernancePolicyRun = defineObject({
  apiName: "PrGovernancePolicyRun",
  displayName: "PR Governance Policy Run",
  pluralDisplayName: "PR Governance Policy Runs",
  primaryKeyPropertyApiName: "policyRunId",
  titlePropertyApiName: "prId",
  properties: {
    policyRunId: string,
    prId: string,
    repoId: string,
    org: string,
    prNumber: integer,
    policyVersion: string,
    matchedRule: string,
    disposition: string,
    requiresHumanDecision: boolean,
    scopeExcluded: boolean,
    mutationRequested: boolean,
    isDraft: boolean,
    ciStatus: string,
    mergeable: boolean,
    hasMergeConflicts: boolean,
    reviewState: string,
    hasSafetyViolation: boolean,
    isEditorialSensitive: boolean,
    waitingOnUpstream: boolean,
    rationale: string,
    evaluatedAt: string,
  },
});

const orgOsdkAdoptionRecord = defineObject({
  apiName: "OrgOsdkAdoptionRecord",
  displayName: "Org OSDK Adoption Record",
  pluralDisplayName: "Org OSDK Adoption Records",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: {
    repoId: string,
    org: string,
    hasOntologyMts: boolean,
    hasOsdkClient: boolean,
    shellScriptCount: integer,
    osdkDeployReady: boolean,
    openPrCount: integer,
    localWorktreeCount: integer,
    updatedAt: string,
  },
});

// ---------------------------------------------------------------------------
// 10 Directed Links
// ---------------------------------------------------------------------------

defineLink({
  apiName: "work-item-children",
  one: { object: workItem, metadata: { apiName: "children", displayName: "Child Work Items" } },
  toMany: { object: workItem, metadata: { apiName: "parentWorkItem", displayName: "Parent Work Item" } },
  manyForeignKeyProperty: "parentWorkItemId",
});

defineLink({
  apiName: "work-item-transitions",
  one: { object: workItem, metadata: { apiName: "transitions", displayName: "Stage Transitions" } },
  toMany: { object: stageTransition, metadata: { apiName: "workItem", displayName: "Work Item" } },
  manyForeignKeyProperty: "workItemId",
});

defineLink({
  apiName: "work-item-runs",
  one: { object: workItem, metadata: { apiName: "runs", displayName: "Execution Runs" } },
  toMany: { object: executionRun, metadata: { apiName: "workItem", displayName: "Work Item" } },
  manyForeignKeyProperty: "workItemId",
});

defineLink({
  apiName: "work-item-routing-decisions",
  one: { object: workItem, metadata: { apiName: "routingDecisions", displayName: "Routing Decisions" } },
  toMany: { object: routingDecision, metadata: { apiName: "workItem", displayName: "Work Item" } },
  manyForeignKeyProperty: "workItemId",
});

defineLink({
  apiName: "worker-runs",
  one: { object: workerProfile, metadata: { apiName: "runs", displayName: "Execution Runs" } },
  toMany: { object: executionRun, metadata: { apiName: "workerProfile", displayName: "Worker Profile" } },
  manyForeignKeyProperty: "workerProfileId",
});

defineLink({
  apiName: "node-rails",
  one: { object: computeNode, metadata: { apiName: "rails", displayName: "Inference Rails" } },
  toMany: { object: inferenceRail, metadata: { apiName: "node", displayName: "Compute Node" } },
  manyForeignKeyProperty: "nodeId",
});

defineLink({
  apiName: "node-runs",
  one: { object: computeNode, metadata: { apiName: "runs", displayName: "Execution Runs" } },
  toMany: { object: executionRun, metadata: { apiName: "node", displayName: "Compute Node" } },
  manyForeignKeyProperty: "nodeId",
});

defineLink({
  apiName: "rail-runs",
  one: { object: inferenceRail, metadata: { apiName: "runs", displayName: "Execution Runs" } },
  toMany: { object: executionRun, metadata: { apiName: "rail", displayName: "Inference Rail" } },
  manyForeignKeyProperty: "railId",
});

defineLink({
  apiName: "run-transitions",
  one: { object: executionRun, metadata: { apiName: "transitions", displayName: "Stage Transitions" } },
  toMany: { object: stageTransition, metadata: { apiName: "executionRun", displayName: "Execution Run" } },
  manyForeignKeyProperty: "runId",
});

defineLink({
  apiName: "drum-work-items",
  one: { object: tocConstraintDrum, metadata: { apiName: "workItems", displayName: "Work Items" } },
  toMany: { object: workItem, metadata: { apiName: "drum", displayName: "TOC Constraint Drum" } },
  manyForeignKeyProperty: "drumId",
});

// 4 Delivery / Deploy / Worktree Directed Links (14 total)
defineLink({
  apiName: "deploy-target-receipts",
  one: { object: deployPipelineTarget, metadata: { apiName: "receipts", displayName: "Deploy Execution Receipts" } },
  toMany: { object: deployExecutionReceipt, metadata: { apiName: "deployTarget", displayName: "Deploy Pipeline Target" } },
  manyForeignKeyProperty: "targetId",
});

defineLink({
  apiName: "work-item-delivery-stage-runs",
  one: { object: workItem, metadata: { apiName: "deliveryStageRuns", displayName: "Delivery Stage Runs" } },
  toMany: { object: deliveryStageRun, metadata: { apiName: "workItem", displayName: "Work Item" } },
  manyForeignKeyProperty: "workItemId",
});

defineLink({
  apiName: "work-item-deploy-receipts",
  one: { object: workItem, metadata: { apiName: "deployReceipts", displayName: "Deploy Execution Receipts" } },
  toMany: { object: deployExecutionReceipt, metadata: { apiName: "workItem", displayName: "Work Item" } },
  manyForeignKeyProperty: "workItemId",
});

defineLink({
  apiName: "repo-worktree-controls",
  one: { object: orgOsdkAdoptionRecord, metadata: { apiName: "worktrees", displayName: "Worktree Control Records" } },
  toMany: { object: worktreeControlRecord, metadata: { apiName: "repoAdoption", displayName: "Org OSDK Adoption Record" } },
  manyForeignKeyProperty: "repoId",
});

// ---------------------------------------------------------------------------
// Action Validation & Parameter Helpers
// ---------------------------------------------------------------------------

type ValidationRule = NonNullable<ActionType["validation"]>[number];
type Condition = ValidationRule["condition"];
type ComparisonCondition = Extract<Condition, { type: "comparison" }>["comparison"];
type ConditionValue = ComparisonCondition["left"];

function paramRef(parameterId: string): ConditionValue {
  return { type: "parameterId", parameterId };
}

function objPropRef(parameterId: string, propertyTypeId: string): ConditionValue {
  return { type: "objectParameterPropertyValue", objectParameterPropertyValue: { parameterId, propertyTypeId } };
}

function staticInt(value: number): ConditionValue {
  return { type: "staticValue", staticValue: { type: "integer", integer: value } };
}

function staticDouble(value: number): ConditionValue {
  return { type: "staticValue", staticValue: { type: "double", double: value } };
}

function staticString(value: string): ConditionValue {
  return { type: "staticValue", staticValue: { type: "string", string: value } };
}

function staticBool(value: boolean): ConditionValue {
  return { type: "staticValue", staticValue: { type: "boolean", boolean: value } };
}

function cmp(
  operator: "EQUALS" | "NOT_EQUALS" | "GREATER_THAN" | "LESS_THAN",
  left: ConditionValue,
  right: ConditionValue,
): Condition {
  return { type: "comparison", comparison: { operator, left, right } };
}

function gte(left: ConditionValue, right: ConditionValue): Condition {
  return { type: "or", or: { conditions: [cmp("GREATER_THAN", left, right), cmp("EQUALS", left, right)] } };
}

function lte(left: ConditionValue, right: ConditionValue): Condition {
  return { type: "or", or: { conditions: [cmp("LESS_THAN", left, right), cmp("EQUALS", left, right)] } };
}

function rule(condition: Condition, failureMessage: string): ValidationRule {
  return { condition, displayMetadata: { failureMessage, typeClasses: [] } };
}

function andAll(...conditions: Condition[]): Condition {
  return { type: "and", and: { conditions } };
}

function orAny(...conditions: Condition[]): Condition {
  return { type: "or", or: { conditions } };
}

function notCond(condition: Condition): Condition {
  return { type: "not", not: { condition } };
}

function isOwnedOrgParam(parameterId: string): Condition {
  return orAny(
    cmp("EQUALS", paramRef(parameterId), staticString("cloud-itonami")),
    cmp("EQUALS", paramRef(parameterId), staticString("network-awai")),
    cmp("EQUALS", paramRef(parameterId), staticString("kotoba-lang")),
    cmp("EQUALS", paramRef(parameterId), staticString("com-junkawasaki")),
  );
}

type LevelValidationItem = Extract<ActionLevelValidationDefinition, readonly unknown[]>[number];
void (null as unknown as LevelValidationItem);

function requiredText(minLength: number, maxLength: number, regex?: string) {
  return {
    required: true,
    allowedValues: { type: "text", minLength, maxLength, ...(regex ? { regex } : {}) },
  } as const;
}

function pString(id: string, displayName: string, required = true): ActionParameter {
  return {
    id,
    displayName,
    type: "string",
    validation: { required, allowedValues: extractAllowedValuesFromActionParameterType("string") },
  };
}

function pInt(id: string, displayName: string, required = true): ActionParameter {
  return {
    id,
    displayName,
    type: "integer",
    validation: { required, allowedValues: extractAllowedValuesFromActionParameterType("integer") },
  };
}

function pDouble(id: string, displayName: string, required = true): ActionParameter {
  return {
    id,
    displayName,
    type: "double",
    validation: { required, allowedValues: extractAllowedValuesFromActionParameterType("double") },
  };
}

function pBool(id: string, displayName: string, required = true): ActionParameter {
  return {
    id,
    displayName,
    type: "boolean",
    validation: { required, allowedValues: extractAllowedValuesFromActionParameterType("boolean") },
  };
}

function pObject(id: string, displayName: string, objectTypeId: string, required = true): ActionParameter {
  const type = { type: "objectReference" as const, objectReference: { objectTypeId } };
  return {
    id,
    displayName,
    type,
    validation: { required, allowedValues: extractAllowedValuesFromActionParameterType(type) },
  };
}

function pv(parameterId: string) {
  return { type: "parameterId" as const, parameterId };
}

// Reference unused object/pattern exports so TypeScript confirms full ontology coverage.
void stageEstimateBaseline;
void WORKER_ROLE_PATTERN;
void RUN_STATUS_PATTERN;

// ---------------------------------------------------------------------------
// 7 Actions
// ---------------------------------------------------------------------------

// 1. estimate-and-gate-work-item
defineCreateObjectAction({
  objectType: workItem,
  apiName: ACTIONS.estimateAndGateWorkItem,
  displayName: "Estimate and Gate Work Item",
  description: "Register a work item with explicit scope ceiling, finite touch/token budgets, and doneMeans.",
  parameterConfiguration: {
    workItemId: requiredText(2, 64, ID_PATTERN),
    parentWorkItemId: { required: false },
    drumId: requiredText(2, 64, ID_PATTERN),
    issueKey: requiredText(3, 25, ISSUE_KEY_PATTERN),
    title: requiredText(1, 240),
    stage: requiredText(2, 16, STAGE_PATTERN),
    scopeScore: { required: true },
    maxTouchMs: { required: true },
    maxTokensPerRun: { required: true },
    doneMeans: requiredText(3, 512),
    estimatedTouchMs: { required: true },
    estimatedWaitMs: { required: true },
    actualTouchMs: { required: true },
    actualWaitMs: { required: true },
    reworkCount: { required: true },
    bufferColor: requiredText(3, 8, BUFFER_COLOR_PATTERN),
    gateStatus: requiredText(4, 20, GATE_STATUS_PATTERN),
    splitChildCount: { required: true },
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(gte(paramRef("scopeScore"), staticDouble(0)), "scopeScore must be non-negative."),
    rule(cmp("GREATER_THAN", paramRef("maxTouchMs"), staticInt(0)), "maxTouchMs must be positive."),
    rule(cmp("GREATER_THAN", paramRef("maxTokensPerRun"), staticInt(0)), "maxTokensPerRun must be positive."),
    rule(gte(paramRef("estimatedTouchMs"), staticInt(0)), "estimatedTouchMs must be non-negative."),
    rule(gte(paramRef("estimatedWaitMs"), staticInt(0)), "estimatedWaitMs must be non-negative."),
    rule(gte(paramRef("actualTouchMs"), staticInt(0)), "actualTouchMs must be non-negative."),
    rule(gte(paramRef("actualWaitMs"), staticInt(0)), "actualWaitMs must be non-negative."),
    rule(gte(paramRef("reworkCount"), staticInt(0)), "reworkCount must be non-negative."),
    rule(gte(paramRef("splitChildCount"), staticInt(0)), "splitChildCount must be non-negative."),
  ],
});

// 2. decompose-work-item (atomically marks parent split-required [2..10] and creates a bounded child WorkItem)
defineAction({
  apiName: ACTIONS.decomposeWorkItem,
  displayName: "Decompose Work Item",
  description: "Enforce 2..10 bounded child split on an oversized parent WorkItem and create a child WorkItem.",
  status: "active",
  parameters: [
    pObject("parentWorkItem", "Parent Work Item", workItem.apiName),
    pString("parentWorkItemId", "Parent Work Item ID"),
    pInt("splitChildCount", "Split Child Count"),
    pString("childWorkItemId", "Child Work Item ID"),
    pString("drumId", "Drum ID"),
    pString("issueKey", "Issue Key"),
    pString("title", "Child Title"),
    pString("stage", "Child Stage"),
    pDouble("scopeScore", "Child Scope Score"),
    pInt("maxTouchMs", "Child Max Touch Ms"),
    pInt("maxTokensPerRun", "Child Max Tokens Per Run"),
    pString("doneMeans", "Child Done Means"),
    pInt("estimatedTouchMs", "Child Estimated Touch Ms"),
    pInt("estimatedWaitMs", "Child Estimated Wait Ms"),
    pString("bufferColor", "Child Buffer Color"),
    pString("updatedAt", "Updated At"),
  ],
  parameterOrdering: [
    "parentWorkItem",
    "parentWorkItemId",
    "splitChildCount",
    "childWorkItemId",
    "drumId",
    "issueKey",
    "title",
    "stage",
    "scopeScore",
    "maxTouchMs",
    "maxTokensPerRun",
    "doneMeans",
    "estimatedTouchMs",
    "estimatedWaitMs",
    "bufferColor",
    "updatedAt",
  ],
  entities: {
    affectedInterfaceTypes: [],
    affectedObjectTypes: [workItem.apiName],
    affectedLinkTypes: ["work-item-children"],
    typeGroups: [],
  },
  rules: [
    {
      type: "modifyObjectRule",
      modifyObjectRule: {
        objectToModify: "parentWorkItem",
        propertyValues: {
          gateStatus: { type: "staticValue", staticValue: { type: "string", string: "split-required" } },
          splitChildCount: pv("splitChildCount"),
          updatedAt: pv("updatedAt"),
        },
        structFieldValues: {},
      },
    },
    {
      type: "addObjectRule",
      addObjectRule: {
        objectTypeId: workItem.apiName,
        propertyValues: {
          workItemId: pv("childWorkItemId"),
          parentWorkItemId: pv("parentWorkItemId"),
          drumId: pv("drumId"),
          issueKey: pv("issueKey"),
          title: pv("title"),
          stage: pv("stage"),
          scopeScore: pv("scopeScore"),
          maxTouchMs: pv("maxTouchMs"),
          maxTokensPerRun: pv("maxTokensPerRun"),
          doneMeans: pv("doneMeans"),
          estimatedTouchMs: pv("estimatedTouchMs"),
          estimatedWaitMs: pv("estimatedWaitMs"),
          actualTouchMs: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          actualWaitMs: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          reworkCount: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          bufferColor: pv("bufferColor"),
          gateStatus: { type: "staticValue", staticValue: { type: "string", string: "admitted" } },
          splitChildCount: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          updatedAt: pv("updatedAt"),
        },
        structFieldValues: {},
      },
    },
  ],
  validation: [
    rule(
      cmp("NOT_EQUALS", objPropRef("parentWorkItem", "stage"), staticString("done")),
      "Cannot decompose a completed WorkItem.",
    ),
    rule(
      cmp("EQUALS", objPropRef("parentWorkItem", "workItemId"), paramRef("parentWorkItemId")),
      "parentWorkItemId must match parentWorkItem.",
    ),
    rule(
      cmp("NOT_EQUALS", paramRef("childWorkItemId"), paramRef("parentWorkItemId")),
      "Child WorkItem ID must differ from parent WorkItem ID.",
    ),
    rule(
      gte(paramRef("splitChildCount"), staticInt(MIN_SPLIT_CHILDREN)),
      "Decomposition requires at least 2 child work items.",
    ),
    rule(
      lte(paramRef("splitChildCount"), staticInt(MAX_SPLIT_CHILDREN)),
      "Decomposition allows at most 10 child work items.",
    ),
    rule(gte(paramRef("scopeScore"), staticDouble(0)), "Child scopeScore must be non-negative."),
    rule(cmp("GREATER_THAN", paramRef("maxTouchMs"), staticInt(0)), "Child maxTouchMs must be positive."),
    rule(cmp("GREATER_THAN", paramRef("maxTokensPerRun"), staticInt(0)), "Child maxTokensPerRun must be positive."),
    rule(
      lte(paramRef("estimatedTouchMs"), paramRef("maxTouchMs")),
      "Child estimatedTouchMs must stay within child maxTouchMs.",
    ),
  ],
});

// 3. admit-and-route-work-run (DBR + Dijkstra admission creating ExecutionRun + RoutingDecision atomically)
defineAction({
  apiName: ACTIONS.admitAndRouteWorkRun,
  displayName: "Admit and Route Work Run",
  description: "Admit a WorkItem through TOC DBR gates and persist both ExecutionRun and Dijkstra RoutingDecision.",
  status: "active",
  parameters: [
    pObject("workItem", "Work Item", workItem.apiName),
    pObject("workerProfile", "Worker Profile", workerProfile.apiName),
    pObject("node", "Compute Node", computeNode.apiName),
    pObject("rail", "Inference Rail", inferenceRail.apiName),
    pObject("drum", "TOC Constraint Drum", tocConstraintDrum.apiName),
    pString("runId", "Run ID"),
    pString("decisionId", "Routing Decision ID"),
    pString("workItemId", "Work Item ID"),
    pString("workerProfileId", "Worker Profile ID"),
    pString("nodeId", "Node ID"),
    pString("railId", "Rail ID"),
    pString("stage", "Execution Stage"),
    pInt("maxTurns", "Max Turns"),
    pInt("runBudgetSeconds", "Run Budget Seconds"),
    pDouble("expectedDelayMs", "Expected Delay Ms"),
    pDouble("queueWaitMs", "Queue Wait Ms"),
    pDouble("touchMs", "Touch Ms"),
    pDouble("reworkPenaltyMs", "Rework Penalty Ms"),
    pDouble("cacheColdPenaltyMs", "Cache Cold Penalty Ms"),
    pInt("prunedCandidates", "Pruned Candidates"),
    pBool("fallbackUsed", "Fallback Used"),
    pString("startedAt", "Started At"),
  ],
  parameterOrdering: [
    "workItem",
    "workerProfile",
    "node",
    "rail",
    "drum",
    "runId",
    "decisionId",
    "workItemId",
    "workerProfileId",
    "nodeId",
    "railId",
    "stage",
    "maxTurns",
    "runBudgetSeconds",
    "expectedDelayMs",
    "queueWaitMs",
    "touchMs",
    "reworkPenaltyMs",
    "cacheColdPenaltyMs",
    "prunedCandidates",
    "fallbackUsed",
    "startedAt",
  ],
  entities: {
    affectedInterfaceTypes: [],
    affectedObjectTypes: [executionRun.apiName, routingDecision.apiName],
    affectedLinkTypes: ["work-item-runs", "work-item-routing-decisions", "worker-runs", "node-runs", "rail-runs"],
    typeGroups: [],
  },
  rules: [
    {
      type: "addObjectRule",
      addObjectRule: {
        objectTypeId: executionRun.apiName,
        propertyValues: {
          runId: pv("runId"),
          workItemId: pv("workItemId"),
          workerProfileId: pv("workerProfileId"),
          nodeId: pv("nodeId"),
          railId: pv("railId"),
          stage: pv("stage"),
          status: { type: "staticValue", staticValue: { type: "string", string: "running" } },
          exitReason: { type: "staticValue", staticValue: { type: "string", string: "" } },
          hasReceipt: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
          receiptSha256: { type: "staticValue", staticValue: { type: "string", string: "" } },
          turnsUsed: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          maxTurns: pv("maxTurns"),
          runBudgetSeconds: pv("runBudgetSeconds"),
          touchMs: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          waitMs: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          tokensUsed: { type: "staticValue", staticValue: { type: "integer", integer: 0 } },
          startedAt: pv("startedAt"),
          completedAt: { type: "staticValue", staticValue: { type: "string", string: "" } },
        },
        structFieldValues: {},
      },
    },
    {
      type: "addObjectRule",
      addObjectRule: {
        objectTypeId: routingDecision.apiName,
        propertyValues: {
          decisionId: pv("decisionId"),
          workItemId: pv("workItemId"),
          selectedNodeId: pv("nodeId"),
          selectedRailId: pv("railId"),
          expectedDelayMs: pv("expectedDelayMs"),
          queueWaitMs: pv("queueWaitMs"),
          touchMs: pv("touchMs"),
          reworkPenaltyMs: pv("reworkPenaltyMs"),
          cacheColdPenaltyMs: pv("cacheColdPenaltyMs"),
          prunedCandidates: pv("prunedCandidates"),
          fallbackUsed: pv("fallbackUsed"),
          decidedAt: pv("startedAt"),
        },
        structFieldValues: {},
      },
    },
  ],
  validation: [
    rule(cmp("EQUALS", objPropRef("workItem", "workItemId"), paramRef("workItemId")), "workItemId mismatch."),
    rule(cmp("EQUALS", objPropRef("workerProfile", "workerProfileId"), paramRef("workerProfileId")), "workerProfileId mismatch."),
    rule(cmp("EQUALS", objPropRef("node", "nodeId"), paramRef("nodeId")), "nodeId mismatch."),
    rule(cmp("EQUALS", objPropRef("rail", "railId"), paramRef("railId")), "railId mismatch."),
    rule(cmp("EQUALS", objPropRef("workItem", "drumId"), objPropRef("drum", "drumId")), "WorkItem must belong to the referenced TOC drum."),
    rule(cmp("EQUALS", objPropRef("workItem", "gateStatus"), staticString("admitted")), "WorkItem gateStatus must be admitted."),
    rule(lte(objPropRef("workItem", "scopeScore"), objPropRef("workerProfile", "maxScopeScore")), "WorkItem scopeScore exceeds WorkerProfile ceiling."),
    rule(cmp("EQUALS", objPropRef("drum", "ropeReleaseOpen"), staticBool(true)), "TOC drum rope release is closed."),
    rule(cmp("LESS_THAN", objPropRef("drum", "activeWip"), objPropRef("drum", "wipLimit")), "TOC drum WIP limit reached."),
    rule(cmp("NOT_EQUALS", objPropRef("drum", "approvalBufferZone"), staticString("red")), "Approval buffer zone is red; admission held."),
    rule(cmp("EQUALS", objPropRef("workerProfile", "stopped"), staticBool(false)), "WorkerProfile is stopped."),
    rule(cmp("LESS_THAN", objPropRef("workerProfile", "activeRuns"), objPropRef("workerProfile", "maxConcurrentRuns")), "WorkerProfile concurrency limit reached."),
    rule(cmp("EQUALS", objPropRef("node", "stopped"), staticBool(false)), "ComputeNode is stopped."),
    rule(cmp("EQUALS", objPropRef("node", "ropeReleaseOpen"), staticBool(true)), "ComputeNode rope release is closed."),
    rule(cmp("LESS_THAN", objPropRef("node", "pressureLevel"), staticInt(4)), "ComputeNode memory pressure is critical (>= 4)."),
    rule(cmp("EQUALS", objPropRef("rail", "stopped"), staticBool(false)), "InferenceRail is stopped."),
    rule(cmp("EQUALS", objPropRef("rail", "breakerOpen"), staticBool(false)), "InferenceRail circuit breaker is open."),
    rule(cmp("EQUALS", objPropRef("rail", "ropeReleaseOpen"), staticBool(true)), "InferenceRail rope release is closed."),
    rule(cmp("GREATER_THAN", paramRef("maxTurns"), staticInt(0)), "maxTurns must be finite and positive."),
    rule(cmp("GREATER_THAN", paramRef("runBudgetSeconds"), staticInt(0)), "runBudgetSeconds must be finite and positive."),
    rule(gte(paramRef("expectedDelayMs"), staticDouble(MIN_EDGE_WEIGHT)), "expectedDelayMs must be >= MIN_EDGE_WEIGHT (0.01)."),
    rule(gte(paramRef("prunedCandidates"), staticInt(0)), "prunedCandidates must be non-negative."),
  ],
});

// 4. record-stage-transition (guarded transition creating StageTransition + advancing WorkItem)
defineAction({
  apiName: ACTIONS.recordStageTransition,
  displayName: "Record Stage Transition",
  description: "Record a touch or wait StageTransition and advance WorkItem stage with an atomic transition guard.",
  status: "active",
  parameters: [
    pObject("workItem", "Work Item", workItem.apiName),
    pObject("executionRun", "Execution Run", executionRun.apiName),
    pString("transitionId", "Transition ID"),
    pString("workItemId", "Work Item ID"),
    pString("runId", "Run ID"),
    pString("fromStage", "From Stage"),
    pString("toStage", "To Stage"),
    pString("spanKind", "Span Kind"),
    pInt("durationMs", "Duration Ms"),
    pInt("actualTouchMs", "Updated Actual Touch Ms"),
    pInt("actualWaitMs", "Updated Actual Wait Ms"),
    pString("reason", "Transition Reason"),
    pString("recordedAt", "Recorded At"),
  ],
  parameterOrdering: [
    "workItem",
    "executionRun",
    "transitionId",
    "workItemId",
    "runId",
    "fromStage",
    "toStage",
    "spanKind",
    "durationMs",
    "actualTouchMs",
    "actualWaitMs",
    "reason",
    "recordedAt",
  ],
  entities: {
    affectedInterfaceTypes: [],
    affectedObjectTypes: [stageTransition.apiName, workItem.apiName],
    affectedLinkTypes: ["work-item-transitions", "run-transitions"],
    typeGroups: [],
  },
  rules: [
    {
      type: "addObjectRule",
      addObjectRule: {
        objectTypeId: stageTransition.apiName,
        propertyValues: {
          transitionId: pv("transitionId"),
          workItemId: pv("workItemId"),
          runId: pv("runId"),
          fromStage: pv("fromStage"),
          toStage: pv("toStage"),
          spanKind: pv("spanKind"),
          durationMs: pv("durationMs"),
          reason: pv("reason"),
          recordedAt: pv("recordedAt"),
        },
        structFieldValues: {},
      },
    },
    {
      type: "modifyObjectRule",
      modifyObjectRule: {
        objectToModify: "workItem",
        propertyValues: {
          stage: pv("toStage"),
          actualTouchMs: pv("actualTouchMs"),
          actualWaitMs: pv("actualWaitMs"),
          updatedAt: pv("recordedAt"),
        },
        structFieldValues: {},
      },
    },
  ],
  validation: [
    rule(cmp("EQUALS", objPropRef("workItem", "workItemId"), paramRef("workItemId")), "workItemId mismatch."),
    rule(cmp("EQUALS", objPropRef("executionRun", "runId"), paramRef("runId")), "runId mismatch."),
    rule(cmp("EQUALS", objPropRef("workItem", "stage"), paramRef("fromStage")), "Transition guard failed: WorkItem current stage != fromStage."),
    rule(gte(paramRef("durationMs"), staticInt(0)), "durationMs must be non-negative."),
    rule(gte(paramRef("actualTouchMs"), objPropRef("workItem", "actualTouchMs")), "actualTouchMs must be monotonically non-decreasing."),
    rule(gte(paramRef("actualWaitMs"), objPropRef("workItem", "actualWaitMs")), "actualWaitMs must be monotonically non-decreasing."),
  ],
});

// 5. complete-execution-run (guarded completion enforcing "no receipt, no progress")
defineModifyObjectAction({
  objectType: executionRun,
  apiName: ACTIONS.completeExecutionRun,
  displayName: "Complete Execution Run",
  description: "Finalize an ExecutionRun with receipt proof (no receipt, no progress) and touch/wait metrics.",
  excludedProperties: ["workItemId", "workerProfileId", "nodeId", "railId", "stage", "maxTurns", "runBudgetSeconds", "startedAt"],
  parameterConfiguration: {
    status: requiredText(4, 16, COMPLETE_RUN_STATUS_PATTERN),
    exitReason: requiredText(1, 120),
    hasReceipt: { required: true },
    receiptSha256: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 64, regex: SHA256_OR_EMPTY_PATTERN } },
    turnsUsed: { required: true },
    touchMs: { required: true },
    waitMs: { required: true },
    tokensUsed: { required: true },
    completedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(
      {
        type: "or",
        or: {
          conditions: [
            cmp("EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "status"), staticString("running")),
            cmp("EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "status"), staticString("admitted")),
          ],
        },
      },
      "Only an admitted or running ExecutionRun can be completed.",
    ),
    rule(
      {
        type: "or",
        or: {
          conditions: [
            cmp("NOT_EQUALS", paramRef("status"), staticString("completed")),
            cmp("EQUALS", paramRef("hasReceipt"), staticBool(true)),
          ],
        },
      },
      "No receipt, no progress: completed status requires hasReceipt=true.",
    ),
    rule(
      {
        type: "or",
        or: {
          conditions: [
            cmp("NOT_EQUALS", paramRef("hasReceipt"), staticBool(true)),
            cmp("NOT_EQUALS", paramRef("receiptSha256"), staticString("")),
          ],
        },
      },
      "receiptSha256 is required when hasReceipt=true.",
    ),
    rule(gte(paramRef("turnsUsed"), staticInt(0)), "turnsUsed must be non-negative."),
    rule(gte(paramRef("touchMs"), staticInt(0)), "touchMs must be non-negative."),
    rule(gte(paramRef("waitMs"), staticInt(0)), "waitMs must be non-negative."),
    rule(gte(paramRef("tokensUsed"), staticInt(0)), "tokensUsed must be non-negative."),
  ],
});

// 6. update-rail-and-node-telemetry (atomic rail + node Dijkstra telemetry update)
defineAction({
  apiName: ACTIONS.updateRailAndNodeTelemetry,
  displayName: "Update Rail and Node Telemetry",
  description: "Update Dijkstra routing telemetry and fail-closed health guards on an InferenceRail and its ComputeNode.",
  status: "active",
  parameters: [
    pObject("rail", "Inference Rail", inferenceRail.apiName),
    pObject("node", "Compute Node", computeNode.apiName),
    pInt("railQueueWaitMs", "Rail Queue Wait Ms"),
    pInt("railTouchMs", "Rail Touch Ms"),
    pDouble("errorReworkProb", "Error Rework Probability"),
    pInt("retryBackoffMs", "Retry Backoff Ms"),
    pInt("reworkMs", "Rework Ms"),
    pBool("breakerOpen", "Rail Circuit Breaker Open"),
    pBool("railRopeReleaseOpen", "Rail Rope Release Open"),
    pBool("railStopped", "Rail Stopped"),
    pInt("nodeActiveRuns", "Node Active Runs"),
    pInt("nodePressureLevel", "Node Memory Pressure Level"),
    pInt("nodeQueueWaitMs", "Node Queue Wait Ms"),
    pBool("bundleCacheWarm", "Node Bundle Cache Warm"),
    pBool("nodeRopeReleaseOpen", "Node Rope Release Open"),
    pBool("nodeStopped", "Node Stopped"),
    pString("updatedAt", "Updated At"),
  ],
  parameterOrdering: [
    "rail",
    "node",
    "railQueueWaitMs",
    "railTouchMs",
    "errorReworkProb",
    "retryBackoffMs",
    "reworkMs",
    "breakerOpen",
    "railRopeReleaseOpen",
    "railStopped",
    "nodeActiveRuns",
    "nodePressureLevel",
    "nodeQueueWaitMs",
    "bundleCacheWarm",
    "nodeRopeReleaseOpen",
    "nodeStopped",
    "updatedAt",
  ],
  entities: {
    affectedInterfaceTypes: [],
    affectedObjectTypes: [inferenceRail.apiName, computeNode.apiName],
    affectedLinkTypes: ["node-rails"],
    typeGroups: [],
  },
  rules: [
    {
      type: "modifyObjectRule",
      modifyObjectRule: {
        objectToModify: "rail",
        propertyValues: {
          queueWaitMs: pv("railQueueWaitMs"),
          touchMs: pv("railTouchMs"),
          errorReworkProb: pv("errorReworkProb"),
          retryBackoffMs: pv("retryBackoffMs"),
          reworkMs: pv("reworkMs"),
          breakerOpen: pv("breakerOpen"),
          ropeReleaseOpen: pv("railRopeReleaseOpen"),
          stopped: pv("railStopped"),
          updatedAt: pv("updatedAt"),
        },
        structFieldValues: {},
      },
    },
    {
      type: "modifyObjectRule",
      modifyObjectRule: {
        objectToModify: "node",
        propertyValues: {
          activeRuns: pv("nodeActiveRuns"),
          pressureLevel: pv("nodePressureLevel"),
          queueWaitMs: pv("nodeQueueWaitMs"),
          bundleCacheWarm: pv("bundleCacheWarm"),
          ropeReleaseOpen: pv("nodeRopeReleaseOpen"),
          stopped: pv("nodeStopped"),
          updatedAt: pv("updatedAt"),
        },
        structFieldValues: {},
      },
    },
  ],
  validation: [
    rule(cmp("EQUALS", objPropRef("rail", "nodeId"), objPropRef("node", "nodeId")), "InferenceRail must belong to the referenced ComputeNode."),
    rule(gte(paramRef("railQueueWaitMs"), staticInt(0)), "railQueueWaitMs must be non-negative."),
    rule(gte(paramRef("railTouchMs"), staticInt(0)), "railTouchMs must be non-negative."),
    rule(gte(paramRef("errorReworkProb"), staticDouble(0)), "errorReworkProb must be >= 0."),
    rule(lte(paramRef("errorReworkProb"), staticDouble(1)), "errorReworkProb must be <= 1."),
    rule(gte(paramRef("retryBackoffMs"), staticInt(0)), "retryBackoffMs must be non-negative."),
    rule(gte(paramRef("reworkMs"), staticInt(0)), "reworkMs must be non-negative."),
    rule(gte(paramRef("nodeActiveRuns"), staticInt(0)), "nodeActiveRuns must be non-negative."),
    rule(gte(paramRef("nodePressureLevel"), staticInt(1)), "nodePressureLevel must be in 1..4."),
    rule(lte(paramRef("nodePressureLevel"), staticInt(4)), "nodePressureLevel must be in 1..4."),
    rule(gte(paramRef("nodeQueueWaitMs"), staticInt(0)), "nodeQueueWaitMs must be non-negative."),
  ],
});

// 7. rebalance-toc-drum
defineModifyObjectAction({
  objectType: tocConstraintDrum,
  apiName: ACTIONS.rebalanceTocDrum,
  displayName: "Rebalance TOC Drum",
  description: "Adjust TOC Drum-Buffer-Rope WIP limits, rope release state, and buffer zone thresholds.",
  excludedProperties: ["drumName", "constraintStage"],
  parameterConfiguration: {
    wipLimit: { required: true },
    activeWip: { required: true },
    ropeReleaseOpen: { required: true },
    bufferGreenPct: { required: true },
    bufferYellowPct: { required: true },
    bufferColor: requiredText(3, 8, BUFFER_COLOR_PATTERN),
    approvalBufferZone: requiredText(3, 8, BUFFER_COLOR_PATTERN),
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(gte(paramRef("wipLimit"), staticInt(1)), "wipLimit must be >= 1."),
    rule(gte(paramRef("activeWip"), staticInt(0)), "activeWip must be non-negative."),
    rule(gte(paramRef("bufferGreenPct"), staticInt(1)), "bufferGreenPct must be >= 1."),
    rule(lte(paramRef("bufferYellowPct"), staticInt(100)), "bufferYellowPct must be <= 100."),
    rule(cmp("LESS_THAN", paramRef("bufferGreenPct"), paramRef("bufferYellowPct")), "bufferGreenPct must be < bufferYellowPct."),
  ],
});

// ---------------------------------------------------------------------------
// 8 Delivery / Zero-.sh Deploy / Worktree / PR Autonomy / Org-OSDK Actions
// ---------------------------------------------------------------------------

// 8. record-delivery-stage-run
defineCreateObjectAction({
  objectType: deliveryStageRun,
  apiName: ACTIONS.recordDeliveryStageRun,
  displayName: "Record Delivery Stage Run",
  description:
    "Record a DeliveryStageRun with zero-.sh executor enforcement, owned-org scope validation, and Touch/Wait accounting.",
  parameterConfiguration: {
    deliveryStageRunId: requiredText(2, 128, ID_PATTERN),
    workItemId: requiredText(2, 128, ID_PATTERN),
    repoId: requiredText(3, 128, REPO_ID_PATTERN),
    org: requiredText(3, 64, OWNED_ORG_PATTERN),
    branchName: requiredText(1, 200),
    stage: requiredText(2, 32, DELIVERY_STAGE_PATTERN),
    previousStage: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 32, regex: DELIVERY_PREV_STAGE_PATTERN } },
    status: requiredText(4, 24, DELIVERY_STATUS_PATTERN),
    executorKind: requiredText(10, 32, DEPLOY_EXECUTOR_KIND_PATTERN),
    entrypointPath: requiredText(3, 240, OSDK_TS_ENTRYPOINT_PATTERN),
    worktreeId: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 128 } },
    deployTargetId: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 128 } },
    prPolicyRunId: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 128 } },
    startedAt: requiredText(20, 32, ISO_UTC_PATTERN),
    finishedAt: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 32, regex: ISO_UTC_OR_EMPTY_PATTERN } },
    waitMs: { required: true },
    touchMs: { required: true },
    receiptSha256: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 64, regex: SHA256_OR_EMPTY_PATTERN } },
    actorId: requiredText(1, 128),
    actorKind: requiredText(5, 8, ACTOR_KIND_PATTERN),
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(isOwnedOrgParam("org"), "SCOPE_EXCLUSION_EXTERNAL_ORG: org must be an owned org."),
    rule(cmp("EQUALS", paramRef("executorKind"), staticString("osdk-typescript")), "SHELL_EXECUTOR_FORBIDDEN: executorKind must be osdk-typescript."),
    rule(gte(paramRef("waitMs"), staticDouble(0)), "waitMs must be non-negative."),
    rule(gte(paramRef("touchMs"), staticDouble(0)), "touchMs must be non-negative."),
  ],
});

// 9. register-deploy-target
defineCreateObjectAction({
  objectType: deployPipelineTarget,
  apiName: ACTIONS.registerDeployTarget,
  displayName: "Register Deploy Target",
  description:
    "Declare a zero-.sh OSDK deploy target (Cloudflare Workers/Pages, macOS Tauri .app, Android APK/F-Droid, Mac mini LAN node).",
  parameterConfiguration: {
    targetId: requiredText(2, 128, ID_PATTERN),
    displayName: requiredText(1, 200),
    repoId: requiredText(3, 128, REPO_ID_PATTERN),
    targetOrg: requiredText(3, 64, OWNED_ORG_PATTERN),
    targetKind: requiredText(6, 32, DEPLOY_TARGET_KIND_PATTERN),
    executorKind: requiredText(10, 32, DEPLOY_EXECUTOR_KIND_PATTERN),
    entrypointPath: requiredText(3, 240, OSDK_TS_ENTRYPOINT_PATTERN),
    requiredPrechecksJson: requiredText(2, 2048),
    rollbackRef: requiredText(1, 240),
    liveReadbackEndpoint: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 512 } },
    authorityTier: requiredText(6, 16, AUTHORITY_TIER_PATTERN),
    enabled: { required: true },
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(isOwnedOrgParam("targetOrg"), "SCOPE_EXCLUSION_EXTERNAL_ORG: targetOrg must be an owned org."),
    rule(cmp("EQUALS", paramRef("executorKind"), staticString("osdk-typescript")), "SHELL_EXECUTOR_FORBIDDEN: executorKind must be osdk-typescript."),
    rule(cmp("NOT_EQUALS", paramRef("rollbackRef"), staticString("")), "rollbackRef must be non-empty."),
  ],
});

// 10. execute-deploy-stage
defineAction({
  apiName: ACTIONS.executeDeployStage,
  displayName: "Execute Deploy Stage",
  description:
    "Execute and receipt an ordered zero-.sh deploy stage (precheck -> build -> verify -> deploy -> live-readback -> completed | rolled-back).",
  status: "active",
  parameters: [
    pObject("deployTarget", "Deploy Pipeline Target", deployPipelineTarget.apiName),
    pString("receiptId", "Receipt ID"),
    pString("targetId", "Target ID"),
    pString("deploymentId", "Deployment ID"),
    pString("workItemId", "Work Item ID"),
    pString("stage", "Deploy Stage"),
    pString("previousStage", "Previous Stage"),
    pString("executorKind", "Executor Kind"),
    pString("entrypointPath", "Entrypoint Path"),
    pBool("precheckPassed", "Precheck Passed"),
    pString("status", "Status"),
    pDouble("touchMs", "Touch Ms"),
    pDouble("waitMs", "Wait Ms"),
    pString("artifactSha256", "Artifact SHA-256"),
    pString("liveReadbackStatus", "Live Readback Status"),
    pString("rollbackRef", "Rollback Ref"),
    pString("startedAt", "Started At"),
    pString("finishedAt", "Finished At"),
    pString("actorId", "Actor ID"),
    pString("actorKind", "Actor Kind"),
  ],
  parameterOrdering: [
    "deployTarget",
    "receiptId",
    "targetId",
    "deploymentId",
    "workItemId",
    "stage",
    "previousStage",
    "executorKind",
    "entrypointPath",
    "precheckPassed",
    "status",
    "touchMs",
    "waitMs",
    "artifactSha256",
    "liveReadbackStatus",
    "rollbackRef",
    "startedAt",
    "finishedAt",
    "actorId",
    "actorKind",
  ],
  entities: {
    affectedInterfaceTypes: [],
    affectedObjectTypes: [deployExecutionReceipt.apiName],
    affectedLinkTypes: ["deploy-target-receipts", "work-item-deploy-receipts"],
    typeGroups: [],
  },
  rules: [
    {
      type: "addObjectRule",
      addObjectRule: {
        objectTypeId: deployExecutionReceipt.apiName,
        propertyValues: {
          receiptId: pv("receiptId"),
          targetId: pv("targetId"),
          deploymentId: pv("deploymentId"),
          workItemId: pv("workItemId"),
          stage: pv("stage"),
          previousStage: pv("previousStage"),
          executorKind: pv("executorKind"),
          entrypointPath: pv("entrypointPath"),
          precheckPassed: pv("precheckPassed"),
          status: pv("status"),
          touchMs: pv("touchMs"),
          waitMs: pv("waitMs"),
          artifactSha256: pv("artifactSha256"),
          liveReadbackStatus: pv("liveReadbackStatus"),
          rollbackRef: pv("rollbackRef"),
          startedAt: pv("startedAt"),
          finishedAt: pv("finishedAt"),
          actorId: pv("actorId"),
          actorKind: pv("actorKind"),
        },
        structFieldValues: {},
      },
    },
  ],
  validation: [
    rule(cmp("EQUALS", objPropRef("deployTarget", "targetId"), paramRef("targetId")), "deployTarget targetId mismatch."),
    rule(cmp("EQUALS", objPropRef("deployTarget", "enabled"), staticBool(true)), "DeployPipelineTarget is disabled."),
    rule(cmp("EQUALS", objPropRef("deployTarget", "executorKind"), staticString("osdk-typescript")), "SHELL_EXECUTOR_FORBIDDEN: deployTarget must use osdk-typescript."),
    rule(cmp("EQUALS", paramRef("executorKind"), staticString("osdk-typescript")), "SHELL_EXECUTOR_FORBIDDEN: executorKind must be osdk-typescript."),
    rule(
      orAny(
        cmp("EQUALS", paramRef("stage"), staticString("precheck")),
        cmp("EQUALS", paramRef("stage"), staticString("rolled-back")),
        cmp("EQUALS", paramRef("precheckPassed"), staticBool(true)),
      ),
      "DEPLOY_PRECHECK_FAILED: non-precheck deploy stages require precheckPassed=true.",
    ),
    rule(
      orAny(
        cmp("EQUALS", paramRef("stage"), staticString("precheck")),
        cmp("EQUALS", paramRef("stage"), staticString("rolled-back")),
        cmp("NOT_EQUALS", paramRef("artifactSha256"), staticString("")),
      ),
      "ARTIFACT_SHA256_REQUIRED: build/verify/deploy/live-readback/completed stages require artifactSha256.",
    ),
    rule(
      orAny(
        cmp("NOT_EQUALS", paramRef("stage"), staticString("completed")),
        andAll(
          cmp("EQUALS", paramRef("status"), staticString("passed")),
          cmp("EQUALS", paramRef("liveReadbackStatus"), staticString("healthy")),
        ),
      ),
      "DEPLOY_LIVE_READBACK_UNHEALTHY: completed stage requires status='passed' and liveReadbackStatus='healthy'.",
    ),
    rule(
      orAny(
        cmp("NOT_EQUALS", paramRef("stage"), staticString("rolled-back")),
        cmp("NOT_EQUALS", paramRef("rollbackRef"), staticString("")),
      ),
      "ROLLBACK_REF_REQUIRED: rolled-back stage requires non-empty rollbackRef.",
    ),
    rule(gte(paramRef("touchMs"), staticDouble(0)), "touchMs must be non-negative."),
    rule(gte(paramRef("waitMs"), staticDouble(0)), "waitMs must be non-negative."),
  ],
});

// 11. register-worktree-control
defineCreateObjectAction({
  objectType: worktreeControlRecord,
  apiName: ACTIONS.registerWorktreeControl,
  displayName: "Register Worktree Control",
  description: "Register a local WorktreeControlRecord under TOC worktree cap governance.",
  parameterConfiguration: {
    worktreeId: requiredText(2, 128, ID_PATTERN),
    hostId: requiredText(2, 64, ID_PATTERN),
    repoId: requiredText(3, 128, REPO_ID_PATTERN),
    org: requiredText(3, 64, OWNED_ORG_PATTERN),
    worktreePath: requiredText(1, 512),
    branchName: requiredText(1, 200),
    state: requiredText(4, 16, WORKTREE_STATE_PATTERN),
    gcEligibility: requiredText(9, 24, WORKTREE_GC_ELIGIBILITY_PATTERN),
    diskKiB: { required: true },
    linkedPrId: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 128 } },
    linkedPrState: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 16, regex: LINKED_PR_STATE_PATTERN } },
    worktreeCap: { required: true },
    lastAction: requiredText(4, 16, WORKTREE_ACTION_PATTERN),
    hasUncommittedChanges: { required: true },
    hasActiveSession: { required: true },
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(isOwnedOrgParam("org"), "SCOPE_EXCLUSION_EXTERNAL_ORG: org must be an owned org."),
    rule(gte(paramRef("diskKiB"), staticInt(0)), "diskKiB must be non-negative."),
    rule(gte(paramRef("worktreeCap"), staticInt(1)), "worktreeCap must be >= 1."),
    rule(
      orAny(
        andAll(
          cmp("NOT_EQUALS", paramRef("lastAction"), staticString("reclaim")),
          cmp("NOT_EQUALS", paramRef("lastAction"), staticString("prune")),
          cmp("NOT_EQUALS", paramRef("state"), staticString("reclaimed")),
          cmp("NOT_EQUALS", paramRef("gcEligibility"), staticString("reclaimed")),
        ),
        andAll(
          cmp("EQUALS", paramRef("hasUncommittedChanges"), staticBool(false)),
          cmp("EQUALS", paramRef("hasActiveSession"), staticBool(false)),
        ),
      ),
      "WORKTREE_RECLAIM_FORBIDDEN: cannot register a dirty or active worktree as reclaimed.",
    ),
  ],
});

// 12. record-worktree-action (modify existing WorktreeControlRecord with fail-closed dirty/active reclaim guard)
const isReclaimAttempt = orAny(
  cmp("EQUALS", paramRef("lastAction"), staticString("reclaim")),
  cmp("EQUALS", paramRef("lastAction"), staticString("prune")),
  cmp("EQUALS", paramRef("state"), staticString("reclaimed")),
  cmp("EQUALS", paramRef("gcEligibility"), staticString("reclaimed")),
);

defineModifyObjectAction({
  objectType: worktreeControlRecord,
  apiName: ACTIONS.recordWorktreeAction,
  displayName: "Record Worktree Action",
  description:
    "Update WorktreeControlRecord lifecycle state and fail closed when attempting to reclaim dirty, active, or protected worktrees.",
  excludedProperties: ["hostId", "repoId", "org", "worktreePath", "branchName"],
  parameterConfiguration: {
    state: requiredText(4, 16, WORKTREE_STATE_PATTERN),
    gcEligibility: requiredText(9, 24, WORKTREE_GC_ELIGIBILITY_PATTERN),
    diskKiB: { required: true },
    linkedPrId: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 128 } },
    linkedPrState: { required: true, allowedValues: { type: "text", minLength: 0, maxLength: 16, regex: LINKED_PR_STATE_PATTERN } },
    worktreeCap: { required: true },
    lastAction: requiredText(4, 16, WORKTREE_ACTION_PATTERN),
    hasUncommittedChanges: { required: true },
    hasActiveSession: { required: true },
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(gte(paramRef("diskKiB"), staticInt(0)), "diskKiB must be non-negative."),
    rule(gte(paramRef("worktreeCap"), staticInt(1)), "worktreeCap must be >= 1."),
    rule(
      orAny(
        notCond(isReclaimAttempt),
        andAll(
          cmp("NOT_EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "state"), staticString("dirty")),
          cmp("NOT_EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "state"), staticString("active")),
          cmp("EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "hasUncommittedChanges"), staticBool(false)),
          cmp("EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "hasActiveSession"), staticBool(false)),
          cmp("NOT_EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "gcEligibility"), staticString("protected-dirty")),
          cmp("NOT_EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "gcEligibility"), staticString("protected-active")),
          cmp("NOT_EQUALS", objPropRef(MODIFY_OBJECT_PARAMETER, "gcEligibility"), staticString("protected-primary")),
          cmp("EQUALS", paramRef("hasUncommittedChanges"), staticBool(false)),
          cmp("EQUALS", paramRef("hasActiveSession"), staticBool(false)),
        ),
      ),
      "WORKTREE_RECLAIM_FORBIDDEN: dirty, active, or protected worktrees cannot be reclaimed.",
    ),
  ],
});

// 13. evaluate-pr-autonomy
defineCreateObjectAction({
  objectType: prGovernancePolicyRun,
  apiName: ACTIONS.evaluatePrAutonomy,
  displayName: "Evaluate PR Autonomy",
  description:
    "Record an autonomous-pr-policy-v1 (P0..P10) PR governance run with fail-closed ScopeExclusionPolicy and requiresHumanDecision=false.",
  parameterConfiguration: {
    policyRunId: requiredText(2, 128, ID_PATTERN),
    prId: requiredText(2, 160),
    repoId: requiredText(3, 128, REPO_ID_PATTERN),
    org: requiredText(2, 64),
    prNumber: { required: true },
    policyVersion: requiredText(10, 32, PR_POLICY_VERSION_PATTERN),
    matchedRule: requiredText(2, 4, PR_POLICY_RULE_PATTERN),
    disposition: requiredText(8, 32, PR_AUTONOMY_DISPOSITION_PATTERN),
    requiresHumanDecision: { required: true },
    scopeExcluded: { required: true },
    mutationRequested: { required: true },
    isDraft: { required: true },
    ciStatus: requiredText(5, 16, PR_CI_STATUS_PATTERN),
    mergeable: { required: true },
    hasMergeConflicts: { required: true },
    reviewState: requiredText(4, 24, PR_REVIEW_STATE_PATTERN),
    hasSafetyViolation: { required: true },
    isEditorialSensitive: { required: true },
    waitingOnUpstream: { required: true },
    rationale: requiredText(3, 512),
    evaluatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(
      cmp("EQUALS", paramRef("policyVersion"), staticString("autonomous-pr-policy-v1")),
      "policyVersion must be autonomous-pr-policy-v1.",
    ),
    rule(
      cmp("EQUALS", paramRef("requiresHumanDecision"), staticBool(false)),
      "REQUIRES_HUMAN_DECISION_FORBIDDEN: autonomous-pr-policy-v1 strictly forbids requiresHumanDecision=true.",
    ),
    rule(
      orAny(
        isOwnedOrgParam("org"),
        andAll(
          cmp("EQUALS", paramRef("matchedRule"), staticString("P0")),
          cmp("EQUALS", paramRef("disposition"), staticString("deny-external")),
          cmp("EQUALS", paramRef("scopeExcluded"), staticBool(true)),
          cmp("EQUALS", paramRef("mutationRequested"), staticBool(false)),
        ),
      ),
      "SCOPE_EXCLUSION_EXTERNAL_ORG_MUTATION_DENIED: external-org PRs must be P0 deny-external with scopeExcluded=true and mutationRequested=false.",
    ),
    rule(
      orAny(
        notCond(isOwnedOrgParam("org")),
        cmp("EQUALS", paramRef("scopeExcluded"), staticBool(false)),
      ),
      "SCOPE_EXCLUSION_FLAG_MISMATCH: owned-org PRs must have scopeExcluded=false.",
    ),
    rule(
      orAny(
        cmp("EQUALS", paramRef("mutationRequested"), staticBool(false)),
        orAny(
          cmp("EQUALS", paramRef("disposition"), staticString("auto-merge")),
          cmp("EQUALS", paramRef("disposition"), staticString("auto-undraft-and-merge")),
          cmp("EQUALS", paramRef("disposition"), staticString("auto-remediate")),
        ),
      ),
      "PR_MUTATION_NOT_ALLOWED_FOR_DISPOSITION: mutationRequested=true is only allowed for auto-merge, auto-undraft-and-merge, or auto-remediate.",
    ),
    rule(gte(paramRef("prNumber"), staticInt(0)), "prNumber must be non-negative."),
  ],
});

// 14. upsert-org-osdk-adoption (create OrgOsdkAdoptionRecord)
defineCreateObjectAction({
  objectType: orgOsdkAdoptionRecord,
  apiName: ACTIONS.upsertOrgOsdkAdoption,
  displayName: "Upsert Org OSDK Adoption",
  description: "Register repository-level OSDK adoption metrics across cloud-itonami and network-awai.",
  parameterConfiguration: {
    repoId: requiredText(3, 128, REPO_ID_PATTERN),
    org: requiredText(3, 64, OWNED_ORG_PATTERN),
    hasOntologyMts: { required: true },
    hasOsdkClient: { required: true },
    shellScriptCount: { required: true },
    osdkDeployReady: { required: true },
    openPrCount: { required: true },
    localWorktreeCount: { required: true },
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(isOwnedOrgParam("org"), "SCOPE_EXCLUSION_EXTERNAL_ORG: org must be an owned org."),
    rule(gte(paramRef("shellScriptCount"), staticInt(0)), "shellScriptCount must be non-negative."),
    rule(gte(paramRef("openPrCount"), staticInt(0)), "openPrCount must be non-negative."),
    rule(gte(paramRef("localWorktreeCount"), staticInt(0)), "localWorktreeCount must be non-negative."),
  ],
});

// 15. update-org-osdk-adoption (modify existing OrgOsdkAdoptionRecord)
defineModifyObjectAction({
  objectType: orgOsdkAdoptionRecord,
  apiName: ACTIONS.updateOrgOsdkAdoption,
  displayName: "Update Org OSDK Adoption",
  description: "Update repository-level OSDK adoption metrics across cloud-itonami and network-awai.",
  excludedProperties: ["org"],
  parameterConfiguration: {
    hasOntologyMts: { required: true },
    hasOsdkClient: { required: true },
    shellScriptCount: { required: true },
    osdkDeployReady: { required: true },
    openPrCount: { required: true },
    localWorktreeCount: { required: true },
    updatedAt: requiredText(20, 32, ISO_UTC_PATTERN),
  },
  actionLevelValidation: [
    rule(gte(paramRef("shellScriptCount"), staticInt(0)), "shellScriptCount must be non-negative."),
    rule(gte(paramRef("openPrCount"), staticInt(0)), "openPrCount must be non-negative."),
    rule(gte(paramRef("localWorktreeCount"), staticInt(0)), "localWorktreeCount must be non-negative."),
  ],
});
