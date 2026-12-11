import { ActionValidationError, createClient } from "@osdk/client";
import type { ActionDefinition, ActionEditResponse, ActionValidationResponse } from "@osdk/api";
import {
  $ontologyRid,
  admitAndRouteWorkRun,
  completeExecutionRun,
  ComputeNode,
  decomposeWorkItem,
  DeliveryStageRun,
  DeployExecutionReceipt,
  DeployPipelineTarget,
  estimateAndGateWorkItem,
  evaluatePrAutonomy,
  executeDeployStage,
  ExecutionRun,
  InferenceRail,
  OrgOsdkAdoptionRecord,
  PrGovernancePolicyRun,
  rebalanceTocDrum,
  recordDeliveryStageRun,
  recordStageTransition,
  recordWorktreeAction,
  registerDeployTarget,
  registerWorktreeControl,
  RoutingDecision,
  StageEstimateBaseline,
  StageTransition,
  TocConstraintDrum,
  updateOrgOsdkAdoption,
  updateRailAndNodeTelemetry,
  upsertOrgOsdkAdoption,
  WorkerProfile,
  WorkItem,
  WorktreeControlRecord,
} from "./.generated/sdk/dist/index.js";
import {
  evaluatePrAutonomyPolicy,
  validateDeployStageTransition,
  validateWorktreeAllocationCap,
  type DeployStage,
  type PrGovernanceInput,
  type WorktreeGcEligibility,
  type WorktreeSnapshotInput,
  type WorktreeState,
} from "./delivery-control.mts";
import { ACTIONS, ALLOWED_ACTION_API_NAMES, MIN_EDGE_WEIGHT, STAGE_PATTERN, matches } from "./toc-control-contract.mts";

export class TocControlFailure extends Error {
  readonly code: string;
  readonly details?: unknown;

  constructor(code: string, message?: string, details?: unknown) {
    super(message ?? code);
    this.name = "TocControlFailure";
    this.code = code;
    this.details = details;
  }
}

export interface TocControlClientOptions {
  url: string;
  token: string;
  timeoutMs?: number;
}

export interface TwoPhaseActionResult<TReadback> {
  action: string;
  validation: ActionValidationResponse;
  edits: ActionEditResponse;
  readback: TReadback;
}

export interface TelemetrySpanRecord {
  event?: string;
  run_id?: string;
  work_item_id?: string;
  transition_id?: string;
  from_stage?: string;
  to_stage?: string;
  stage?: string;
  span_kind?: string;
  duration_ms?: number;
  ms?: number;
  actual_touch_ms?: number;
  actual_wait_ms?: number;
  reason?: string;
  recorded_at?: string;
}

export function isolatedLoopbackOrigin(value: string): string {
  const match = /^http:\/\/127\.0\.0\.1:([1-9][0-9]{0,4})\/?$/.exec(value);
  if (match?.[0] !== value) {
    throw new TocControlFailure("isolated-loopback-url-required");
  }
  const port = Number(match[1]);
  if (port === 8788 || port > 65535) {
    throw new TocControlFailure("isolated-loopback-port-required");
  }
  return new URL(value).origin;
}

export function validateBearerToken(token: string): string {
  const trimmed = token.trim();
  if (!/^[a-zA-Z0-9_-]{32,128}$/.test(trimmed)) {
    throw new TocControlFailure("isolated-bearer-required");
  }
  return trimmed;
}

export function createHardenedTransport(options: { origin: string; timeoutMs: number }) {
  const ontologyPath = `/api/v2/ontologies/${$ontologyRid}`;
  const state = {
    lastHttpStatus: undefined as number | undefined,
    validatedActions: new Map<string, number>(),
    executedActions: [] as Array<{ action: string; mode: string; returnEdits?: string }>,
  };

  const transport: typeof fetch = async (input, init) => {
    const request = new Request(input, init);
    const target = new URL(request.url);
    if (target.origin !== options.origin) {
      throw new TocControlFailure("cross-origin-request-refused");
    }

    const actionApplyPrefix = `${ontologyPath}/actions/`;
    let forwardRequest = request;

    if (request.method === "POST" && target.pathname.startsWith(actionApplyPrefix) && target.pathname.endsWith("/apply")) {
      const actionApiName = target.pathname.slice(actionApplyPrefix.length, -"/apply".length);
      if (!ALLOWED_ACTION_API_NAMES.has(actionApiName)) {
        throw new TocControlFailure("unexpected-action-refused", `Action ${actionApiName} is not allowlisted.`);
      }
      const rawBody = await request.clone().text();
      let parsed: Record<string, unknown> = {};
      try {
        parsed = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : {};
      } catch {
        throw new TocControlFailure("malformed-action-body");
      }
      const reqOpts = (parsed.options ?? {}) as Record<string, unknown>;
      const mode = typeof reqOpts.mode === "string" ? reqOpts.mode : "VALIDATE_AND_EXECUTE";
      if (mode === "VALIDATE_ONLY") {
        state.validatedActions.set(actionApiName, (state.validatedActions.get(actionApiName) ?? 0) + 1);
        state.executedActions.push({ action: actionApiName, mode });
      } else if (mode === "VALIDATE_AND_EXECUTE") {
        const pendingValidations = state.validatedActions.get(actionApiName) ?? 0;
        if (pendingValidations < 1) {
          throw new TocControlFailure(
            "validate-only-required-before-execute",
            `Action ${actionApiName} must pass VALIDATE_ONLY before VALIDATE_AND_EXECUTE.`,
          );
        }
        state.validatedActions.set(actionApiName, pendingValidations - 1);
        const normalizedBody = JSON.stringify({
          ...parsed,
          options: {
            ...reqOpts,
            mode: "VALIDATE_AND_EXECUTE",
            returnEdits: "ALL",
          },
        });
        state.executedActions.push({ action: actionApiName, mode: "VALIDATE_AND_EXECUTE", returnEdits: "ALL" });
        const headers = new Headers(request.headers);
        headers.delete("content-length");
        forwardRequest = new Request(request.url, {
          method: request.method,
          headers,
          body: normalizedBody,
        });
      } else {
        throw new TocControlFailure("unsupported-action-mode", `Unsupported action mode: ${mode}`);
      }
    } else if (
      request.method !== "GET" &&
      (request.method !== "POST" ||
        (target.pathname !== `${ontologyPath}/objectSets/loadObjects` &&
          target.pathname !== `${ontologyPath}/objectSets/loadLinks` &&
          target.pathname !== `${ontologyPath}/objectSets/aggregate`))
    ) {
      throw new TocControlFailure("unexpected-sdk-request", `Unexpected ${request.method} ${target.pathname}`);
    }

    const deadline = AbortSignal.timeout(options.timeoutMs);
    const response = await fetch(forwardRequest, {
      redirect: "error",
      signal: AbortSignal.any([deadline, request.signal]),
    });
    state.lastHttpStatus = response.status;
    return response;
  };

  return { transport, state };
}

export function createTocControlClient(options: TocControlClientOptions) {
  const origin = isolatedLoopbackOrigin(options.url);
  const token = validateBearerToken(options.token);
  const timeoutMs = options.timeoutMs ?? 5000;
  const { transport, state } = createHardenedTransport({ origin, timeoutMs });
  const sdk = createClient(origin, $ontologyRid, async () => token, undefined, transport);

  async function applyTwoPhase<TAction extends ActionDefinition<any>, TParams, TReadback>(
    actionDef: TAction,
    params: TParams,
    readbackFn: (edits: ActionEditResponse) => Promise<TReadback>,
  ): Promise<TwoPhaseActionResult<TReadback>> {
    const actionName = (actionDef as { unsanitizedApiName?: string; apiName: string }).unsanitizedApiName ?? actionDef.apiName;

    // Phase 1: VALIDATE_ONLY (fail-closed, zero writes)
    let validation: ActionValidationResponse;
    try {
      validation = (await (sdk(actionDef) as any).applyAction(params, {
        $validateOnly: true,
      })) as ActionValidationResponse;
    } catch (error) {
      if (state.lastHttpStatus === 401 || state.lastHttpStatus === 403) {
        throw new TocControlFailure("unauthorized", "Unauthorized during VALIDATE_ONLY", error);
      }
      if (error instanceof TocControlFailure) throw error;
      throw new TocControlFailure("validate-only-failed", `VALIDATE_ONLY failed for ${actionName}`, error);
    }

    if (!validation || validation.result !== "VALID") {
      // Consume the pending validation token so a failed preflight cannot be bypassed.
      const cur = state.validatedActions.get(actionName) ?? 0;
      if (cur > 0) state.validatedActions.set(actionName, cur - 1);
      throw new TocControlFailure(
        "action-validation-refused",
        `Action ${actionName} failed VALIDATE_ONLY`,
        validation,
      );
    }

    // Phase 2: VALIDATE_AND_EXECUTE with returnEdits: "ALL"
    let edits: ActionEditResponse | undefined;
    try {
      edits = (await (sdk(actionDef) as any).applyAction(params, {
        $returnEdits: true,
      })) as ActionEditResponse | undefined;
    } catch (error) {
      if (error instanceof ActionValidationError) {
        throw new TocControlFailure("action-validation-refused", error.message, error);
      }
      if (state.lastHttpStatus === 409) {
        throw new TocControlFailure("duplicate-primary-key", `Conflict executing ${actionName}; use read to reconcile`);
      }
      if (state.lastHttpStatus === 401 || state.lastHttpStatus === 403) {
        throw new TocControlFailure("unauthorized", "Unauthorized during VALIDATE_AND_EXECUTE", error);
      }
      if (error instanceof TocControlFailure) throw error;
      throw new TocControlFailure("action-execution-failed", `VALIDATE_AND_EXECUTE failed for ${actionName}`, error);
    }

    if (!edits || edits.type !== "edits") {
      throw new TocControlFailure("missing-action-edits", `Expected returnEdits="ALL" edits payload for ${actionName}`);
    }
    const editCount =
      (edits.addedObjects?.length ?? 0) +
      (edits.modifiedObjects?.length ?? 0) +
      (edits.deletedObjects?.length ?? 0);
    if (editCount < 1) {
      throw new TocControlFailure("empty-action-edits", `No edits returned for ${actionName}`);
    }

    // Phase 3: Readback verification
    const readback = await readbackFn(edits);
    return { action: actionName, validation, edits, readback };
  }

  return {
    sdk,
    origin,
    transportState: state,

    async estimateAndGateWorkItem(params: {
      workItemId: string;
      parentWorkItemId?: string;
      drumId: string;
      issueKey: string;
      title: string;
      stage: string;
      scopeScore: number;
      maxTouchMs: number;
      maxTokensPerRun: number;
      doneMeans: string;
      estimatedTouchMs: number;
      estimatedWaitMs: number;
      actualTouchMs: number;
      actualWaitMs: number;
      reworkCount: number;
      bufferColor: string;
      gateStatus: string;
      splitChildCount: number;
      updatedAt: string;
    }) {
      return applyTwoPhase(estimateAndGateWorkItem, params, async () => {
        const row = await sdk(WorkItem).fetchOne(params.workItemId);
        if (row.workItemId !== params.workItemId || row.gateStatus !== params.gateStatus || row.stage !== params.stage) {
          throw new TocControlFailure("readback-mismatch", "WorkItem readback mismatch after estimate-and-gate");
        }
        return row;
      });
    },

    async decomposeWorkItem(params: {
      parentWorkItem: string;
      parentWorkItemId: string;
      splitChildCount: number;
      childWorkItemId: string;
      drumId: string;
      issueKey: string;
      title: string;
      stage: string;
      scopeScore: number;
      maxTouchMs: number;
      maxTokensPerRun: number;
      doneMeans: string;
      estimatedTouchMs: number;
      estimatedWaitMs: number;
      bufferColor: string;
      updatedAt: string;
    }) {
      return applyTwoPhase(decomposeWorkItem, params, async () => {
        const [parent, child] = await Promise.all([
          sdk(WorkItem).fetchOne(params.parentWorkItemId),
          sdk(WorkItem).fetchOne(params.childWorkItemId),
        ]);
        if (
          parent.gateStatus !== "split-required" ||
          parent.splitChildCount !== params.splitChildCount ||
          child.parentWorkItemId !== params.parentWorkItemId
        ) {
          throw new TocControlFailure("readback-mismatch", "Parent/child WorkItem readback mismatch after decompose");
        }
        return { parent, child };
      });
    },

    async admitAndRouteWorkRun(params: {
      workItem: string;
      workerProfile: string;
      node: string;
      rail: string;
      drum: string;
      runId: string;
      decisionId: string;
      workItemId: string;
      workerProfileId: string;
      nodeId: string;
      railId: string;
      stage: string;
      maxTurns: number;
      runBudgetSeconds: number;
      expectedDelayMs: number;
      queueWaitMs: number;
      touchMs: number;
      reworkPenaltyMs: number;
      cacheColdPenaltyMs: number;
      prunedCandidates: number;
      fallbackUsed: boolean;
      startedAt: string;
    }) {
      return applyTwoPhase(admitAndRouteWorkRun, params, async () => {
        const [run, decision] = await Promise.all([
          sdk(ExecutionRun).fetchOne(params.runId),
          sdk(RoutingDecision).fetchOne(params.decisionId),
        ]);
        if (
          run.workItemId !== params.workItemId ||
          run.status !== "running" ||
          decision.selectedRailId !== params.railId ||
          (decision.expectedDelayMs ?? 0) < MIN_EDGE_WEIGHT
        ) {
          throw new TocControlFailure("readback-mismatch", "ExecutionRun/RoutingDecision readback mismatch");
        }
        return { run, decision };
      });
    },

    async recordStageTransition(params: {
      workItem: string;
      executionRun: string;
      transitionId: string;
      workItemId: string;
      runId: string;
      fromStage: string;
      toStage: string;
      spanKind: string;
      durationMs: number;
      actualTouchMs: number;
      actualWaitMs: number;
      reason: string;
      recordedAt: string;
    }) {
      return applyTwoPhase(recordStageTransition, params, async () => {
        const [transition, item] = await Promise.all([
          sdk(StageTransition).fetchOne(params.transitionId),
          sdk(WorkItem).fetchOne(params.workItemId),
        ]);
        if (
          transition.fromStage !== params.fromStage ||
          transition.toStage !== params.toStage ||
          item.stage !== params.toStage
        ) {
          throw new TocControlFailure("readback-mismatch", "StageTransition/WorkItem readback mismatch");
        }
        return { transition, workItem: item };
      });
    },

    async completeExecutionRun(params: {
      objectToModifyParameter: string;
      status: string;
      exitReason: string;
      hasReceipt: boolean;
      receiptSha256: string;
      turnsUsed: number;
      touchMs: number;
      waitMs: number;
      tokensUsed: number;
      completedAt: string;
    }) {
      return applyTwoPhase(completeExecutionRun, params, async () => {
        const run = await sdk(ExecutionRun).fetchOne(params.objectToModifyParameter);
        if (run.status !== params.status || run.hasReceipt !== params.hasReceipt) {
          throw new TocControlFailure("readback-mismatch", "ExecutionRun readback mismatch after completion");
        }
        return run;
      });
    },

    async updateRailAndNodeTelemetry(params: {
      rail: string;
      node: string;
      railQueueWaitMs: number;
      railTouchMs: number;
      errorReworkProb: number;
      retryBackoffMs: number;
      reworkMs: number;
      breakerOpen: boolean;
      railRopeReleaseOpen: boolean;
      railStopped: boolean;
      nodeActiveRuns: number;
      nodePressureLevel: number;
      nodeQueueWaitMs: number;
      bundleCacheWarm: boolean;
      nodeRopeReleaseOpen: boolean;
      nodeStopped: boolean;
      updatedAt: string;
    }) {
      return applyTwoPhase(updateRailAndNodeTelemetry, params, async () => {
        const [rail, node] = await Promise.all([
          sdk(InferenceRail).fetchOne(params.rail),
          sdk(ComputeNode).fetchOne(params.node),
        ]);
        if (rail.breakerOpen !== params.breakerOpen || node.pressureLevel !== params.nodePressureLevel) {
          throw new TocControlFailure("readback-mismatch", "InferenceRail/ComputeNode readback mismatch");
        }
        return { rail, node };
      });
    },

    async rebalanceTocDrum(params: {
      objectToModifyParameter: string;
      wipLimit: number;
      activeWip: number;
      ropeReleaseOpen: boolean;
      bufferGreenPct: number;
      bufferYellowPct: number;
      bufferColor: string;
      approvalBufferZone: string;
      updatedAt: string;
    }) {
      return applyTwoPhase(rebalanceTocDrum, params, async () => {
        const drum = await sdk(TocConstraintDrum).fetchOne(params.objectToModifyParameter);
        if (
          drum.wipLimit !== params.wipLimit ||
          drum.ropeReleaseOpen !== params.ropeReleaseOpen ||
          drum.approvalBufferZone !== params.approvalBufferZone
        ) {
          throw new TocControlFailure("readback-mismatch", "TocConstraintDrum readback mismatch");
        }
        return drum;
      });
    },

    async recordDeliveryStageRun(params: {
      deliveryStageRunId: string;
      workItemId: string;
      repoId: string;
      org: string;
      branchName: string;
      stage: string;
      previousStage?: string;
      status: string;
      executorKind: string;
      entrypointPath: string;
      worktreeId?: string;
      deployTargetId?: string;
      prPolicyRunId?: string;
      startedAt: string;
      finishedAt?: string;
      waitMs: number;
      touchMs: number;
      receiptSha256?: string;
      actorId: string;
      actorKind: string;
      updatedAt: string;
    }) {
      const normalized = {
        ...params,
        previousStage: params.previousStage ?? "",
        worktreeId: params.worktreeId ?? "",
        deployTargetId: params.deployTargetId ?? "",
        prPolicyRunId: params.prPolicyRunId ?? "",
        finishedAt: params.finishedAt ?? "",
        receiptSha256: params.receiptSha256 ?? "",
      };
      return applyTwoPhase(recordDeliveryStageRun, normalized, async () => {
        const row = await sdk(DeliveryStageRun).fetchOne(params.deliveryStageRunId);
        if (row.deliveryStageRunId !== params.deliveryStageRunId || row.stage !== params.stage || row.status !== params.status) {
          throw new TocControlFailure("readback-mismatch", "DeliveryStageRun readback mismatch");
        }
        return row;
      });
    },

    async registerDeployTarget(params: {
      targetId: string;
      displayName: string;
      repoId: string;
      targetOrg: string;
      targetKind: string;
      executorKind: string;
      entrypointPath: string;
      requiredPrechecksJson: string;
      rollbackRef: string;
      liveReadbackEndpoint?: string;
      authorityTier: string;
      enabled: boolean;
      updatedAt: string;
    }) {
      const normalized = {
        ...params,
        liveReadbackEndpoint: params.liveReadbackEndpoint ?? "",
      };
      return applyTwoPhase(registerDeployTarget, normalized, async () => {
        const row = await sdk(DeployPipelineTarget).fetchOne(params.targetId);
        if (row.targetId !== params.targetId || row.executorKind !== params.executorKind) {
          throw new TocControlFailure("readback-mismatch", "DeployPipelineTarget readback mismatch");
        }
        return row;
      });
    },

    async executeDeployStage(params: {
      deployTarget: string;
      receiptId: string;
      targetId: string;
      deploymentId: string;
      workItemId: string;
      stage: string;
      previousStage?: string;
      executorKind: string;
      entrypointPath: string;
      precheckPassed: boolean;
      status: string;
      touchMs: number;
      waitMs: number;
      artifactSha256?: string;
      liveReadbackStatus: string;
      rollbackRef?: string;
      startedAt: string;
      finishedAt: string;
      actorId: string;
      actorKind: string;
    }) {
      const normalized = {
        ...params,
        previousStage: params.previousStage ?? "",
        artifactSha256: params.artifactSha256 ?? "",
        rollbackRef: params.rollbackRef ?? "",
      };

      // Enforce ordered predecessor & prior-precheck invariants against existing target receipts
      let targetEntrypointPath: string | undefined;
      let targetRollbackRef: string | undefined;
      let existingReceipts: Array<{ stage: string; status: string; precheckPassed: boolean }> = [];
      try {
        const targetObj = await sdk(DeployPipelineTarget).fetchOne(params.targetId);
        targetEntrypointPath = targetObj.entrypointPath;
        targetRollbackRef = targetObj.rollbackRef;
        const page = await targetObj.$link.receipts.fetchPage();
        existingReceipts = page.data
          .filter((r) => r.deploymentId === params.deploymentId)
          .map((r) => ({
            stage: String(r.stage ?? ""),
            status: String(r.status ?? ""),
            precheckPassed: Boolean(r.precheckPassed),
          }));
      } catch {
        // Target lookup errors will fail closed during VALIDATE_ONLY
      }

      if (targetEntrypointPath !== undefined) {
        const transitionCheck = validateDeployStageTransition({
          stage: params.stage as DeployStage,
          previousStage: normalized.previousStage,
          executorKind: params.executorKind,
          entrypointPath: params.entrypointPath,
          targetEntrypointPath,
          precheckPassed: params.precheckPassed,
          status: params.status as "passed" | "failed" | "rolled-back",
          liveReadbackStatus: params.liveReadbackStatus as "pending" | "healthy" | "degraded" | "failed" | "rolled-back",
          artifactSha256: normalized.artifactSha256,
          rollbackRef: normalized.rollbackRef,
          targetRollbackRef,
          existingReceipts,
        });
        if (!transitionCheck.ok) {
          // Run VALIDATE_ONLY when executor/criteria itself fails, or fail closed with structured code
          if (
            transitionCheck.code === "DEPLOY_STAGE_OUT_OF_ORDER" ||
            transitionCheck.code === "DEPLOY_PREDECESSOR_NOT_PASSED" ||
            transitionCheck.code === "DEPLOY_PRECHECK_FAILED"
          ) {
            throw new TocControlFailure(
              "deploy-stage-transition-refused",
              `${transitionCheck.code}: ${transitionCheck.reasons.join(" ")}`,
              transitionCheck,
            );
          }
        }
      }

      return applyTwoPhase(executeDeployStage, normalized, async () => {
        const row = await sdk(DeployExecutionReceipt).fetchOne(params.receiptId);
        if (row.receiptId !== params.receiptId || row.stage !== params.stage || row.status !== params.status) {
          throw new TocControlFailure("readback-mismatch", "DeployExecutionReceipt readback mismatch");
        }
        return row;
      });
    },

    async registerWorktreeControl(params: {
      worktreeId: string;
      hostId: string;
      repoId: string;
      org: string;
      worktreePath: string;
      branchName: string;
      state: string;
      gcEligibility: string;
      diskKiB: number;
      linkedPrId?: string;
      linkedPrState?: string;
      worktreeCap: number;
      lastAction: string;
      hasUncommittedChanges: boolean;
      hasActiveSession: boolean;
      updatedAt: string;
    }) {
      if (params.lastAction === "allocate") {
        const existingPage = await sdk(WorktreeControlRecord).fetchPage({ $pageSize: 200 });
        const snapshots: WorktreeSnapshotInput[] = existingPage.data.map((r) => ({
          worktreeId: r.worktreeId,
          hostId: String(r.hostId ?? ""),
          repoId: String(r.repoId ?? ""),
          org: String(r.org ?? ""),
          worktreePath: String(r.worktreePath ?? ""),
          branchName: String(r.branchName ?? ""),
          state: String(r.state ?? "clean") as WorktreeState,
          gcEligibility: String(r.gcEligibility ?? "protected-primary") as WorktreeGcEligibility,
          diskKiB: Number(r.diskKiB ?? 0),
          linkedPrId: String(r.linkedPrId ?? ""),
          worktreeCap: Number(r.worktreeCap ?? params.worktreeCap),
          hasUncommittedChanges: Boolean(r.hasUncommittedChanges),
          hasActiveSession: Boolean(r.hasActiveSession),
        }));
        const capCheck = validateWorktreeAllocationCap(snapshots, {
          hostId: params.hostId,
          worktreeCap: params.worktreeCap,
        });
        if (!capCheck.ok) {
          throw new TocControlFailure("worktree-cap-exceeded", capCheck.reasons.join(" "), capCheck);
        }
      }

      const normalized = {
        ...params,
        linkedPrId: params.linkedPrId ?? "",
        linkedPrState: params.linkedPrState ?? "",
      };
      return applyTwoPhase(registerWorktreeControl, normalized, async () => {
        const row = await sdk(WorktreeControlRecord).fetchOne(params.worktreeId);
        if (row.worktreeId !== params.worktreeId || row.state !== params.state) {
          throw new TocControlFailure("readback-mismatch", "WorktreeControlRecord readback mismatch");
        }
        return row;
      });
    },

    async recordWorktreeAction(params: {
      objectToModifyParameter: string;
      state: string;
      gcEligibility: string;
      diskKiB: number;
      linkedPrId?: string;
      linkedPrState?: string;
      worktreeCap: number;
      lastAction: string;
      hasUncommittedChanges: boolean;
      hasActiveSession: boolean;
      updatedAt: string;
    }) {
      const normalized = {
        ...params,
        linkedPrId: params.linkedPrId ?? "",
        linkedPrState: params.linkedPrState ?? "",
      };
      return applyTwoPhase(recordWorktreeAction, normalized, async () => {
        const row = await sdk(WorktreeControlRecord).fetchOne(params.objectToModifyParameter);
        if (row.state !== params.state || row.lastAction !== params.lastAction) {
          throw new TocControlFailure("readback-mismatch", "WorktreeControlRecord readback mismatch after action");
        }
        return row;
      });
    },

    async evaluatePrAutonomy(params: {
      policyRunId: string;
      prId: string;
      repoId: string;
      org: string;
      prNumber: number;
      policyVersion: string;
      matchedRule: string;
      disposition: string;
      requiresHumanDecision: boolean;
      scopeExcluded: boolean;
      mutationRequested: boolean;
      isDraft: boolean;
      ciStatus: string;
      mergeable: boolean;
      hasMergeConflicts: boolean;
      reviewState: string;
      hasSafetyViolation: boolean;
      isEditorialSensitive: boolean;
      waitingOnUpstream: boolean;
      rationale: string;
      evaluatedAt: string;
    }) {
      return applyTwoPhase(evaluatePrAutonomy, params, async () => {
        const row = await sdk(PrGovernancePolicyRun).fetchOne(params.policyRunId);
        if (
          row.policyRunId !== params.policyRunId ||
          row.disposition !== params.disposition ||
          row.requiresHumanDecision !== false
        ) {
          throw new TocControlFailure("readback-mismatch", "PrGovernancePolicyRun readback mismatch");
        }
        return row;
      });
    },

    async evaluateAndRecordPrAutonomy(
      params: PrGovernanceInput & {
        policyRunId: string;
        mutationRequested?: boolean;
        evaluatedAt: string;
      },
    ) {
      const evaluation = evaluatePrAutonomyPolicy(params);
      const receipt = await applyTwoPhase(
        evaluatePrAutonomy,
        {
          policyRunId: params.policyRunId,
          prId: params.prId,
          repoId: params.repoId,
          org: evaluation.org,
          prNumber: params.prNumber ?? 0,
          policyVersion: evaluation.policyVersion,
          matchedRule: evaluation.matchedRule,
          disposition: evaluation.disposition,
          requiresHumanDecision: false,
          scopeExcluded: evaluation.scopeExcluded,
          mutationRequested: params.mutationRequested ?? evaluation.mutationAllowed,
          isDraft: params.isDraft,
          ciStatus: params.ciStatus,
          mergeable: params.mergeable,
          hasMergeConflicts: params.hasMergeConflicts,
          reviewState: params.reviewState,
          hasSafetyViolation: Boolean(params.hasSafetyViolation || params.hasSecretLeak || params.isDestructiveChange),
          isEditorialSensitive: Boolean(params.isEditorialSensitive),
          waitingOnUpstream: Boolean(params.waitingOnUpstream),
          rationale: evaluation.rationale,
          evaluatedAt: params.evaluatedAt,
        },
        async () => {
          const row = await sdk(PrGovernancePolicyRun).fetchOne(params.policyRunId);
          if (row.policyRunId !== params.policyRunId || row.requiresHumanDecision !== false) {
            throw new TocControlFailure("readback-mismatch", "PrGovernancePolicyRun readback mismatch");
          }
          return row;
        },
      );
      return { evaluation, receipt };
    },

    async upsertOrgOsdkAdoption(params: {
      repoId: string;
      org: string;
      hasOntologyMts: boolean;
      hasOsdkClient: boolean;
      shellScriptCount: number;
      osdkDeployReady: boolean;
      openPrCount: number;
      localWorktreeCount: number;
      updatedAt: string;
    }) {
      let exists = false;
      try {
        await sdk(OrgOsdkAdoptionRecord).fetchOne(params.repoId);
        exists = true;
      } catch {
        exists = false;
      }
      if (exists) {
        return applyTwoPhase(
          updateOrgOsdkAdoption,
          {
            objectToModifyParameter: params.repoId,
            hasOntologyMts: params.hasOntologyMts,
            hasOsdkClient: params.hasOsdkClient,
            shellScriptCount: params.shellScriptCount,
            osdkDeployReady: params.osdkDeployReady,
            openPrCount: params.openPrCount,
            localWorktreeCount: params.localWorktreeCount,
            updatedAt: params.updatedAt,
          },
          async () => {
            const row = await sdk(OrgOsdkAdoptionRecord).fetchOne(params.repoId);
            if (row.repoId !== params.repoId || row.shellScriptCount !== params.shellScriptCount) {
              throw new TocControlFailure("readback-mismatch", "OrgOsdkAdoptionRecord readback mismatch after update");
            }
            return row;
          },
        );
      }
      return applyTwoPhase(upsertOrgOsdkAdoption, params, async () => {
        const row = await sdk(OrgOsdkAdoptionRecord).fetchOne(params.repoId);
        if (row.repoId !== params.repoId || row.org !== params.org) {
          throw new TocControlFailure("readback-mismatch", "OrgOsdkAdoptionRecord readback mismatch after create");
        }
        return row;
      });
    },

    objects: {
      WorkItem: () => sdk(WorkItem),
      StageTransition: () => sdk(StageTransition),
      StageEstimateBaseline: () => sdk(StageEstimateBaseline),
      WorkerProfile: () => sdk(WorkerProfile),
      ComputeNode: () => sdk(ComputeNode),
      InferenceRail: () => sdk(InferenceRail),
      TocConstraintDrum: () => sdk(TocConstraintDrum),
      ExecutionRun: () => sdk(ExecutionRun),
      RoutingDecision: () => sdk(RoutingDecision),
      DeliveryStageRun: () => sdk(DeliveryStageRun),
      DeployPipelineTarget: () => sdk(DeployPipelineTarget),
      DeployExecutionReceipt: () => sdk(DeployExecutionReceipt),
      WorktreeControlRecord: () => sdk(WorktreeControlRecord),
      PrGovernancePolicyRun: () => sdk(PrGovernancePolicyRun),
      OrgOsdkAdoptionRecord: () => sdk(OrgOsdkAdoptionRecord),
    },
  };
}

export type TocControlClient = ReturnType<typeof createTocControlClient>;

/**
 * Bridge helper: format a loop.cljk JSONL telemetry span record into a
 * validated `record-stage-transition` OSDK action payload.
 */
export function formatTelemetrySpanToStageTransition(
  span: TelemetrySpanRecord,
  defaults: {
    workItemId: string;
    runId: string;
    transitionId: string;
    currentTouchMs: number;
    currentWaitMs: number;
    fallbackStage?: string;
    recordedAt: string;
  },
) {
  const fromStage = span.from_stage ?? span.stage ?? defaults.fallbackStage ?? "implement";
  const toStage = span.to_stage ?? span.stage ?? fromStage;
  const spanKind = span.span_kind === "wait" ? "wait" : "touch";
  const durationMs = Math.max(0, Math.trunc(span.duration_ms ?? span.ms ?? 0));
  if (!matches(fromStage, STAGE_PATTERN) || !matches(toStage, STAGE_PATTERN)) {
    throw new TocControlFailure("invalid-telemetry-stage", `Invalid stage transition ${fromStage} -> ${toStage}`);
  }
  const actualTouchMs = defaults.currentTouchMs + (spanKind === "touch" ? durationMs : 0);
  const actualWaitMs = defaults.currentWaitMs + (spanKind === "wait" ? durationMs : 0);
  return {
    workItem: span.work_item_id ?? defaults.workItemId,
    executionRun: span.run_id ?? defaults.runId,
    transitionId: span.transition_id ?? defaults.transitionId,
    workItemId: span.work_item_id ?? defaults.workItemId,
    runId: span.run_id ?? defaults.runId,
    fromStage,
    toStage,
    spanKind,
    durationMs,
    actualTouchMs,
    actualWaitMs,
    reason: span.reason ?? span.event ?? "loop-telemetry-span",
    recordedAt: span.recorded_at ?? defaults.recordedAt,
  };
}

export { ACTIONS };
