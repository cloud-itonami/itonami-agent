// TypeScript OSDK CLI & dispatcher hook for itonami-agent TOC + Dijkstra work control.
// Strictly .mts (zero .sh, zero .mjs) with isolated loopback OSDK transport & zero human escalation.

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createTocControlClient } from "./client.mts";
import {
  computeOrgOsdkMigrationPlan,
  evaluatePrAutonomyPolicy,
  evaluateWorktreeGcPlan,
  planNextEngineeringStep,
  type OrgOsdkAdoptionInput,
  type PlanNextEngineeringStepInput,
  type PrGovernanceInput,
  type WorktreeSnapshotInput,
} from "./delivery-control.mts";
import { advanceEngineeringLifecycle, type EngineeringLifecycleInput } from "./lifecycle-controller.mts";

export interface CliResult {
  exitCode: number;
  output: unknown;
}

function parseFlagValue(argv: readonly string[], flag: string): string | undefined {
  const idx = argv.indexOf(flag);
  if (idx < 0 || idx + 1 >= argv.length) return undefined;
  return argv[idx + 1];
}

async function loadJsonPayload(argv: readonly string[]): Promise<Record<string, unknown>> {
  const inline = parseFlagValue(argv, "--json");
  if (inline) {
    return JSON.parse(inline) as Record<string, unknown>;
  }
  const inputFile = parseFlagValue(argv, "--input");
  if (inputFile) {
    const raw = await readFile(resolve(inputFile), "utf8");
    return JSON.parse(raw) as Record<string, unknown>;
  }
  return {};
}

export async function runTocControlCli(argv: readonly string[]): Promise<CliResult> {
  const command = argv[0] ?? "help";

  if (command === "help" || command === "--help" || command === "-h") {
    return {
      exitCode: 0,
      output: {
        commands: [
          "plan --json <state> | --input <file>",
          "advance --json <lifecycleState> [--url http://127.0.0.1:<port> --token <token>] [--validate-only]",
          "evaluate-pr --json <prInput>",
          "evaluate-worktree-gc --json <worktreeState>",
          "org-osdk-plan --json <orgAdoptionState>",
        ],
        requiresHumanDecision: false,
      },
    };
  }

  const payload = await loadJsonPayload(argv.slice(1));

  switch (command) {
    case "plan": {
      const plan = planNextEngineeringStep(payload as PlanNextEngineeringStepInput);
      return { exitCode: 0, output: plan };
    }

    case "evaluate-pr": {
      const evaluation = evaluatePrAutonomyPolicy(payload as unknown as PrGovernanceInput);
      return { exitCode: 0, output: evaluation };
    }

    case "evaluate-worktree-gc": {
      const records = (Array.isArray(payload.worktrees) ? payload.worktrees : []) as WorktreeSnapshotInput[];
      const result = evaluateWorktreeGcPlan(records, {
        hostId: typeof payload.hostId === "string" ? payload.hostId : undefined,
        worktreeCap: typeof payload.worktreeCap === "number" ? payload.worktreeCap : undefined,
      });
      return { exitCode: 0, output: result };
    }

    case "org-osdk-plan": {
      const records = (Array.isArray(payload.osdkAdoption) ? payload.osdkAdoption : []) as OrgOsdkAdoptionInput[];
      const orgs = Array.isArray(payload.targetOrgs) ? (payload.targetOrgs as string[]) : undefined;
      const result = computeOrgOsdkMigrationPlan(records, { orgs });
      return { exitCode: 0, output: result };
    }

    case "advance": {
      const url = parseFlagValue(argv, "--url");
      const token = parseFlagValue(argv, "--token");
      const validateOnly = argv.includes("--validate-only");
      const client = url && token ? createTocControlClient({ url, token }) : undefined;
      const receipt = await advanceEngineeringLifecycle({
        ...(payload as unknown as EngineeringLifecycleInput),
        workItemId: typeof payload.workItemId === "string" ? payload.workItemId : "wi-cli-default",
        client,
        execute: !validateOnly,
      });
      return { exitCode: 0, output: receipt };
    }

    default:
      return {
        exitCode: 2,
        output: { error: `Unknown command '${command}'`, requiresHumanDecision: false },
      };
  }
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  runTocControlCli(process.argv.slice(2))
    .then(({ exitCode, output }) => {
      process.stdout.write(JSON.stringify(output, null, 2) + "\n");
      process.exitCode = exitCode;
    })
    .catch((err: unknown) => {
      const message = err instanceof Error ? err.message : String(err);
      const code = err && typeof err === "object" && "code" in err ? String((err as { code: unknown }).code) : "cli-error";
      process.stderr.write(JSON.stringify({ error: message, code, requiresHumanDecision: false }) + "\n");
      process.exitCode = 1;
    });
}
