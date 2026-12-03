import { registerAction, runIdPattern, sha256Pattern } from "./receipt-contract.mts";

// The pinned compatibility server handles regex through submission criteria.
// Maker still declares the equivalent text parameter constraints for Foundry.
export const criteria = {
  [registerAction]: Object.entries({
    runId: `(?!0{32}$)${runIdPattern}`,
    originReceiptSha256: sha256Pattern,
    stdoutSha256: sha256Pattern,
  }).map(([parameterId, pattern]) => ({
    condition: {
      type: "comparison",
      comparison: {
        operator: "MATCHES",
        left: { type: "parameterId", parameterId },
        right: { type: "staticValue", staticValue: { type: "string", string: `${pattern}(?![\\s\\S])` } },
      },
    },
    failureMessage: `Invalid ${parameterId}.`,
  })),
};
