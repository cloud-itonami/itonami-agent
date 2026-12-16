export const REPO_FULL_NAME = "cloud-itonami/itonami-agent" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-itonami-agent-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiagentontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiItonamiAgent" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Agent Ontology" as const;
export const ONTOLOGY_SUMMARY = "Palantir Foundry ontology for the itonami-agent Hermes-compatible agent migration, covering EDN artifacts, policy records, native runtime profiles, worktrees, and CI receipt pipelines." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiAgentOntologyToRepositoryAnchor",
    "fromObject": "EdnArtifactIndex",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiAgentOntologyToCanonicalParent",
    "fromObject": "EdnArtifactIndex",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 194 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-agent-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EdnArtifactIndex": "artifactId",
  "PolicyYakuwariEntry": "recordId",
  "NativeRuntimeProfile": "profileId",
  "WorktreeSession": "sessionId",
  "CiReceiptRecord": "receiptId",
  "KotobaConsentRecord": "consentId"
} as const;
export const ACTION_BINDINGS = {
  "register-edn-artifact": {
    "objectType": "EdnArtifactIndex",
    "primaryKey": "artifactId"
  },
  "promote-runtime-profile": {
    "objectType": "NativeRuntimeProfile",
    "primaryKey": "profileId"
  },
  "open-worktree-session": {
    "objectType": "WorktreeSession",
    "primaryKey": "sessionId"
  },
  "record-ci-receipt": {
    "objectType": "CiReceiptRecord",
    "primaryKey": "receiptId"
  },
  "grant-kotoba-consent": {
    "objectType": "KotobaConsentRecord",
    "primaryKey": "consentId"
  },
  "revoke-kotoba-consent": {
    "objectType": "KotobaConsentRecord",
    "primaryKey": "consentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
