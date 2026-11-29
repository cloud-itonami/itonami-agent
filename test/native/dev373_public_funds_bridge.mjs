// Local-only fixture controller. The credential stays in this process.
import { request as httpRequest } from "node:http";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";

globalThis.fetch = () => { throw new Error("external fetch disabled"); };
const load = name => import(pathToFileURL(process.env[name]));
const { makeFixture } = await load("DEV373_AUTHN_FIXTURE");
const { delegatedInference } = await load("DEV373_VERIFIER_FIXTURE");
const { fleetGatewayCompletion, isMacMiniModel } = await load("DEV373_CANONICAL_FLEET");
const audience = "https://api.murakumo.cloud";
const path = "/v1/chat/completions";
const action = "inference:chat";
const model = "inkling-2-mini-sq-10";
const maxTokens = 32;
const originCredential = "f".repeat(32);

function originPost(port, init) {
  return new Promise((resolve, reject) => {
    const req = httpRequest({ hostname: "127.0.0.1", port, path, method: "POST",
      headers: { ...Object.fromEntries(init.headers), "content-length": Buffer.byteLength(init.body) },
      signal: init.signal }, res => {
      const chunks = [];
      res.on("data", chunk => chunks.push(chunk));
      res.on("aborted", reject);
      res.on("error", reject);
      res.on("end", () => {
        resolve(new Response(Buffer.concat(chunks), { status: res.statusCode, headers: res.headers }));
      });
    });
    req.on("error", reject);
    req.end(init.body);
  });
}

const fixture = await makeFixture();
await fixture.initialize();
let pending;

async function resolveGrant({ scenario, run, job }) {
  if (pending) throw new Error("unconsumed fixture decision");
  fixture.advance(1);
  await fixture.refresh();
  const { session } = await fixture.didSession(await fixture.proof(0));
  if (!session) throw new Error("synthetic DID session unavailable");
  const grantRoot = fixture.register(0, [model], scenario === "dev-expired" ? 4 : 120, maxTokens);
  const grant = await fixture.exchange(session, {
    "root-cid": grantRoot.root, model, audience, action,
    "requested-output-tokens": scenario === "dev-exchange-denied" ? maxTokens + 1 : maxTokens,
  });
  if (!grant) return { approved: false };
  const expires = grant["expires-at"];
  const ttlSeconds = Math.floor((expires - fixture.now()) / 1000);
  if (typeof grant.token !== "string" || !grant.token || !Number.isSafeInteger(expires) ||
      expires <= fixture.now() || expires - fixture.now() > 900_000) {
    throw new Error("synthetic resolver returned an invalid grant");
  }
  if (scenario === "dev-revoked") await fixture.revoke(grantRoot.leaf);
  if (scenario === "dev-expired") fixture.advance(4);
  pending = { scenario, run, job, session, grant };
  return { approved: true, ttlSeconds };
}

async function dispatch({ run, job, port, prompt, seconds, tokens }) {
  const decision = pending;
  pending = undefined;
  if (!decision || decision.run !== run || decision.job !== job || tokens !== maxTokens ||
      !Number.isInteger(port) || port < 1 || port > 65535 || seconds !== 3) {
    throw new Error("synthetic dispatch scope mismatch");
  }
  let originModel;
  let executionPosts = 0;
  let otherCalls = 0;
  let healthCalls = 0;
  const env = {
    MURAKUMO_FLEET_GATEWAYS_JSON: JSON.stringify(["MURAKUMO_MAC_MINI", "OTHER"]),
    MURAKUMO_FLEET_MODELS_JSON: JSON.stringify({ [model]: "text" }),
    MURAKUMO_FLEET_GATEWAY_TOKEN: originCredential,
    MURAKUMO_MAC_MINI_ORIGIN_TOKEN: originCredential,
    MURAKUMO_FLEET_ADMISSION_WAIT_MS: "0",
    MURAKUMO_MAC_MINI: { async fetch(url, init) {
      if (new URL(url).pathname === "/health") {
        healthCalls++;
        return Response.json({ admission: "node-owned", peers: {
          mac: { at: Date.now(), lanes: { inkling: { kind: "text", model, ready: true } } },
        } });
      }
      if (new URL(url).pathname !== path || init.method !== "POST" || executionPosts++) {
        throw new Error("unexpected origin dispatch");
      }
      const response = await originPost(port, init);
      // The canonical fleet sets the public model from the request. Read the
      // unmodified model on this same synthetic response before that mapping.
      if (response.ok) originModel = (await response.clone().json()).model;
      return response;
    } },
    OTHER: { async fetch(url) {
      if (new URL(url).pathname === "/health") {
        healthCalls++;
        return Response.json({ admission: "node-owned", peers: {} });
      }
      otherCalls++;
      return new Response(null, { status: 500 });
    } },
  };
  const verifyAndRoute = delegatedInference({
    resolveHolder: () => fixture.holder(decision.session),
    verifyClaims: fixture.verify, authorizeUse: fixture.use,
    isFixedModel: isMacMiniModel, complete: fleetGatewayCompletion,
  });
  const request = new Request(audience + path, {
    method: "POST", signal: AbortSignal.timeout(seconds * 1000),
    headers: { authorization: `Bearer ${decision.grant.token}`, "content-type": "application/json" },
    body: JSON.stringify({ model, max_tokens: tokens, messages: [{ role: "user", content: prompt }],
      stream: false }),
  });
  const response = await verifyAndRoute(request, env);
  const body = response.ok ? await response.json() : null;
  return { status: response.status, executionPosts, otherCalls, healthCalls,
    // Refuse absence and disagreement, including when the public model was rewritten.
    body: originModel === model && body?.model === originModel ? body : null,
    node: response.headers.get("x-murakumo-node") };
}

for await (const line of createInterface({ input: process.stdin })) {
  try {
    const input = JSON.parse(line);
    const result = input.op === "resolve" ? await resolveGrant(input) : await dispatch(input);
    process.stdout.write(JSON.stringify(result) + "\n");
  } catch {
    process.stdout.write('{"error":"fixed synthetic bridge failed"}\n');
    break;
  }
}
