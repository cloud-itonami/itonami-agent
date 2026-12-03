import { readFileSync } from "node:fs";
import { createClient, ActionValidationError } from "@osdk/client";
import { $ontologyRid, ItonamiResidentReceipt, registerItonamiResidentReceipt } from "./.generated/sdk/dist/index.js";
import { fixtureScope, matches, registerAction, runIdPattern, sha256Pattern } from "./receipt-contract.mts";

type Receipt = {
  runId: string;
  attempt: number;
  originReceiptSha256: string;
  stdoutSha256: string;
};

class ReceiptFailure extends Error {}

function validRunId(runId: unknown): runId is string {
  return matches(runId, runIdPattern) && runId !== "0".repeat(32);
}

export function projectReceipt(summary: unknown): Receipt {
  const source = summary as Record<string, unknown> | null;
  const response = source?.response as { status?: unknown } | undefined;
  if (source?.scope !== fixtureScope || source.attempt !== 1 || response?.status !== 200
      || !validRunId(source.original_run) || !matches(source.kor1_sha256, sha256Pattern)
      || !matches(source.stdout_sha256, sha256Pattern)
      || source.recovery_resolver_exchanges !== 0 || source.recovery_new_grants !== 0) {
    throw new ReceiptFailure("ineligible-local-receipt");
  }
  return {
    runId: source.original_run,
    attempt: source.attempt,
    originReceiptSha256: source.kor1_sha256,
    stdoutSha256: source.stdout_sha256,
  };
}

function isolatedOrigin(value: string): string {
  const match = /^http:\/\/127\.0\.0\.1:([1-9][0-9]{0,4})\/?$/.exec(value);
  if (match?.[0] !== value) {
    throw new ReceiptFailure("isolated-loopback-url-required");
  }
  const port = Number(match[1]);
  if (port === 8788 || port > 65535) {
    throw new ReceiptFailure("isolated-loopback-port-required");
  }
  return new URL(value).origin;
}

async function execute(command: string, url: string, input: string) {
  const origin = isolatedOrigin(url);
  const expected = command === "register" ? projectReceipt(JSON.parse(readFileSync(input, "utf8"))) : undefined;
  const runId = expected?.runId ?? input;
  if (!validRunId(runId)) throw new ReceiptFailure("invalid-run-id");

  const token = readFileSync(0, "utf8").trim();
  if (!/^[a-zA-Z0-9_-]{32,128}$/.test(token)) throw new ReceiptFailure("isolated-bearer-required");
  const deadline = AbortSignal.timeout(5000);
  const ontologyPath = `/api/v2/ontologies/${$ontologyRid}`;
  let posted = false;
  let httpStatus: number | undefined;
  const transport: typeof fetch = async (input, init) => {
    const request = new Request(input, init);
    const target = new URL(request.url);
    if (target.origin !== origin) throw new ReceiptFailure("cross-origin-request-refused");
    if (request.method === "POST" && target.pathname === `${ontologyPath}/actions/${registerAction}/apply`) {
      if (posted || !expected) throw new ReceiptFailure("action-replay-refused");
      posted = true;
    } else if (request.method !== "GET" && (request.method !== "POST"
        || target.pathname !== `${ontologyPath}/objectSets/loadObjects`)) {
      throw new ReceiptFailure("unexpected-sdk-request");
    }
    const response = await fetch(request, {
      redirect: "error",
      signal: AbortSignal.any([deadline, request.signal]),
    });
    httpStatus = response.status;
    return response;
  };
  const client = createClient(origin, $ontologyRid, async () => token, undefined, transport);

  if (expected) {
    try {
      await client(registerItonamiResidentReceipt).applyAction(expected);
    } catch (error) {
      if (error instanceof ActionValidationError) throw new ReceiptFailure("action-validation-refused");
      if (httpStatus === 409) throw new ReceiptFailure("duplicate-run-id; use read to reconcile");
      if (httpStatus === 401 || httpStatus === 403) throw new ReceiptFailure("unauthorized");
      if (posted) throw new ReceiptFailure("registration-unconfirmed; retain local receipt and use read before retry");
      throw new ReceiptFailure("registration-unavailable");
    }
  }

  httpStatus = undefined;
  try {
    const page = await client(ItonamiResidentReceipt).where({ runId }).fetchPage({ $pageSize: 2 });
    if (!expected && !page.data.length) throw new ReceiptFailure("run-not-found");
    if (page.data.length !== 1 || page.nextPageToken) throw new ReceiptFailure("readback-mismatch; retain local receipt");
    const [row] = page.data;
    const receipt = {
      runId: row.runId,
      attempt: row.attempt,
      originReceiptSha256: row.originReceiptSha256,
      stdoutSha256: row.stdoutSha256,
    };
    if (receipt.runId !== runId || receipt.attempt !== 1
        || !matches(receipt.originReceiptSha256, sha256Pattern) || !matches(receipt.stdoutSha256, sha256Pattern)
        || (expected && (receipt.originReceiptSha256 !== expected.originReceiptSha256
          || receipt.stdoutSha256 !== expected.stdoutSha256))) {
      throw new ReceiptFailure("readback-mismatch; retain local receipt");
    }
    return { outcome: expected ? "registered-and-read" : "read", ...receipt };
  } catch (error) {
    if (error instanceof ReceiptFailure) throw error;
    if (expected) throw new ReceiptFailure("registration-applied-readback-unconfirmed; use read to reconcile");
    if (httpStatus === 401 || httpStatus === 403) throw new ReceiptFailure("unauthorized");
    if (httpStatus === 404) throw new ReceiptFailure("run-not-found");
    throw new ReceiptFailure("readback-unavailable");
  }
}

if (import.meta.main) {
  try {
    const [, , command, url, input, ...extra] = process.argv;
    if ((command !== "register" && command !== "read") || !url || !input || extra.length) {
      throw new ReceiptFailure("usage: receipt <register|read> <loopback-url> <summary-file|run-id>");
    }
    console.log(JSON.stringify(await execute(command, url, input)));
  } catch (error) {
    console.error(error instanceof ReceiptFailure ? error.message : "receipt-command-failed");
    process.exitCode = 1;
  }
}
