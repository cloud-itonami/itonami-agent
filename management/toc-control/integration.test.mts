import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { $ontologyRid } from "./.generated/sdk/dist/index.js";
import {
  createTocControlClient,
  formatTelemetrySpanToStageTransition,
  isolatedLoopbackOrigin,
  TocControlFailure,
  validateBearerToken,
} from "./client.mts";
import { DEPLOY_EXECUTOR_KIND, PR_POLICY_VERSION } from "./delivery-control.mts";
import { advanceEngineeringLifecycle } from "./lifecycle-controller.mts";
import {
  ACTIONS,
  MIN_EDGE_WEIGHT,
  ontologyId,
  ontologyRid,
} from "./toc-control-contract.mts";
import { criteria } from "./yataverse-criteria.mts";

const PINNED_YATAVERSE_HEAD = "d84836bd5c2b37fa8287c6c8feb802a91cc08b9e";

test("hardened origin/token guards and telemetry bridge formatter", () => {
  assert.equal(isolatedLoopbackOrigin("http://127.0.0.1:41234/"), "http://127.0.0.1:41234");
  assert.throws(() => isolatedLoopbackOrigin("http://localhost:41234/"), /isolated-loopback-url-required/);
  assert.throws(() => isolatedLoopbackOrigin("https://127.0.0.1:41234/"), /isolated-loopback-url-required/);
  assert.throws(() => isolatedLoopbackOrigin("http://127.0.0.1:8788/"), /isolated-loopback-port-required/);
  assert.throws(() => validateBearerToken("short"), /isolated-bearer-required/);

  const payload = formatTelemetrySpanToStageTransition(
    {
      event: "tool",
      stage: "implement",
      span_kind: "touch",
      ms: 420,
      reason: "tool:read_file",
      recorded_at: "2026-12-10T12:00:00.000Z",
    },
    {
      workItemId: "wi-1",
      runId: "run-1",
      transitionId: "tr-1",
      currentTouchMs: 100,
      currentWaitMs: 50,
      recordedAt: "2026-12-10T12:00:00.000Z",
    },
  );
  assert.equal(payload.fromStage, "implement");
  assert.equal(payload.toStage, "implement");
  assert.equal(payload.spanKind, "touch");
  assert.equal(payload.durationMs, 420);
  assert.equal(payload.actualTouchMs, 520);
  assert.equal(payload.actualWaitMs, 50);

  assert.throws(
    () =>
      formatTelemetrySpanToStageTransition(
        { from_stage: "bogus", to_stage: "implement", duration_ms: 10 },
        {
          workItemId: "wi-1",
          runId: "run-1",
          transitionId: "tr-bad",
          currentTouchMs: 0,
          currentWaitMs: 0,
          recordedAt: "2026-12-10T12:00:00.000Z",
        },
      ),
    (err: unknown) => err instanceof TocControlFailure && err.code === "invalid-telemetry-stage",
  );
});

test("TOC + Dijkstra operational OSDK full lifecycle on isolated Yataverse Foundry v2", async () => {
  const yataverse = process.env.YATAVERSE_TEST_CHECKOUT;
  assert.ok(yataverse, "set YATAVERSE_TEST_CHECKOUT to the pinned isolated Yataverse checkout");
  const yataverseHead = execFileSync("git", ["-C", yataverse, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  assert.equal(yataverseHead, PINNED_YATAVERSE_HEAD);

  const root = pathToFileURL(resolve(yataverse) + "/");
  const { fromMakerIr, withCriteriaOverlay } = await import(new URL("src/osdk/model.mts", root).href);
  const { startOsdkServer } = await import(new URL("src/osdk/server.mts", root).href);

  const ir = JSON.parse(await readFile(new URL(".generated/ontology.json", import.meta.url), "utf8"));
  const model = withCriteriaOverlay(
    fromMakerIr(ir, {
      id: ontologyId,
      displayName: "Itonami TOC + Dijkstra Work Control",
      description: "Operational TOC DBR + Dijkstra shortest-expected-delay agent work control ontology",
    }),
    criteria,
  );

  assert.equal(model.rid, ontologyRid);
  assert.equal(model.rid, $ontologyRid);
  assert.equal(Object.keys(model.objectTypes).length, 15);
  assert.equal(Object.keys(model.actionTypes).length, 15);
  // 14 directed one-to-many link definitions produce 28 traversal sides.
  const distinctLinkIds = new Set(model.links.map((l: { linkTypeId: string }) => l.linkTypeId));
  assert.equal(distinctLinkIds.size, 14);

  const evidenceRoot = process.env.ITONAMI_TOC_TEST_OUTPUT ?? tmpdir();
  await mkdir(evidenceRoot, { recursive: true });
  const scratch = await mkdtemp(join(evidenceRoot, "toc-control-osdk-"));
  const token = randomBytes(32).toString("base64url");
  const requests: { method: string; path: string; status: number }[] = [];
  const serverOpts = {
    models: [model],
    token,
    dataDir: join(scratch, "store"),
    seed: false,
    log(entry: { method?: string; path?: string; status?: number }) {
      if (entry.method) requests.push({ method: entry.method, path: entry.path ?? "", status: entry.status ?? 0 });
    },
  };

  const server = await startOsdkServer(serverOpts);
  try {
    const store = server.stores.get(ontologyId);
    const now = "2026-12-10T12:00:00.000Z";
    const later = "2026-12-10T12:05:00.000Z";
    const doneAt = "2026-12-10T12:12:00.000Z";

    // Seed foundational infrastructure objects (WorkerProfile, ComputeNode, InferenceRail, TocConstraintDrum, StageEstimateBaseline)
    store.replaceAll({
      TocConstraintDrum: [
        {
          drumId: "drum-review",
          drumName: "shinsa-review-drum",
          constraintStage: "review",
          wipLimit: 3,
          activeWip: 1,
          ropeReleaseOpen: true,
          bufferGreenPct: 33,
          bufferYellowPct: 66,
          bufferColor: "green",
          approvalBufferZone: "green",
          updatedAt: now,
        },
        {
          drumId: "drum-closed",
          drumName: "closed-drum",
          constraintStage: "review",
          wipLimit: 2,
          activeWip: 2,
          ropeReleaseOpen: false,
          bufferGreenPct: 33,
          bufferYellowPct: 66,
          bufferColor: "red",
          approvalBufferZone: "red",
          updatedAt: now,
        },
      ],
      WorkerProfile: [
        {
          workerProfileId: "worker-muse-1",
          name: "dev-itonami-agent",
          role: "implementer",
          maxScopeScore: 10.0,
          maxTouchMs: 900_000,
          maxTokensPerRun: 200_000,
          maxConcurrentRuns: 2,
          activeRuns: 0,
          stopped: false,
          preferredRail: "murakumo",
        },
        {
          workerProfileId: "worker-stopped",
          name: "stopped-bot",
          role: "implementer",
          maxScopeScore: 10.0,
          maxTouchMs: 900_000,
          maxTokensPerRun: 200_000,
          maxConcurrentRuns: 1,
          activeRuns: 0,
          stopped: true,
          preferredRail: "murakumo",
        },
      ],
      ComputeNode: [
        {
          nodeId: "node-m4-a",
          did: "did:key:z6MkNodeA",
          baseUrl: "http://127.0.0.1:7420",
          activeRuns: 0,
          maxRuns: 4,
          pressureLevel: 1,
          queueWaitMs: 120,
          bundleCacheWarm: true,
          ropeReleaseOpen: true,
          stopped: false,
          updatedAt: now,
        },
      ],
      InferenceRail: [
        {
          railId: "rail-murakumo-a",
          nodeId: "node-m4-a",
          railName: "murakumo",
          baseUrl: "https://api.murakumo.cloud/v1",
          priority: 0,
          queueWaitMs: 120,
          touchMs: 850,
          errorReworkProb: 0.05,
          retryBackoffMs: 1000,
          reworkMs: 4000,
          breakerOpen: false,
          ropeReleaseOpen: true,
          stopped: false,
          updatedAt: now,
        },
        {
          railId: "rail-claude-optin",
          nodeId: "node-m4-a",
          railName: "Claude",
          baseUrl: "https://api.anthropic.com/v1",
          priority: 1,
          queueWaitMs: 250,
          touchMs: 900,
          errorReworkProb: 0.02,
          retryBackoffMs: 1000,
          reworkMs: 3000,
          breakerOpen: false,
          ropeReleaseOpen: true,
          stopped: false,
          updatedAt: now,
        },
      ],
      StageEstimateBaseline: [
        {
          baselineId: "base-implement-muse",
          stage: "implement",
          workerProfileId: "worker-muse-1",
          p50TouchMs: 180_000,
          p90TouchMs: 420_000,
          p50WaitMs: 45_000,
          reworkRate: 0.12,
          sampleCount: 24,
          updatedAt: now,
        },
      ],
    });

    // Unauthorized client must fail closed
    const badClient = createTocControlClient({ url: server.url, token: "z".repeat(43) });
    await assert.rejects(
      () =>
        badClient.estimateAndGateWorkItem({
          workItemId: "wi-unauth",
          drumId: "drum-review",
          issueKey: "AWAI-900",
          title: "Unauthorized attempt",
          stage: "queued",
          scopeScore: 4,
          maxTouchMs: 600_000,
          maxTokensPerRun: 100_000,
          doneMeans: "Tests pass",
          estimatedTouchMs: 120_000,
          estimatedWaitMs: 30_000,
          actualTouchMs: 0,
          actualWaitMs: 0,
          reworkCount: 0,
          bufferColor: "green",
          gateStatus: "admitted",
          splitChildCount: 0,
          updatedAt: now,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "unauthorized",
    );

    const client = createTocControlClient({ url: server.url, token });

    // 1. estimate-and-gate-work-item: invalid stage / empty doneMeans fails VALIDATE_ONLY with zero writes
    await assert.rejects(
      () =>
        client.estimateAndGateWorkItem({
          workItemId: "wi-bad",
          drumId: "drum-review",
          issueKey: "AWAI-101",
          title: "Invalid stage item",
          stage: "invalid-stage",
          scopeScore: 5,
          maxTouchMs: 600_000,
          maxTokensPerRun: 100_000,
          doneMeans: "Tests green",
          estimatedTouchMs: 100_000,
          estimatedWaitMs: 10_000,
          actualTouchMs: 0,
          actualWaitMs: 0,
          reworkCount: 0,
          bufferColor: "green",
          gateStatus: "admitted",
          splitChildCount: 0,
          updatedAt: now,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );
    assert.equal(store.get("WorkItem", "wi-bad"), undefined);

    // Create oversized parent WorkItem
    const parentRes = await client.estimateAndGateWorkItem({
      workItemId: "wi-parent-1",
      drumId: "drum-review",
      issueKey: "AWAI-500",
      title: "Large multi-module feature",
      stage: "estimate",
      scopeScore: 18.5,
      maxTouchMs: 900_000,
      maxTokensPerRun: 200_000,
      doneMeans: "All child slices verified and merged",
      estimatedTouchMs: 1_500_000,
      estimatedWaitMs: 180_000,
      actualTouchMs: 0,
      actualWaitMs: 0,
      reworkCount: 0,
      bufferColor: "yellow",
      gateStatus: "pending",
      splitChildCount: 0,
      updatedAt: now,
    });
    assert.equal(parentRes.validation.result, "VALID");
    assert.equal(parentRes.readback.workItemId, "wi-parent-1");
    assert.equal(parentRes.edits.type, "edits");

    // 2. decompose-work-item: reject splitChildCount < 2 or > 10
    for (const badCount of [1, 11]) {
      await assert.rejects(
        () =>
          client.decomposeWorkItem({
            parentWorkItem: "wi-parent-1",
            parentWorkItemId: "wi-parent-1",
            splitChildCount: badCount,
            childWorkItemId: `wi-child-bad-${badCount}`,
            drumId: "drum-review",
            issueKey: "AWAI-501",
            title: "Bad split child",
            stage: "queued",
            scopeScore: 4.5,
            maxTouchMs: 600_000,
            maxTokensPerRun: 120_000,
            doneMeans: "Unit tests green",
            estimatedTouchMs: 180_000,
            estimatedWaitMs: 30_000,
            bufferColor: "green",
            updatedAt: now,
          }),
        (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
      );
    }

    // Valid bounded 2-child decomposition
    const child1Res = await client.decomposeWorkItem({
      parentWorkItem: "wi-parent-1",
      parentWorkItemId: "wi-parent-1",
      splitChildCount: 2,
      childWorkItemId: "wi-child-1",
      drumId: "drum-review",
      issueKey: "AWAI-501",
      title: "Bounded slice 1",
      stage: "queued",
      scopeScore: 4.5,
      maxTouchMs: 600_000,
      maxTokensPerRun: 120_000,
      doneMeans: "Slice 1 unit tests and parity pass",
      estimatedTouchMs: 180_000,
      estimatedWaitMs: 30_000,
      bufferColor: "green",
      updatedAt: now,
    });
    assert.equal(child1Res.readback.parent.gateStatus, "split-required");
    assert.equal(child1Res.readback.parent.splitChildCount, 2);
    assert.equal(child1Res.readback.child.parentWorkItemId, "wi-parent-1");

    await client.decomposeWorkItem({
      parentWorkItem: "wi-parent-1",
      parentWorkItemId: "wi-parent-1",
      splitChildCount: 2,
      childWorkItemId: "wi-child-2",
      drumId: "drum-review",
      issueKey: "AWAI-502",
      title: "Bounded slice 2",
      stage: "queued",
      scopeScore: 5.0,
      maxTouchMs: 600_000,
      maxTokensPerRun: 120_000,
      doneMeans: "Slice 2 unit tests pass",
      estimatedTouchMs: 200_000,
      estimatedWaitMs: 35_000,
      bufferColor: "green",
      updatedAt: now,
    });

    // 3. admit-and-route-work-run: fail-closed negative controls
    // Stopped worker
    await assert.rejects(
      () =>
        client.admitAndRouteWorkRun({
          workItem: "wi-child-1",
          workerProfile: "worker-stopped",
          node: "node-m4-a",
          rail: "rail-murakumo-a",
          drum: "drum-review",
          runId: "run-denied-1",
          decisionId: "dec-denied-1",
          workItemId: "wi-child-1",
          workerProfileId: "worker-stopped",
          nodeId: "node-m4-a",
          railId: "rail-murakumo-a",
          stage: "implement",
          maxTurns: 40,
          runBudgetSeconds: 900,
          expectedDelayMs: 1220,
          queueWaitMs: 120,
          touchMs: 850,
          reworkPenaltyMs: 250,
          cacheColdPenaltyMs: 0,
          prunedCandidates: 1,
          fallbackUsed: false,
          startedAt: now,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // Sub-floor expectedDelayMs (< 0.01)
    await assert.rejects(
      () =>
        client.admitAndRouteWorkRun({
          workItem: "wi-child-1",
          workerProfile: "worker-muse-1",
          node: "node-m4-a",
          rail: "rail-murakumo-a",
          drum: "drum-review",
          runId: "run-denied-2",
          decisionId: "dec-denied-2",
          workItemId: "wi-child-1",
          workerProfileId: "worker-muse-1",
          nodeId: "node-m4-a",
          railId: "rail-murakumo-a",
          stage: "implement",
          maxTurns: 40,
          runBudgetSeconds: 900,
          expectedDelayMs: 0.001,
          queueWaitMs: 0,
          touchMs: 0,
          reworkPenaltyMs: 0,
          cacheColdPenaltyMs: 0,
          prunedCandidates: 0,
          fallbackUsed: false,
          startedAt: now,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // Valid admission -> creates ExecutionRun + RoutingDecision atomically
    const admitRes = await client.admitAndRouteWorkRun({
      workItem: "wi-child-1",
      workerProfile: "worker-muse-1",
      node: "node-m4-a",
      rail: "rail-murakumo-a",
      drum: "drum-review",
      runId: "run-001",
      decisionId: "dec-001",
      workItemId: "wi-child-1",
      workerProfileId: "worker-muse-1",
      nodeId: "node-m4-a",
      railId: "rail-murakumo-a",
      stage: "implement",
      maxTurns: 40,
      runBudgetSeconds: 900,
      expectedDelayMs: Math.max(MIN_EDGE_WEIGHT, 120 + 850 + 0.05 * (1000 + 4000)),
      queueWaitMs: 120,
      touchMs: 850,
      reworkPenaltyMs: 250,
      cacheColdPenaltyMs: 0,
      prunedCandidates: 1,
      fallbackUsed: false,
      startedAt: now,
    });
    assert.equal(admitRes.readback.run.runId, "run-001");
    assert.equal(admitRes.readback.decision.decisionId, "dec-001");
    assert.equal(admitRes.edits.type, "edits");
    assert.equal(admitRes.edits.addedObjects?.length, 2);

    // 4. record-stage-transition: wrong fromStage refused by transition guard
    await assert.rejects(
      () =>
        client.recordStageTransition({
          workItem: "wi-child-1",
          executionRun: "run-001",
          transitionId: "tr-bad-guard",
          workItemId: "wi-child-1",
          runId: "run-001",
          fromStage: "review", // current stage is "queued"!
          toStage: "done",
          spanKind: "touch",
          durationMs: 500,
          actualTouchMs: 500,
          actualWaitMs: 0,
          reason: "illegal jump",
          recordedAt: later,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // Valid transition queued -> implement (wait span) then implement -> review (touch span)
    const tr1 = await client.recordStageTransition({
      workItem: "wi-child-1",
      executionRun: "run-001",
      transitionId: "tr-001",
      workItemId: "wi-child-1",
      runId: "run-001",
      fromStage: "queued",
      toStage: "implement",
      spanKind: "wait",
      durationMs: 12_000,
      actualTouchMs: 0,
      actualWaitMs: 12_000,
      reason: "dispatch-queue-wait",
      recordedAt: later,
    });
    assert.equal(tr1.readback.workItem.stage, "implement");

    const tr2Payload = formatTelemetrySpanToStageTransition(
      {
        event: "stage-span",
        from_stage: "implement",
        to_stage: "review",
        span_kind: "touch",
        duration_ms: 95_000,
        reason: "implementation-complete",
        recorded_at: doneAt,
      },
      {
        workItemId: "wi-child-1",
        runId: "run-001",
        transitionId: "tr-002",
        currentTouchMs: tr1.readback.workItem.actualTouchMs ?? 0,
        currentWaitMs: tr1.readback.workItem.actualWaitMs ?? 0,
        recordedAt: doneAt,
      },
    );
    const tr2 = await client.recordStageTransition(tr2Payload);
    assert.equal(tr2.readback.workItem.stage, "review");
    assert.equal(tr2.readback.workItem.actualTouchMs, 95_000);
    assert.equal(tr2.readback.workItem.actualWaitMs, 12_000);

    // 5. complete-execution-run: "no receipt, no progress" enforced!
    await assert.rejects(
      () =>
        client.completeExecutionRun({
          objectToModifyParameter: "run-001",
          status: "completed",
          exitReason: "completed",
          hasReceipt: false,
          receiptSha256: "",
          turnsUsed: 6,
          touchMs: 95_000,
          waitMs: 12_000,
          tokensUsed: 14_200,
          completedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    const completedRun = await client.completeExecutionRun({
      objectToModifyParameter: "run-001",
      status: "completed",
      exitReason: "completed",
      hasReceipt: true,
      receiptSha256: "a".repeat(64),
      turnsUsed: 6,
      touchMs: 95_000,
      waitMs: 12_000,
      tokensUsed: 14_200,
      completedAt: doneAt,
    });
    assert.equal(completedRun.readback.status, "completed");
    assert.equal(completedRun.readback.hasReceipt, true);

    // Re-completing an already completed run is refused by transition guard
    await assert.rejects(
      () =>
        client.completeExecutionRun({
          objectToModifyParameter: "run-001",
          status: "failed",
          exitReason: "late-failure",
          hasReceipt: false,
          receiptSha256: "",
          turnsUsed: 7,
          touchMs: 96_000,
          waitMs: 12_000,
          tokensUsed: 15_000,
          completedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // 6. update-rail-and-node-telemetry: open breaker + pressureLevel 4 -> blocks new admission!
    const telRes = await client.updateRailAndNodeTelemetry({
      rail: "rail-murakumo-a",
      node: "node-m4-a",
      railQueueWaitMs: 5000,
      railTouchMs: 2500,
      errorReworkProb: 0.4,
      retryBackoffMs: 2000,
      reworkMs: 8000,
      breakerOpen: true,
      railRopeReleaseOpen: true,
      railStopped: false,
      nodeActiveRuns: 4,
      nodePressureLevel: 4,
      nodeQueueWaitMs: 4500,
      bundleCacheWarm: true,
      nodeRopeReleaseOpen: true,
      nodeStopped: false,
      updatedAt: doneAt,
    });
    assert.equal(telRes.readback.rail.breakerOpen, true);
    assert.equal(telRes.readback.node.pressureLevel, 4);

    // Admission onto degraded node/rail now fails closed
    await assert.rejects(
      () =>
        client.admitAndRouteWorkRun({
          workItem: "wi-child-2",
          workerProfile: "worker-muse-1",
          node: "node-m4-a",
          rail: "rail-murakumo-a",
          drum: "drum-review",
          runId: "run-002-blocked",
          decisionId: "dec-002-blocked",
          workItemId: "wi-child-2",
          workerProfileId: "worker-muse-1",
          nodeId: "node-m4-a",
          railId: "rail-murakumo-a",
          stage: "implement",
          maxTurns: 40,
          runBudgetSeconds: 900,
          expectedDelayMs: 9000,
          queueWaitMs: 5000,
          touchMs: 2500,
          reworkPenaltyMs: 1500,
          cacheColdPenaltyMs: 0,
          prunedCandidates: 0,
          fallbackUsed: false,
          startedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // 7. rebalance-toc-drum: invalid buffer thresholds refused, valid rebalance succeeds
    await assert.rejects(
      () =>
        client.rebalanceTocDrum({
          objectToModifyParameter: "drum-review",
          wipLimit: 2,
          activeWip: 1,
          ropeReleaseOpen: false,
          bufferGreenPct: 70,
          bufferYellowPct: 50,
          bufferColor: "red",
          approvalBufferZone: "red",
          updatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    const drumRes = await client.rebalanceTocDrum({
      objectToModifyParameter: "drum-review",
      wipLimit: 2,
      activeWip: 1,
      ropeReleaseOpen: false,
      bufferGreenPct: 30,
      bufferYellowPct: 65,
      bufferColor: "yellow",
      approvalBufferZone: "yellow",
      updatedAt: doneAt,
    });
    assert.equal(drumRes.readback.wipLimit, 2);
    assert.equal(drumRes.readback.ropeReleaseOpen, false);

    // Traverse all 10 Directed Links via typed @osdk/client $link!
    const parentObj = await client.objects.WorkItem().fetchOne("wi-parent-1");
    const children = (await parentObj.$link.children.fetchPage()).data;
    assert.deepEqual(
      children.map((c) => c.workItemId).sort(),
      ["wi-child-1", "wi-child-2"],
    );

    const child1Obj = await client.objects.WorkItem().fetchOne("wi-child-1");
    assert.equal((await child1Obj.$link.parentWorkItem.fetchOne()).workItemId, "wi-parent-1");
    assert.equal((await child1Obj.$link.transitions.fetchPage()).data.length, 2);
    assert.equal((await child1Obj.$link.runs.fetchPage()).data.length, 1);
    assert.equal((await child1Obj.$link.routingDecisions.fetchPage()).data.length, 1);
    assert.equal((await child1Obj.$link.drum.fetchOne()).drumId, "drum-review");

    const workerObj = await client.objects.WorkerProfile().fetchOne("worker-muse-1");
    assert.equal((await workerObj.$link.runs.fetchPage()).data.length, 1);

    const nodeObj = await client.objects.ComputeNode().fetchOne("node-m4-a");
    assert.equal((await nodeObj.$link.rails.fetchPage()).data.length, 2);
    assert.equal((await nodeObj.$link.runs.fetchPage()).data.length, 1);

    const railObj = await client.objects.InferenceRail().fetchOne("rail-murakumo-a");
    assert.equal((await railObj.$link.runs.fetchPage()).data.length, 1);
    assert.equal((await railObj.$link.node.fetchOne()).nodeId, "node-m4-a");

    const runObj = await client.objects.ExecutionRun().fetchOne("run-001");
    assert.equal((await runObj.$link.transitions.fetchPage()).data.length, 2);

    const drumObj = await client.objects.TocConstraintDrum().fetchOne("drum-review");
    assert.equal((await drumObj.$link.workItems.fetchPage()).data.length, 3);

    // Verify StageEstimateBaseline query works
    const baselines = (await client.objects.StageEstimateBaseline().fetchPage()).data;
    assert.equal(baselines.length, 1);
    assert.equal(baselines[0].baselineId, "base-implement-muse");

    // -----------------------------------------------------------------------
    // 8..15. Delivery, Zero-.sh Deploy, Worktree GC, PR Autonomy, Org OSDK
    // -----------------------------------------------------------------------
    const deploySha = "b".repeat(64);

    // 8. OrgOsdkAdoptionRecord: external org mithril-lang fails VALIDATE_ONLY
    await assert.rejects(
      () =>
        client.upsertOrgOsdkAdoption({
          repoId: "mithril-lang/mithril",
          org: "mithril-lang",
          hasOntologyMts: false,
          hasOsdkClient: false,
          shellScriptCount: 2,
          osdkDeployReady: false,
          openPrCount: 0,
          localWorktreeCount: 0,
          updatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    const adoptionCreate = await client.upsertOrgOsdkAdoption({
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      hasOntologyMts: true,
      hasOsdkClient: true,
      shellScriptCount: 1,
      osdkDeployReady: false,
      openPrCount: 1,
      localWorktreeCount: 2,
      updatedAt: doneAt,
    });
    assert.equal(adoptionCreate.readback.repoId, "cloud-itonami/itonami-agent");

    // Update existing OrgOsdkAdoptionRecord (exercises update-org-osdk-adoption)
    const adoptionUpdate = await client.upsertOrgOsdkAdoption({
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      hasOntologyMts: true,
      hasOsdkClient: true,
      shellScriptCount: 0,
      osdkDeployReady: true,
      openPrCount: 1,
      localWorktreeCount: 2,
      updatedAt: doneAt,
    });
    assert.equal(adoptionUpdate.readback.shellScriptCount, 0);
    assert.equal(adoptionUpdate.readback.osdkDeployReady, true);

    // 9. DeployPipelineTarget: .sh deploy entrypoint fails VALIDATE_ONLY with zero writes
    await assert.rejects(
      () =>
        client.registerDeployTarget({
          targetId: "deploy-bad-sh",
          displayName: "Bad Shell Deploy",
          repoId: "cloud-itonami/itonami-agent",
          targetOrg: "cloud-itonami",
          targetKind: "cloudflare-workers",
          executorKind: DEPLOY_EXECUTOR_KIND,
          entrypointPath: "scripts/deploy.sh",
          requiredPrechecksJson: JSON.stringify(["pnpm test"]),
          rollbackRef: "v1.0.0",
          authorityTier: "L2-auto",
          enabled: true,
          updatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );
    assert.equal(store.get("DeployPipelineTarget", "deploy-bad-sh"), undefined);

    const deployTarget = await client.registerDeployTarget({
      targetId: "deploy-cf-itonami",
      displayName: "Itonami Agent CF Worker",
      repoId: "cloud-itonami/itonami-agent",
      targetOrg: "cloud-itonami",
      targetKind: "cloudflare-workers",
      executorKind: DEPLOY_EXECUTOR_KIND,
      entrypointPath: "ops/deploy-worker.mts",
      requiredPrechecksJson: JSON.stringify(["pnpm check", "pnpm test"]),
      rollbackRef: "git:c7cd3da",
      liveReadbackEndpoint: "https://itonami.example.invalid/healthz",
      authorityTier: "L2-auto",
      enabled: true,
      updatedAt: doneAt,
    });
    assert.equal(deployTarget.readback.targetId, "deploy-cf-itonami");

    // 10. WorktreeControlRecord: register clean + dirty + active, refuse dirty/active reclaim, enforce cap
    await client.registerWorktreeControl({
      worktreeId: "wt-clean-merged",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      worktreePath: "/wt/clean-merged",
      branchName: "feat/merged-pr",
      state: "clean",
      gcEligibility: "eligible-merged",
      diskKiB: 250_000,
      linkedPrId: "cloud-itonami/itonami-agent#34",
      linkedPrState: "merged",
      worktreeCap: 2,
      lastAction: "register",
      hasUncommittedChanges: false,
      hasActiveSession: false,
      updatedAt: doneAt,
    });
    await client.registerWorktreeControl({
      worktreeId: "wt-dirty-wip",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      worktreePath: "/wt/dirty-wip",
      branchName: "wip/uncommitted",
      state: "dirty",
      gcEligibility: "protected-dirty",
      diskKiB: 400_000,
      linkedPrId: "cloud-itonami/itonami-agent#35",
      linkedPrState: "open",
      worktreeCap: 2,
      lastAction: "register",
      hasUncommittedChanges: true,
      hasActiveSession: false,
      updatedAt: doneAt,
    });

    // Cap enforcement: allocating a 3rd worktree at cap=2 fails closed!
    await assert.rejects(
      () =>
        client.registerWorktreeControl({
          worktreeId: "wt-cap-blocked",
          hostId: "21mbp",
          repoId: "cloud-itonami/itonami-agent",
          org: "cloud-itonami",
          worktreePath: "/wt/cap-blocked",
          branchName: "feat/blocked",
          state: "clean",
          gcEligibility: "protected-active",
          diskKiB: 100_000,
          worktreeCap: 2,
          lastAction: "allocate",
          hasUncommittedChanges: false,
          hasActiveSession: true,
          updatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "worktree-cap-exceeded",
    );

    // Dirty worktree reclaim fails VALIDATE_ONLY at Foundry v2 with zero writes!
    await assert.rejects(
      () =>
        client.recordWorktreeAction({
          objectToModifyParameter: "wt-dirty-wip",
          state: "reclaimed",
          gcEligibility: "reclaimed",
          diskKiB: 0,
          linkedPrId: "cloud-itonami/itonami-agent#35",
          linkedPrState: "open",
          worktreeCap: 2,
          lastAction: "reclaim",
          hasUncommittedChanges: false,
          hasActiveSession: false,
          updatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );
    assert.equal((await client.objects.WorktreeControlRecord().fetchOne("wt-dirty-wip")).state, "dirty");

    // 11. PrGovernancePolicyRun: reject requiresHumanDecision=true & external-org mutation fail-closed
    await assert.rejects(
      () =>
        client.evaluatePrAutonomy({
          policyRunId: "prpol-human-bad",
          prId: "cloud-itonami/itonami-agent#35",
          repoId: "cloud-itonami/itonami-agent",
          org: "cloud-itonami",
          prNumber: 35,
          policyVersion: PR_POLICY_VERSION,
          matchedRule: "P10",
          disposition: "auto-merge",
          requiresHumanDecision: true,
          scopeExcluded: false,
          mutationRequested: true,
          isDraft: false,
          ciStatus: "passing",
          mergeable: true,
          hasMergeConflicts: false,
          reviewState: "approved",
          hasSafetyViolation: false,
          isEditorialSensitive: false,
          waitingOnUpstream: false,
          rationale: "Must reject human escalation",
          evaluatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    await assert.rejects(
      () =>
        client.evaluatePrAutonomy({
          policyRunId: "prpol-ext-bad",
          prId: "mithril-lang/mithril#77",
          repoId: "mithril-lang/mithril",
          org: "mithril-lang",
          prNumber: 77,
          policyVersion: PR_POLICY_VERSION,
          matchedRule: "P10",
          disposition: "auto-merge",
          requiresHumanDecision: false,
          scopeExcluded: false,
          mutationRequested: true,
          isDraft: false,
          ciStatus: "passing",
          mergeable: true,
          hasMergeConflicts: false,
          reviewState: "approved",
          hasSafetyViolation: false,
          isEditorialSensitive: false,
          waitingOnUpstream: false,
          rationale: "External org mutation must fail closed",
          evaluatedAt: doneAt,
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // 12. Ordered Deploy Stages + Full Autonomous Stage Progression via advanceEngineeringLifecycle:
    //     implement -> verify -> pr-merge -> deploy (precheck/build/verify/deploy) -> live-readback -> worktree-gc
    const stepImplement = await advanceEngineeringLifecycle({
      workItemId: "wi-child-1",
      repoId: "cloud-itonami/itonami-agent",
      requestedStage: "implement",
      touchMs: 3_000,
      waitMs: 500,
      nowIso: doneAt,
      client,
    });
    assert.equal(stepImplement.status, "executed");
    assert.equal(stepImplement.deliveryStage, "implement");
    assert.equal(stepImplement.requiresHumanDecision, false);
    assert.ok(stepImplement.deliveryStageRunResult);

    const stepVerify = await advanceEngineeringLifecycle({
      workItemId: "wi-child-1",
      repoId: "cloud-itonami/itonami-agent",
      previousDeliveryStage: "implement",
      requestedStage: "verify",
      touchMs: 2_000,
      waitMs: 400,
      nowIso: "2026-12-10T12:13:00.000Z",
      client,
    });
    assert.equal(stepVerify.deliveryStage, "verify");

    const stepPrMerge = await advanceEngineeringLifecycle({
      workItemId: "wi-child-1",
      previousDeliveryStage: "verify",
      openPrs: [
        {
          prId: "cloud-itonami/itonami-agent#35",
          repoId: "cloud-itonami/itonami-agent",
          prNumber: 35,
          isDraft: false,
          ciStatus: "passing",
          mergeable: true,
          hasMergeConflicts: false,
          reviewState: "approved",
        },
      ],
      touchMs: 1_200,
      waitMs: 300,
      nowIso: "2026-12-10T12:14:00.000Z",
      client,
    });
    assert.equal(stepPrMerge.deliveryStage, "pr-merge");
    assert.ok(stepPrMerge.osdkActionResult);

    // Execute ordered deploy precheck -> build -> verify before deploy -> live-readback
    const depId = "dep-wave2-001";
    for (const st of [
      { stage: "precheck", prev: "", sha: "", readback: "pending", ts: "2026-12-10T12:15:00.000Z" },
      { stage: "build", prev: "precheck", sha: deploySha, readback: "pending", ts: "2026-12-10T12:15:10.000Z" },
      { stage: "verify", prev: "build", sha: deploySha, readback: "pending", ts: "2026-12-10T12:15:20.000Z" },
    ]) {
      await client.executeDeployStage({
        deployTarget: "deploy-cf-itonami",
        receiptId: `deprec-${st.stage}`,
        targetId: "deploy-cf-itonami",
        deploymentId: depId,
        workItemId: "wi-child-1",
        stage: st.stage,
        previousStage: st.prev,
        executorKind: DEPLOY_EXECUTOR_KIND,
        entrypointPath: "ops/deploy-worker.mts",
        precheckPassed: true,
        status: "passed",
        touchMs: 1_000,
        waitMs: 200,
        artifactSha256: st.sha,
        liveReadbackStatus: st.readback,
        startedAt: st.ts,
        finishedAt: st.ts,
        actorId: "itonami-agent-autonomous",
        actorKind: "agent",
      });
    }

    // Reject .sh deploy stage execution at Foundry v2 VALIDATE_ONLY
    await assert.rejects(
      () =>
        client.executeDeployStage({
          deployTarget: "deploy-cf-itonami",
          receiptId: "deprec-bad-sh",
          targetId: "deploy-cf-itonami",
          deploymentId: depId,
          workItemId: "wi-child-1",
          stage: "deploy",
          previousStage: "verify",
          executorKind: DEPLOY_EXECUTOR_KIND,
          entrypointPath: "scripts/deploy.sh",
          precheckPassed: true,
          status: "passed",
          touchMs: 100,
          waitMs: 50,
          artifactSha256: deploySha,
          liveReadbackStatus: "pending",
          startedAt: "2026-12-10T12:15:25.000Z",
          finishedAt: "2026-12-10T12:15:25.000Z",
          actorId: "itonami-agent-autonomous",
          actorKind: "agent",
        }),
      (err: unknown) => err instanceof TocControlFailure && err.code === "action-validation-refused",
    );

    // Advance deploy -> live-readback -> worktree-gc via advanceEngineeringLifecycle
    const stepDeploy = await advanceEngineeringLifecycle({
      workItemId: "wi-child-1",
      previousDeliveryStage: "pr-merge",
      pendingDeploys: [
        {
          targetId: "deploy-cf-itonami",
          repoId: "cloud-itonami/itonami-agent",
          org: "cloud-itonami",
          targetKind: "cloudflare-workers",
          executorKind: DEPLOY_EXECUTOR_KIND,
          entrypointPath: "ops/deploy-worker.mts",
          deploymentId: depId,
          nextStage: "deploy",
          previousStage: "verify",
          precheckPassed: true,
          artifactSha256: deploySha,
          liveReadbackStatus: "pending",
        },
      ],
      touchMs: 2_500,
      waitMs: 500,
      nowIso: "2026-12-10T12:16:00.000Z",
      client,
    });
    assert.equal(stepDeploy.deliveryStage, "deploy");

    const stepLiveReadback = await advanceEngineeringLifecycle({
      workItemId: "wi-child-1",
      previousDeliveryStage: "deploy",
      pendingDeploys: [
        {
          targetId: "deploy-cf-itonami",
          repoId: "cloud-itonami/itonami-agent",
          org: "cloud-itonami",
          targetKind: "cloudflare-workers",
          executorKind: DEPLOY_EXECUTOR_KIND,
          entrypointPath: "ops/deploy-worker.mts",
          deploymentId: depId,
          nextStage: "live-readback",
          previousStage: "deploy",
          precheckPassed: true,
          artifactSha256: deploySha,
          liveReadbackStatus: "healthy",
        },
      ],
      touchMs: 1_000,
      waitMs: 250,
      nowIso: "2026-12-10T12:17:00.000Z",
      client,
    });
    assert.equal(stepLiveReadback.deliveryStage, "live-readback");

    const stepWorktreeGc = await advanceEngineeringLifecycle({
      workItemId: "wi-child-1",
      previousDeliveryStage: "live-readback",
      hostId: "21mbp",
      worktreeCap: 1,
      worktrees: [
        {
          worktreeId: "wt-clean-merged",
          hostId: "21mbp",
          repoId: "cloud-itonami/itonami-agent",
          org: "cloud-itonami",
          worktreePath: "/wt/clean-merged",
          branchName: "feat/merged-pr",
          state: "clean",
          gcEligibility: "eligible-merged",
          diskKiB: 250_000,
          linkedPrId: "cloud-itonami/itonami-agent#34",
          linkedPrState: "merged",
          worktreeCap: 1,
        },
        {
          worktreeId: "wt-dirty-wip",
          hostId: "21mbp",
          repoId: "cloud-itonami/itonami-agent",
          org: "cloud-itonami",
          worktreePath: "/wt/dirty-wip",
          branchName: "wip/uncommitted",
          state: "dirty",
          gcEligibility: "protected-dirty",
          diskKiB: 400_000,
          linkedPrId: "cloud-itonami/itonami-agent#35",
          linkedPrState: "open",
          worktreeCap: 1,
          hasUncommittedChanges: true,
        },
      ],
      touchMs: 600,
      waitMs: 100,
      nowIso: "2026-12-10T12:18:00.000Z",
      client,
    });
    assert.equal(stepWorktreeGc.deliveryStage, "worktree-gc");
    assert.equal((await client.objects.WorktreeControlRecord().fetchOne("wt-clean-merged")).state, "reclaimed");

    // Traverse the 4 new Directed Links via typed @osdk/client $link (all 14 links verified!)
    const targetObj = await client.objects.DeployPipelineTarget().fetchOne("deploy-cf-itonami");
    const targetReceipts = (await targetObj.$link.receipts.fetchPage()).data;
    assert.equal(targetReceipts.length, 5);
    assert.equal((await targetReceipts[0].$link.deployTarget.fetchOne()).targetId, "deploy-cf-itonami");

    const wiDeliveryRuns = (await child1Obj.$link.deliveryStageRuns.fetchPage()).data;
    assert.equal(wiDeliveryRuns.length, 6);
    assert.equal((await wiDeliveryRuns[0].$link.workItem.fetchOne()).workItemId, "wi-child-1");

    const wiDeployReceipts = (await child1Obj.$link.deployReceipts.fetchPage()).data;
    assert.equal(wiDeployReceipts.length, 5);

    const adoptionObj = await client.objects.OrgOsdkAdoptionRecord().fetchOne("cloud-itonami/itonami-agent");
    const repoWorktrees = (await adoptionObj.$link.worktrees.fetchPage()).data;
    assert.equal(repoWorktrees.length, 2);
    assert.equal((await repoWorktrees[0].$link.repoAdoption.fetchOne()).repoId, "cloud-itonami/itonami-agent");

    // Verify every executed action went through VALIDATE_ONLY -> VALIDATE_AND_EXECUTE (returnEdits: "ALL")
    const executed = client.transportState.executedActions;
    const executeSteps = executed.filter((e) => e.mode === "VALIDATE_AND_EXECUTE");
    assert.ok(executeSteps.length >= 25);
    for (const step of executeSteps) {
      assert.equal(step.returnEdits, "ALL");
    }
    for (const actionName of Object.values(ACTIONS)) {
      assert.ok(
        executeSteps.some((e) => e.action === actionName),
        `Expected ${actionName} to execute via two-phase VALIDATE_ONLY -> VALIDATE_AND_EXECUTE`,
      );
    }
  } finally {
    await server.close();
  }

  // Persistence check after restart
  const restarted = await startOsdkServer(serverOpts);
  try {
    const clientAfterRestart = createTocControlClient({ url: restarted.url, token });
    const run = await clientAfterRestart.objects.ExecutionRun().fetchOne("run-001");
    assert.equal(run.status, "completed");
    assert.equal(run.hasReceipt, true);
    const wi = await clientAfterRestart.objects.WorkItem().fetchOne("wi-child-1");
    assert.equal(wi.stage, "review");
    assert.equal(wi.actualTouchMs, 95_000);
    assert.equal(wi.actualWaitMs, 12_000);
    const persistedWt = await clientAfterRestart.objects.WorktreeControlRecord().fetchOne("wt-clean-merged");
    assert.equal(persistedWt.state, "reclaimed");
    const persistedTarget = await clientAfterRestart.objects.DeployPipelineTarget().fetchOne("deploy-cf-itonami");
    assert.equal(persistedTarget.executorKind, DEPLOY_EXECUTOR_KIND);
    const persistedAdoption = await clientAfterRestart.objects.OrgOsdkAdoptionRecord().fetchOne("cloud-itonami/itonami-agent");
    assert.equal(persistedAdoption.osdkDeployReady, true);
  } finally {
    await restarted.close();
  }

  const evidence = {
    ontologyId,
    ontologyRid,
    yataverseHead,
    objectTypes: Object.keys(model.objectTypes).length,
    links: distinctLinkIds.size,
    actions: Object.keys(model.actionTypes).length,
    totalRequests: requests.length,
    persistedAfterRestart: true,
  };
  await writeFile(join(scratch, "evidence.json"), JSON.stringify(evidence, null, 2) + "\n");
});
