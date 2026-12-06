import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ActionValidationError, createClient } from "@osdk/client";
import { $ontologyRid, registerItonamiResidentReceipt } from "./.generated/sdk/dist/index.js";
import { fixtureScope, ontologyId, ontologyRid, registerAction } from "./receipt-contract.mts";
import { projectReceipt } from "./receipt.mts";
import { criteria } from "./yataverse-criteria.mts";

const command = fileURLToPath(new URL("receipt.mts", import.meta.url));

async function invoke(token: string, args: string[]) {
  const child = spawn(process.execPath, [command, ...args], { stdio: ["pipe", "pipe", "pipe"] });
  let stdout = "";
  let stderr = "";
  child.stdout.setEncoding("utf8").on("data", (data) => { stdout += data; });
  child.stderr.setEncoding("utf8").on("data", (data) => { stderr += data; });
  child.stdin.end(token);
  const status = await new Promise<number | null>((done, reject) => {
    child.once("error", reject);
    child.once("close", done);
  });
  return { status, stdout: stdout.trim(), stderr: stderr.trim() };
}

test("native receipt projection and isolated Yataverse Foundry v2 round trip", async () => {
  const yataverse = process.env.YATAVERSE_TEST_CHECKOUT;
  assert.ok(yataverse, "set YATAVERSE_TEST_CHECKOUT to the pinned isolated Yataverse checkout");
  const yataverseHead = execFileSync("git", ["-C", yataverse, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  assert.equal(yataverseHead, "d84836bd5c2b37fa8287c6c8feb802a91cc08b9e");
  const root = pathToFileURL(resolve(yataverse) + "/");
  const { fromMakerIr, withCriteriaOverlay } = await import(new URL("src/osdk/model.mts", root).href);
  const { startOsdkServer } = await import(new URL("src/osdk/server.mts", root).href);
  const ir = JSON.parse(await readFile(new URL(".generated/ontology.json", import.meta.url), "utf8"));
  const model = withCriteriaOverlay(fromMakerIr(ir, {
    id: ontologyId,
    displayName: "Itonami resident receipt fixture",
    description: "Digest-only readback of the synthetic native origin receipt",
  }), criteria);
  assert.equal(model.rid, ontologyRid);
  assert.equal(model.rid, $ontologyRid);

  const evidenceRoot = process.env.ITONAMI_RECEIPT_TEST_OUTPUT ?? tmpdir();
  await mkdir(evidenceRoot, { recursive: true });
  const scratch = await mkdtemp(join(evidenceRoot, "receipt-osdk-"));
  const inputFile = process.env.ITONAMI_RECEIPT_TEST_INPUT ?? join(scratch, "fixture-summary.json");
  if (!process.env.ITONAMI_RECEIPT_TEST_INPUT) {
    await writeFile(inputFile, JSON.stringify({
      scope: fixtureScope,
      original_run: randomBytes(16).toString("hex"),
      attempt: 1,
      kor1_sha256: "a".repeat(64),
      stdout_sha256: "b".repeat(64),
      recovery_resolver_exchanges: 0,
      recovery_new_grants: 0,
      response: { status: 200 },
    }));
  }
  const source = await readFile(inputFile, "utf8");
  const summary = JSON.parse(source);
  const expected = projectReceipt(summary);
  assert.throws(() => projectReceipt({ ...summary, recovery_new_grants: 1 }), /ineligible-local-receipt/);
  assert.throws(() => projectReceipt({ ...summary, kor1_sha256: expected.originReceiptSha256 + "\n" }), /ineligible-local-receipt/);
  const conflict = join(scratch, "conflict-summary.json");
  await writeFile(conflict, JSON.stringify({
    scope: fixtureScope,
    original_run: expected.runId,
    attempt: expected.attempt,
    kor1_sha256: expected.originReceiptSha256,
    stdout_sha256: "0".repeat(64),
    recovery_resolver_exchanges: 0,
    recovery_new_grants: 0,
    response: { status: 200 },
  }));
  const token = randomBytes(32).toString("base64url");
  const requests: { method: string; path: string; status: number }[] = [];
  const options = {
    models: [model],
    token,
    dataDir: join(scratch, "store"),
    seed: false,
    log(entry: (typeof requests)[number]) { if (entry.method) requests.push(entry); },
  };
  const server = await startOsdkServer(options);
  try {
    const { url } = server;
    const read = ["read", url, expected.runId];
    const register = ["register", url, inputFile];
    assert.deepEqual(await invoke(token, ["register", "http://localhost:8788/", inputFile]), {
      status: 1, stdout: "", stderr: "isolated-loopback-url-required",
    });
    assert.deepEqual(await invoke(token, ["register", "http://127.0.0.1:8788/", inputFile]), {
      status: 1, stdout: "", stderr: "isolated-loopback-port-required",
    });
    assert.equal(requests.length, 0);
    assert.equal(server.stores.get(ontologyId).count(), 0);
    assert.deepEqual(await invoke("x".repeat(43), register), { status: 1, stdout: "", stderr: "unauthorized" });
    assert.equal(requests.at(-1)?.status, 401);
    const directDenied = await fetch(new URL(`api/v2/ontologies/${ontologyRid}/actions/${registerAction}/apply`, url), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ parameters: expected }),
    });
    assert.equal(directDenied.status, 401);
    await directDenied.arrayBuffer();
    assert.equal(server.stores.get(ontologyId).count(), 0);

    const officialClient = createClient(url, ontologyRid, async () => token);
    for (const invalid of [{ ...expected, attempt: 2 }, { ...expected, stdoutSha256: "invalid" }]) {
      await assert.rejects(officialClient(registerItonamiResidentReceipt).applyAction(invalid), ActionValidationError);
    }
    assert.equal(server.stores.get(ontologyId).count(), 0);

    const registered = await invoke(token, register);
    assert.equal(registered.status, 0, `${registered.stderr} ${JSON.stringify(requests)}`);
    assert.deepEqual(JSON.parse(registered.stdout), { outcome: "registered-and-read", ...expected });
    for (const file of [inputFile, conflict]) {
      assert.deepEqual(await invoke(token, ["register", url, file]), {
        status: 1, stdout: "", stderr: "duplicate-run-id; use read to reconcile",
      });
      assert.equal(requests.at(-1)?.status, 409);
    }
    assert.equal(server.stores.get(ontologyId).count(), 1);
    const reread = await invoke(token, read);
    assert.equal(reread.status, 0, reread.stderr);
    assert.deepEqual(JSON.parse(reread.stdout), { outcome: "read", ...expected });
  } finally {
    await server.close();
  }

  const stopped = await invoke(token, ["register", server.url, inputFile]);
  assert.deepEqual(stopped, {
    status: 1, stdout: "", stderr: "registration-unavailable",
  });
  assert.deepEqual(await invoke(token, ["read", server.url, expected.runId]), {
    status: 1, stdout: "", stderr: "readback-unavailable",
  });
  assert.equal(await readFile(inputFile, "utf8"), source);

  const restarted = await startOsdkServer(options);
  try {
    const result = await invoke(token, ["read", restarted.url, expected.runId]);
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), { outcome: "read", ...expected });
    assert.equal(restarted.stores.get(ontologyId).count(), 1);
  } finally {
    await restarted.close();
  }

  assert.equal(requests.filter(({ method, status }) => method === "POST" && status === 409).length, 2);
  const proof = {
    input: process.env.ITONAMI_RECEIPT_TEST_INPUT ? "signed Amu synthetic receipt" : "synthetic summary",
    yataverseHead,
    row: expected,
    requests: requests.map(({ method, status }) => ({ method, status })),
    cases: {
      sameRunReadback: true, persistedAfterRestart: true, identicalDuplicate: 409, conflictingDuplicate: 409,
      unauthorized: 401, invalidActionNoWrite: true, stoppedServer: true, unchangedLocalReceipt: true,
    },
    rows: 1,
  };
  await writeFile(join(scratch, "evidence.json"), JSON.stringify(proof, null, 2) + "\n");
  console.log(`Evidence: ${join(scratch, "evidence.json")}`);
});
