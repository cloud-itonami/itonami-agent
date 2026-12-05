import { defineCreateObjectAction, defineObject } from "@osdk/maker";
import { registerAction, runIdPattern, sha256Pattern } from "./receipt-contract.mts";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;

const receipt = defineObject({
  apiName: "ItonamiResidentReceipt",
  displayName: "Itonami Resident Receipt",
  pluralDisplayName: "Itonami Resident Receipts",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  properties: { runId: string, attempt: integer, originReceiptSha256: string, stdoutSha256: string },
});

function requiredText(length: number, regex: string) {
  return {
    required: true,
    allowedValues: { type: "text", minLength: length, maxLength: length, regex },
  } as const;
}

defineCreateObjectAction({
  objectType: receipt,
  apiName: registerAction,
  displayName: "Register Itonami Resident Receipt",
  parameterConfiguration: {
    runId: requiredText(32, runIdPattern),
    attempt: { required: true },
    originReceiptSha256: requiredText(64, sha256Pattern),
    stdoutSha256: requiredText(64, sha256Pattern),
  },
  actionLevelValidation: [
    {
      condition: {
        type: "comparison",
        comparison: {
          operator: "EQUALS",
          left: { type: "parameterId", parameterId: "attempt" },
          right: { type: "staticValue", staticValue: { type: "integer", integer: 1 } },
        },
      },
      displayMetadata: { failureMessage: "Only the original first attempt is eligible.", typeClasses: [] },
    },
  ],
});
