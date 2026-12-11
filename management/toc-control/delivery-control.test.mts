import assert from "node:assert/strict";
import test from "node:test";
import { TocControlFailure } from "./client.mts";
import { runTocControlCli } from "./cli.mts";
import {
  DEPLOY_EXECUTOR_KIND,
  PR_POLICY_VERSION,
  computeOrgOsdkMigrationPlan,
  evaluatePrAutonomyPolicy,
  evaluateWorktreeGcPlan,
  isForbiddenShellScriptPath,
  isOwnedOrg,
  planNextEngineeringStep,
  validateDeployStageTransition,
  validateOsdkDeployExecutor,
  validateWorktreeAllocationCap,
  validateWorktreeReclaim,
  type OrgOsdkAdoptionInput,
  type PendingDeployInput,
  type PrGovernanceInput,
  type WorktreeSnapshotInput,
} from "./delivery-control.mts";
import {
  advanceEngineeringLifecycle,
  computeFlowEfficiency,
  type LifecycleTelemetryRecord,
} from "./lifecycle-controller.mts";

const SHA_A = "a".repeat(64);
const NOW = "2026-12-11T03:30:00.000Z";

test("zero-.sh deploy validator fails closed on .sh/.mjs/shell commands and accepts .ts/.mts", () => {
  for (const bad of [
    "scripts/deploy.sh",
    "ops/release.bash",
    "tools/run.zsh",
    "scripts/deploy.mjs",
    "scripts/deploy.cjs",
    "bash deploy-worker.ts",
    "/bin/sh -c deploy",
    "#!/usr/bin/env bash",
  ]) {
    assert.equal(isForbiddenShellScriptPath(bad), true, `Expected forbidden path: ${bad}`);
    const check = validateOsdkDeployExecutor(DEPLOY_EXECUTOR_KIND, bad);
    assert.equal(check.ok, false);
    assert.equal(check.code, "SHELL_SCRIPT_FORBIDDEN");
  }

  const badExec = validateOsdkDeployExecutor("shell-script", "ops/deploy.mts");
  assert.equal(badExec.ok, false);
  assert.equal(badExec.code, "SHELL_EXECUTOR_FORBIDDEN");

  const emptyEntry = validateOsdkDeployExecutor(DEPLOY_EXECUTOR_KIND, "   ");
  assert.equal(emptyEntry.ok, false);
  assert.equal(emptyEntry.code, "EMPTY_DEPLOY_ENTRYPOINT");

  const okTs = validateOsdkDeployExecutor(DEPLOY_EXECUTOR_KIND, "ops/deploy-worker.ts");
  assert.equal(okTs.ok, true);
  assert.equal(okTs.code, "OK");

  const okMts = validateOsdkDeployExecutor(DEPLOY_EXECUTOR_KIND, "management/toc-control/cli.mts");
  assert.equal(okMts.ok, true);
  assert.equal(okMts.code, "OK");
});

test("ordered deploy stage state machine enforces precheck -> build -> verify -> deploy -> live-readback -> completed", () => {
  // Reject skipping directly to deploy without precheck/build/verify
  const outOfOrder = validateDeployStageTransition({
    stage: "deploy",
    previousStage: "precheck",
    executorKind: DEPLOY_EXECUTOR_KIND,
    entrypointPath: "ops/deploy.mts",
    precheckPassed: true,
    status: "passed",
    liveReadbackStatus: "pending",
    artifactSha256: SHA_A,
    existingReceipts: [{ stage: "precheck", status: "passed", precheckPassed: true }],
  });
  assert.equal(outOfOrder.ok, false);
  assert.equal(outOfOrder.code, "DEPLOY_STAGE_OUT_OF_ORDER");

  // Reject missing artifact SHA-256 on build/deploy/live-readback/completed
  const missingSha = validateDeployStageTransition({
    stage: "build",
    previousStage: "precheck",
    executorKind: DEPLOY_EXECUTOR_KIND,
    entrypointPath: "ops/deploy.mts",
    precheckPassed: true,
    status: "passed",
    liveReadbackStatus: "pending",
    artifactSha256: "",
    existingReceipts: [{ stage: "precheck", status: "passed", precheckPassed: true }],
  });
  assert.equal(missingSha.ok, false);
  assert.equal(missingSha.code, "ARTIFACT_SHA256_REQUIRED");

  // Reject completion when liveReadbackStatus is degraded/pending
  const unhealthyComplete = validateDeployStageTransition({
    stage: "completed",
    previousStage: "live-readback",
    executorKind: DEPLOY_EXECUTOR_KIND,
    entrypointPath: "ops/deploy.mts",
    precheckPassed: true,
    status: "passed",
    liveReadbackStatus: "degraded",
    artifactSha256: SHA_A,
    existingReceipts: [
      { stage: "precheck", status: "passed", precheckPassed: true },
      { stage: "live-readback", status: "passed", precheckPassed: true },
    ],
  });
  assert.equal(unhealthyComplete.ok, false);
  assert.equal(unhealthyComplete.code, "DEPLOY_LIVE_READBACK_UNHEALTHY");

  // Reject .sh deploy stage
  const shDeploy = validateDeployStageTransition({
    stage: "precheck",
    previousStage: "",
    executorKind: DEPLOY_EXECUTOR_KIND,
    entrypointPath: "scripts/deploy.sh",
    precheckPassed: true,
    status: "passed",
    liveReadbackStatus: "pending",
  });
  assert.equal(shDeploy.ok, false);
  assert.equal(shDeploy.code, "SHELL_SCRIPT_FORBIDDEN");

  // Valid full ordered progression
  const receipts: Array<{ stage: string; status: string; precheckPassed: boolean }> = [];
  const sequence: Array<{
    stage: "precheck" | "build" | "verify" | "deploy" | "live-readback" | "completed";
    prev: string;
    sha?: string;
    readback: "pending" | "healthy";
  }> = [
    { stage: "precheck", prev: "", readback: "pending" },
    { stage: "build", prev: "precheck", sha: SHA_A, readback: "pending" },
    { stage: "verify", prev: "build", sha: SHA_A, readback: "pending" },
    { stage: "deploy", prev: "verify", sha: SHA_A, readback: "pending" },
    { stage: "live-readback", prev: "deploy", sha: SHA_A, readback: "healthy" },
    { stage: "completed", prev: "live-readback", sha: SHA_A, readback: "healthy" },
  ];
  for (const step of sequence) {
    const res = validateDeployStageTransition({
      stage: step.stage,
      previousStage: step.prev,
      executorKind: DEPLOY_EXECUTOR_KIND,
      entrypointPath: "ops/deploy-worker.mts",
      precheckPassed: true,
      status: "passed",
      liveReadbackStatus: step.readback,
      artifactSha256: step.sha,
      existingReceipts: receipts,
    });
    assert.equal(res.ok, true, `Expected stage ${step.stage} to pass: ${res.reasons.join("; ")}`);
    receipts.push({ stage: step.stage, status: "passed", precheckPassed: true });
  }
});

test("worktree GC refuses dirty/active/protected reclaim and enforces TOC worktree cap before new allocation", () => {
  const worktrees: WorktreeSnapshotInput[] = [
    {
      worktreeId: "wt-dirty",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      worktreePath: "/wt/dirty",
      branchName: "wip/dirty",
      state: "dirty",
      gcEligibility: "protected-dirty",
      diskKiB: 900_000,
      worktreeCap: 3,
      hasUncommittedChanges: true,
      hasActiveSession: false,
    },
    {
      worktreeId: "wt-active",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      worktreePath: "/wt/active",
      branchName: "feat/active",
      state: "active",
      gcEligibility: "protected-active",
      diskKiB: 800_000,
      worktreeCap: 3,
      hasUncommittedChanges: false,
      hasActiveSession: true,
    },
    {
      worktreeId: "wt-merged-big",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-lib",
      org: "cloud-itonami",
      worktreePath: "/wt/merged-big",
      branchName: "feat/pr-18",
      state: "clean",
      gcEligibility: "eligible-merged",
      diskKiB: 450_000,
      linkedPrId: "cloud-itonami/itonami-lib#18",
      linkedPrState: "merged",
      worktreeCap: 3,
      hasUncommittedChanges: false,
      hasActiveSession: false,
    },
    {
      worktreeId: "wt-stale-small",
      hostId: "21mbp",
      repoId: "network-awai/app-itonami-yataverse",
      org: "network-awai",
      worktreePath: "/wt/stale-small",
      branchName: "old/stale",
      state: "clean",
      gcEligibility: "eligible-stale",
      diskKiB: 100_000,
      worktreeCap: 3,
      hasUncommittedChanges: false,
      hasActiveSession: false,
    },
  ];

  // Fail-closed reclaim checks on dirty & active worktrees
  assert.equal(validateWorktreeReclaim(worktrees[0]).ok, false);
  assert.equal(validateWorktreeReclaim(worktrees[0]).code, "WORKTREE_RECLAIM_FORBIDDEN");
  assert.equal(validateWorktreeReclaim(worktrees[1]).ok, false);
  assert.equal(validateWorktreeReclaim(worktrees[1]).code, "WORKTREE_RECLAIM_FORBIDDEN");
  assert.equal(validateWorktreeReclaim(worktrees[2]).ok, true);

  // Allocation cap check refuses creating new worktree when 4/3 active
  const allocBlocked = validateWorktreeAllocationCap(worktrees, { hostId: "21mbp", worktreeCap: 3 });
  assert.equal(allocBlocked.ok, false);
  assert.equal(allocBlocked.code, "WORKTREE_CAP_EXCEEDED");

  // GC evaluation protects dirty & active and ranks eligible-merged before eligible-stale
  const gc = evaluateWorktreeGcPlan(worktrees, { hostId: "21mbp", worktreeCap: 3 });
  assert.equal(gc.capExceeded, true);
  assert.equal(gc.overCapBy, 1);
  assert.deepEqual(gc.protectedWorktreeIds, ["wt-active", "wt-dirty"]);
  assert.deepEqual(
    gc.candidates.map((c) => c.worktreeId),
    ["wt-merged-big", "wt-stale-small"],
  );
  assert.equal(gc.recommendedReclaimIds[0], "wt-merged-big");
});

test("autonomous-pr-policy-v1 (P0..P10) enforces ScopeExclusionPolicy fail-closed and requiresHumanDecision=false", () => {
  assert.equal(isOwnedOrg("cloud-itonami"), true);
  assert.equal(isOwnedOrg("network-awai"), true);
  assert.equal(isOwnedOrg("mithril-lang"), false);

  const cases: Array<{ name: string; input: PrGovernanceInput; rule: string; disposition: string; mutation: boolean; excluded: boolean }> = [
    {
      name: "P0 external org mithril-lang denied fail-closed",
      input: {
        prId: "mithril-lang/mithril#99",
        repoId: "mithril-lang/mithril",
        isDraft: false,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
      },
      rule: "P0",
      disposition: "deny-external",
      mutation: false,
      excluded: true,
    },
    {
      name: "P1 safety violation auto-hold",
      input: {
        prId: "cloud-itonami/itonami-agent#40",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
        hasSecretLeak: true,
      },
      rule: "P1",
      disposition: "auto-hold-safety",
      mutation: false,
      excluded: false,
    },
    {
      name: "P2 editorial hold",
      input: {
        prId: "cloud-itonami/itonami-agent#41",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
        isEditorialSensitive: true,
      },
      rule: "P2",
      disposition: "auto-hold-editorial",
      mutation: false,
      excluded: false,
    },
    {
      name: "P3 upstream wait",
      input: {
        prId: "cloud-itonami/itonami-agent#42",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
        waitingOnUpstream: true,
      },
      rule: "P3",
      disposition: "auto-wait-upstream",
      mutation: false,
      excluded: false,
    },
    {
      name: "P4 merge conflict auto-remediate",
      input: {
        prId: "cloud-itonami/itonami-agent#43",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "passing",
        mergeable: false,
        hasMergeConflicts: true,
        reviewState: "approved",
      },
      rule: "P4",
      disposition: "auto-remediate",
      mutation: true,
      excluded: false,
    },
    {
      name: "P5 failing CI auto-remediate",
      input: {
        prId: "cloud-itonami/itonami-agent#44",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "failing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
      },
      rule: "P5",
      disposition: "auto-remediate",
      mutation: true,
      excluded: false,
    },
    {
      name: "P6 changes requested auto-remediate",
      input: {
        prId: "cloud-itonami/itonami-agent#45",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "changes-requested",
      },
      rule: "P6",
      disposition: "auto-remediate",
      mutation: true,
      excluded: false,
    },
    {
      name: "P7 pending CI auto-wait",
      input: {
        prId: "cloud-itonami/itonami-agent#46",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "running",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
      },
      rule: "P7",
      disposition: "auto-wait-ci",
      mutation: false,
      excluded: false,
    },
    {
      name: "P8 green draft auto-undraft-and-merge",
      input: {
        prId: "network-awai/app-itonami-yataverse#47",
        repoId: "network-awai/app-itonami-yataverse",
        isDraft: true,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
      },
      rule: "P8",
      disposition: "auto-undraft-and-merge",
      mutation: true,
      excluded: false,
    },
    {
      name: "P9 unready draft auto-remediate",
      input: {
        prId: "network-awai/app-itonami-yataverse#48",
        repoId: "network-awai/app-itonami-yataverse",
        isDraft: true,
        ciStatus: "unknown",
        mergeable: false,
        hasMergeConflicts: false,
        reviewState: "none",
      },
      rule: "P9",
      disposition: "auto-remediate",
      mutation: true,
      excluded: false,
    },
    {
      name: "P10 green mergeable owned PR auto-merge",
      input: {
        prId: "cloud-itonami/itonami-agent#35",
        repoId: "cloud-itonami/itonami-agent",
        isDraft: false,
        ciStatus: "passing",
        mergeable: true,
        hasMergeConflicts: false,
        reviewState: "approved",
      },
      rule: "P10",
      disposition: "auto-merge",
      mutation: true,
      excluded: false,
    },
  ];

  for (const c of cases) {
    const res = evaluatePrAutonomyPolicy(c.input);
    assert.equal(res.policyVersion, PR_POLICY_VERSION, c.name);
    assert.equal(res.requiresHumanDecision, false, c.name);
    assert.equal(res.matchedRule, c.rule, c.name);
    assert.equal(res.disposition, c.disposition, c.name);
    assert.equal(res.mutationAllowed, c.mutation, c.name);
    assert.equal(res.scopeExcluded, c.excluded, c.name);
  }
});

test("TOC constraint prioritization: worktree cap > failing CI > zero-.sh deploy > mergeable PR > OSDK migration backlog", () => {
  const worktreesOverCap: WorktreeSnapshotInput[] = [
    {
      worktreeId: "wt-clean-1",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      worktreePath: "/wt/1",
      branchName: "feat/old-merged",
      state: "clean",
      gcEligibility: "eligible-merged",
      diskKiB: 500_000,
      linkedPrState: "merged",
      worktreeCap: 1,
    },
    {
      worktreeId: "wt-dirty-2",
      hostId: "21mbp",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      worktreePath: "/wt/2",
      branchName: "wip/active",
      state: "dirty",
      gcEligibility: "protected-dirty",
      diskKiB: 900_000,
      worktreeCap: 1,
      hasUncommittedChanges: true,
    },
  ];

  const openPrs: PrGovernanceInput[] = [
    {
      prId: "mithril-lang/mithril#777",
      repoId: "mithril-lang/mithril",
      isDraft: false,
      ciStatus: "passing",
      mergeable: true,
      hasMergeConflicts: false,
      reviewState: "approved",
    },
    {
      prId: "cloud-itonami/itonami-agent#35",
      repoId: "cloud-itonami/itonami-agent",
      isDraft: false,
      ciStatus: "passing",
      mergeable: true,
      hasMergeConflicts: false,
      reviewState: "approved",
    },
  ];

  const pendingDeploys: PendingDeployInput[] = [
    {
      targetId: "bad-shell-deploy",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      targetKind: "cloudflare-workers",
      executorKind: "osdk-typescript",
      entrypointPath: "scripts/deploy.sh",
      nextStage: "deploy",
      precheckPassed: true,
    },
    {
      targetId: "cf-worker-itonami",
      repoId: "cloud-itonami/itonami-agent",
      org: "cloud-itonami",
      targetKind: "cloudflare-workers",
      executorKind: DEPLOY_EXECUTOR_KIND,
      entrypointPath: "ops/deploy-worker.mts",
      nextStage: "live-readback",
      previousStage: "deploy",
      precheckPassed: true,
      artifactSha256: SHA_A,
      liveReadbackStatus: "healthy",
    },
  ];

  const osdkAdoption: OrgOsdkAdoptionInput[] = [
    {
      repoId: "cloud-itonami/legacy-repo",
      org: "cloud-itonami",
      hasOntologyMts: false,
      hasOsdkClient: false,
      shellScriptCount: 3,
      osdkDeployReady: false,
      openPrCount: 1,
      localWorktreeCount: 1,
    },
    {
      repoId: "network-awai/fast-win",
      org: "network-awai",
      hasOntologyMts: true,
      hasOsdkClient: true,
      shellScriptCount: 0,
      osdkDeployReady: false,
      openPrCount: 0,
      localWorktreeCount: 0,
    },
    {
      repoId: "mithril-lang/excluded",
      org: "mithril-lang",
      hasOntologyMts: false,
      hasOsdkClient: false,
      shellScriptCount: 5,
      osdkDeployReady: false,
      openPrCount: 0,
      localWorktreeCount: 0,
    },
  ];

  // 1. With worktree cap breached (2/1), Tier 1 reclaim-worktree beats deploy, mergeable PR, and backlog migration
  const plan1 = planNextEngineeringStep({
    hostId: "21mbp",
    worktreeCap: 1,
    worktrees: worktreesOverCap,
    openPrs,
    pendingDeploys,
    osdkAdoption,
  });
  assert.equal(plan1.requiresHumanDecision, false);
  assert.equal(plan1.activeConstraint, "worktree-cap-breach");
  assert.equal(plan1.nextAction?.kind, "reclaim-worktree");
  assert.equal(plan1.nextAction?.targetId, "wt-clean-1");
  // Fail-closed pruned items include dirty worktree, external PR, .sh deploy, and external repo
  assert.ok(plan1.prunedItems.some((p) => p.id === "wt-dirty-2" && p.reasonCode === "WORKTREE_RECLAIM_FORBIDDEN"));
  assert.ok(plan1.prunedItems.some((p) => p.id === "mithril-lang/mithril#777" && p.reasonCode === "SCOPE_EXCLUSION_EXTERNAL_ORG"));
  assert.ok(plan1.prunedItems.some((p) => p.id === "bad-shell-deploy" && p.reasonCode === "SHELL_SCRIPT_FORBIDDEN"));
  assert.ok(plan1.prunedItems.some((p) => p.id === "mithril-lang/excluded" && p.reasonCode === "SCOPE_EXCLUSION_EXTERNAL_ORG"));

  // 2. Once worktree cap is healthy, ready zero-.sh deploy verification (Tier 3) beats mergeable PR (Tier 4) and backlog (Tier 5)
  const plan2 = planNextEngineeringStep({
    hostId: "21mbp",
    worktreeCap: 50,
    worktrees: worktreesOverCap,
    openPrs,
    pendingDeploys,
    osdkAdoption,
  });
  assert.equal(plan2.activeConstraint, "ready-deploy-verification");
  assert.equal(plan2.nextAction?.kind, "execute-deploy-stage");
  assert.equal(plan2.nextAction?.targetId, "cf-worker-itonami");
  assert.equal(plan2.runnerUpAction?.kind, "merge-pr");
  assert.equal(plan2.runnerUpAction?.targetId, "cloud-itonami/itonami-agent#35");

  // 3. Once deploy finishes, clean PR merge (Tier 4) beats backlog OSDK migration (Tier 5)
  const plan3 = planNextEngineeringStep({
    hostId: "21mbp",
    worktreeCap: 50,
    worktrees: worktreesOverCap,
    openPrs,
    pendingDeploys: [],
    osdkAdoption,
  });
  assert.equal(plan3.activeConstraint, "mergeable-pr");
  assert.equal(plan3.nextAction?.kind, "merge-pr");
  assert.equal(plan3.runnerUpAction?.kind, "migrate-osdk-repo");
  // Dijkstra picks shortest-expected-delay repo (network-awai/fast-win) before cloud-itonami/legacy-repo!
  assert.equal(plan3.runnerUpAction?.repoId, "network-awai/fast-win");

  // 4. Org OSDK Dijkstra migration queue excludes mithril-lang and orders network-awai/fast-win first
  const orgPlan = computeOrgOsdkMigrationPlan(osdkAdoption);
  assert.deepEqual(orgPlan.excludedExternalRepos, ["mithril-lang/excluded"]);
  assert.equal(orgPlan.migrationQueue[0]?.repoId, "network-awai/fast-win");
  assert.equal(orgPlan.migrationQueue[1]?.repoId, "cloud-itonami/legacy-repo");
  assert.ok(orgPlan.migrationQueue[0].expectedMigrationDelayMs < orgPlan.migrationQueue[1].expectedMigrationDelayMs);
});

test("advanceEngineeringLifecycle drives implement -> verify -> pr-merge -> deploy -> live-readback -> worktree-gc with telemetry and rejects forbidden inputs", async () => {
  // Fail-closed on requiresHumanDecision: true
  await assert.rejects(
    () =>
      advanceEngineeringLifecycle({
        workItemId: "wi-1",
        requiresHumanDecision: true,
        nowIso: NOW,
      }),
    (err: unknown) => err instanceof TocControlFailure && err.code === "requires-human-decision-forbidden",
  );

  // Fail-closed on .sh entrypoint
  await assert.rejects(
    () =>
      advanceEngineeringLifecycle({
        workItemId: "wi-1",
        entrypointPath: "scripts/deploy.sh",
        nowIso: NOW,
      }),
    (err: unknown) => err instanceof TocControlFailure && err.code === "shell-executor-forbidden",
  );

  const telemetryLog: LifecycleTelemetryRecord[] = [];
  const onTelemetry = (rec: LifecycleTelemetryRecord) => {
    telemetryLog.push(rec);
  };

  // Stage 1: implement
  const rImplement = await advanceEngineeringLifecycle({
    workItemId: "wi-wave2",
    repoId: "cloud-itonami/itonami-agent",
    requestedStage: "implement",
    touchMs: 4_000,
    waitMs: 1_000,
    nowIso: NOW,
    onTelemetry,
  });
  assert.equal(rImplement.deliveryStage, "implement");
  assert.equal(rImplement.requiresHumanDecision, false);
  assert.equal(rImplement.validationPhase, "VALIDATE_ONLY_PASSED");
  assert.equal(rImplement.telemetry?.flowEfficiency, 0.8);

  // Stage 2: verify
  const rVerify = await advanceEngineeringLifecycle({
    workItemId: "wi-wave2",
    repoId: "cloud-itonami/itonami-agent",
    previousDeliveryStage: "implement",
    requestedStage: "verify",
    touchMs: 3_000,
    waitMs: 1_000,
    nowIso: NOW,
    onTelemetry,
  });
  assert.equal(rVerify.deliveryStage, "verify");
  assert.equal(rVerify.previousDeliveryStage, "implement");

  // Stage 3: pr-merge
  const rPrMerge = await advanceEngineeringLifecycle({
    workItemId: "wi-wave2",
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
    touchMs: 2_000,
    waitMs: 500,
    nowIso: NOW,
    onTelemetry,
  });
  assert.equal(rPrMerge.deliveryStage, "pr-merge");
  assert.equal(rPrMerge.dispatch?.osdkActionApiName, "evaluate-pr-autonomy");

  // Stage 4: deploy
  const rDeploy = await advanceEngineeringLifecycle({
    workItemId: "wi-wave2",
    previousDeliveryStage: "pr-merge",
    pendingDeploys: [
      {
        targetId: "cf-worker-itonami",
        repoId: "cloud-itonami/itonami-agent",
        org: "cloud-itonami",
        targetKind: "cloudflare-workers",
        executorKind: DEPLOY_EXECUTOR_KIND,
        entrypointPath: "ops/deploy-worker.mts",
        nextStage: "deploy",
        previousStage: "verify",
        precheckPassed: true,
        artifactSha256: SHA_A,
      },
    ],
    touchMs: 6_000,
    waitMs: 2_000,
    nowIso: NOW,
    onTelemetry,
  });
  assert.equal(rDeploy.deliveryStage, "deploy");
  assert.equal(rDeploy.dispatch?.osdkActionApiName, "execute-deploy-stage");

  // Stage 5: live-readback
  const rReadback = await advanceEngineeringLifecycle({
    workItemId: "wi-wave2",
    previousDeliveryStage: "deploy",
    pendingDeploys: [
      {
        targetId: "cf-worker-itonami",
        repoId: "cloud-itonami/itonami-agent",
        org: "cloud-itonami",
        targetKind: "cloudflare-workers",
        executorKind: DEPLOY_EXECUTOR_KIND,
        entrypointPath: "ops/deploy-worker.mts",
        nextStage: "live-readback",
        previousStage: "deploy",
        precheckPassed: true,
        artifactSha256: SHA_A,
        liveReadbackStatus: "healthy",
      },
    ],
    touchMs: 1_500,
    waitMs: 500,
    nowIso: NOW,
    onTelemetry,
  });
  assert.equal(rReadback.deliveryStage, "live-readback");

  // Stage 6: worktree-gc
  const rGc = await advanceEngineeringLifecycle({
    workItemId: "wi-wave2",
    previousDeliveryStage: "live-readback",
    hostId: "21mbp",
    worktreeCap: 1,
    worktrees: [
      {
        worktreeId: "wt-merged-35",
        hostId: "21mbp",
        repoId: "cloud-itonami/itonami-agent",
        org: "cloud-itonami",
        worktreePath: "/wt/pr-35",
        branchName: "feat/osdk-delivery-worktree-pr-control",
        state: "clean",
        gcEligibility: "eligible-merged",
        diskKiB: 320_000,
        linkedPrId: "cloud-itonami/itonami-agent#35",
        linkedPrState: "merged",
        worktreeCap: 1,
      },
      {
        worktreeId: "wt-active-main",
        hostId: "21mbp",
        repoId: "cloud-itonami/itonami-agent",
        org: "cloud-itonami",
        worktreePath: "/wt/main",
        branchName: "main",
        state: "active",
        gcEligibility: "protected-primary",
        diskKiB: 400_000,
        worktreeCap: 1,
        hasActiveSession: true,
      },
    ],
    touchMs: 900,
    waitMs: 100,
    nowIso: NOW,
    onTelemetry,
  });
  assert.equal(rGc.deliveryStage, "worktree-gc");
  assert.equal(rGc.dispatch?.targetId, "wt-merged-35");
  assert.deepEqual(
    telemetryLog.map((t) => t.stage),
    ["implement", "verify", "pr-merge", "deploy", "live-readback", "worktree-gc"],
  );
  assert.equal(computeFlowEfficiency(0, 0), null);
});

test("CLI dispatcher hooks expose plan, advance, evaluate-pr, evaluate-worktree-gc, and org-osdk-plan with requiresHumanDecision=false", async () => {
  const prRes = await runTocControlCli([
    "evaluate-pr",
    "--json",
    JSON.stringify({
      prId: "mithril-lang/mithril#1",
      repoId: "mithril-lang/mithril",
      isDraft: false,
      ciStatus: "passing",
      mergeable: true,
      hasMergeConflicts: false,
      reviewState: "approved",
    }),
  ]);
  assert.equal(prRes.exitCode, 0);
  assert.equal((prRes.output as { disposition: string }).disposition, "deny-external");
  assert.equal((prRes.output as { requiresHumanDecision: boolean }).requiresHumanDecision, false);

  const planRes = await runTocControlCli([
    "plan",
    "--json",
    JSON.stringify({
      openPrs: [
        {
          prId: "cloud-itonami/itonami-agent#35",
          repoId: "cloud-itonami/itonami-agent",
          isDraft: false,
          ciStatus: "passing",
          mergeable: true,
          hasMergeConflicts: false,
          reviewState: "approved",
        },
      ],
    }),
  ]);
  assert.equal(planRes.exitCode, 0);
  assert.equal((planRes.output as { activeConstraint: string }).activeConstraint, "mergeable-pr");

  const advRes = await runTocControlCli([
    "advance",
    "--json",
    JSON.stringify({
      workItemId: "wi-cli-1",
      requestedStage: "implement",
      nowIso: NOW,
    }),
  ]);
  assert.equal(advRes.exitCode, 0);
  assert.equal((advRes.output as { deliveryStage: string }).deliveryStage, "implement");
  assert.equal((advRes.output as { requiresHumanDecision: boolean }).requiresHumanDecision, false);

  const badCmd = await runTocControlCli(["nonexistent"]);
  assert.equal(badCmd.exitCode, 2);
});
