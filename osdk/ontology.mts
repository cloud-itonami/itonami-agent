import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdnArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indexs",
  description: "Tracks every EDN artifact in the itonami-agent repository with its source hash, schema kind, and dual-maintenance status.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    repoId: str(),
    relativePath: str(),
    sourceSha256: str(),
    schemaKind: str(),
    dualMaintenanceMode: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyYakuwariEntry = defineObject({
  apiName: "PolicyYakuwariEntry",
  displayName: "Policy Yakuwari Entry",
  pluralDisplayName: "Policy Yakuwari Entrys",
  description: "Represents a single yakuwari policy entry within an itonami-agent profile, defining capabilities and runner assignments.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    artifactId: str(),
    title: str(),
    yakuwariCapabilities: str(),
    yakuwariRunners: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNativeRuntimeProfile = defineObject({
  apiName: "NativeRuntimeProfile",
  displayName: "Native Runtime Profile",
  pluralDisplayName: "Native Runtime Profiles",
  description: "Describes a qualified native runtime profile used by the itonami-agent selfhost runtime, including platform, Mach-O pin, and QA listener status.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    platform: str(),
    amuMachOhash: str(),
    qaListenerActive: bool(),
    wire11Supported: bool(),
    lastSnapshotTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorktreeSession = defineObject({
  apiName: "WorktreeSession",
  displayName: "Worktree Session",
  pluralDisplayName: "Worktree Sessions",
  description: "Tracks a durable worktree session managed by the itonami-agent, including its lifecycle state and associated runtime profile.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    worktreePath: str(),
    profileId: str(),
    isActive: bool(),
    lastTurnCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCiReceiptRecord = defineObject({
  apiName: "CiReceiptRecord",
  displayName: "CI Receipt Record",
  pluralDisplayName: "CI Receipt Records",
  description: "Records a CI pipeline receipt produced by GitHub Actions workflows, including workflow name, outcome, and artifact references.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    workflowName: str(),
    outcome: str(),
    runTimestamp: ts(),
    artifactRefs: str(),
    gatePassed: bool(),
    artifactId: str(),
    profileId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaConsentRecord = defineObject({
  apiName: "KotobaConsentRecord",
  displayName: "Kotoba Consent Record",
  pluralDisplayName: "Kotoba Consent Records",
  description: "Tracks user consent records managed via the Kotoba actor runtime for agent interactions and data access.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    sessionId: str(),
    consentScope: str(),
    granted: bool(),
    grantedAt: ts(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtifactContainsPolicyEntry = defineLink({
  apiName: "artifactContainsPolicyEntry",
  one: {
    object: objEdnArtifactIndex,
    metadata: {
      apiName: "policyEntries",
      displayName: "policyEntries",
      pluralDisplayName: "policyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyYakuwariEntry,
    metadata: {
      apiName: "parentArtifact",
      displayName: "parentArtifact",
      pluralDisplayName: "parentArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkProfileDrivesWorktree = defineLink({
  apiName: "profileDrivesWorktree",
  one: {
    object: objNativeRuntimeProfile,
    metadata: {
      apiName: "worktreeSessions",
      displayName: "worktreeSessions",
      pluralDisplayName: "worktreeSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorktreeSession,
    metadata: {
      apiName: "drivingProfile",
      displayName: "drivingProfile",
      pluralDisplayName: "drivingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkSessionHasConsent = defineLink({
  apiName: "sessionHasConsent",
  one: {
    object: objWorktreeSession,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaConsentRecord,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkWorkflowProducesReceipt = defineLink({
  apiName: "workflowProducesReceipt",
  one: {
    object: objEdnArtifactIndex,
    metadata: {
      apiName: "ciReceipts",
      displayName: "ciReceipts",
      pluralDisplayName: "ciReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCiReceiptRecord,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkProfileQualifiesReceipt = defineLink({
  apiName: "profileQualifiesReceipt",
  one: {
    object: objNativeRuntimeProfile,
    metadata: {
      apiName: "qualifiedReceipts",
      displayName: "qualifiedReceipts",
      pluralDisplayName: "qualifiedReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCiReceiptRecord,
    metadata: {
      apiName: "qualifyingProfile",
      displayName: "qualifyingProfile",
      pluralDisplayName: "qualifyingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAgentOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAgentOntologyGovernedRecords",
      displayName: "itonamiAgentOntologyGovernedRecords",
      pluralDisplayName: "itonamiAgentOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdnArtifactIndex,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiAgentOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAgentOntologyDomainItems",
      displayName: "itonamiAgentOntologyDomainItems",
      pluralDisplayName: "itonamiAgentOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdnArtifactIndex,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEdnArtifact = defineCreateObjectAction({
  objectType: objEdnArtifactIndex,
  apiName: "register-edn-artifact",
  displayName: "Register EDN Artifact",
  description: "Registers a new EDN artifact into the index with source hash and schema classification.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    repoId: reqStr(),
    relativePath: reqStr(),
    sourceSha256: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRuntimeProfile = defineCreateObjectAction({
  objectType: objNativeRuntimeProfile,
  apiName: "promote-runtime-profile",
  displayName: "Promote Runtime Profile",
  description: "Promotes a runtime profile to qualified status after preflight verification passes.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    platform: reqStr(),
    amuMachOhash: reqStr(),
    qaListenerActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenWorktreeSession = defineCreateObjectAction({
  objectType: objWorktreeSession,
  apiName: "open-worktree-session",
  displayName: "Open Worktree Session",
  description: "Opens a new durable worktree session bound to a qualified native runtime profile.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    worktreePath: reqStr(),
    profileId: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCiReceipt = defineCreateObjectAction({
  objectType: objCiReceiptRecord,
  apiName: "record-ci-receipt",
  displayName: "Record CI Receipt",
  description: "Records a CI pipeline receipt from a GitHub Actions workflow run.",
  status: "active",
  parameterConfiguration: {
    receiptId: reqStr(),
    workflowName: reqStr(),
    outcome: reqStr(),
    runTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantKotobaConsent = defineCreateObjectAction({
  objectType: objKotobaConsentRecord,
  apiName: "grant-kotoba-consent",
  displayName: "Grant Kotoba Consent",
  description: "Records a user consent grant for a specific scope within an active worktree session.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    sessionId: reqStr(),
    consentScope: reqStr(),
    granted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeKotobaConsent = defineCreateObjectAction({
  objectType: objKotobaConsentRecord,
  apiName: "revoke-kotoba-consent",
  displayName: "Revoke Kotoba Consent",
  description: "Revokes a previously granted Kotoba consent record and stamps the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    sessionId: reqStr(),
    consentScope: reqStr(),
    granted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
