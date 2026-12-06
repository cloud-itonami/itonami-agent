export const ontologyId = "itonami-resident-receipt-fixture";
export const ontologyRid = `ri.ontology.yataverse.ontology.${ontologyId}`;
export const registerAction = "register-itonami-resident-receipt";
export const fixtureScope = "Itonami fixture controller, signed Amu synthetic guest and provider";
export const runIdPattern = "[0-9a-f]{32}";
export const sha256Pattern = "[0-9a-f]{64}";

export function matches(value: unknown, pattern: string): value is string {
  return typeof value === "string" && new RegExp(`^(?:${pattern})$`, "u").exec(value)?.[0] === value;
}
