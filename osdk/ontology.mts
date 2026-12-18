// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/itonami-agent
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: itonami/profiles/awai-growth-economy/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry = defineObject({
  apiName: "PolicyYakuwariEntry",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariRecord = defineObject({
  apiName: "PolicyYakuwariRecord",
  displayName: "PolicyYakuwari Record",
  pluralDisplayName: "PolicyYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/policy/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objPolicyYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "PolicyYakuwariYakuwariCapabilitiesItem",
  displayName: "PolicyYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "PolicyYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/policy/yakuwari.edn (namespace: :yakuwari/runners)
export const objPolicyYakuwariYakuwariRunnersItem = defineObject({
  apiName: "PolicyYakuwariYakuwariRunnersItem",
  displayName: "PolicyYakuwari :yakuwari/runners Item",
  pluralDisplayName: "PolicyYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-growth-marketing/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry2 = defineObject({
  apiName: "PolicyYakuwariEntry2",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-murakumo-adoption/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry3 = defineObject({
  apiName: "PolicyYakuwariEntry3",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-node-operations/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry4 = defineObject({
  apiName: "PolicyYakuwariEntry4",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-sales/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry5 = defineObject({
  apiName: "PolicyYakuwariEntry5",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-steward/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry6 = defineObject({
  apiName: "PolicyYakuwariEntry6",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariRecord2 = defineObject({
  apiName: "PolicyYakuwariRecord2",
  displayName: "PolicyYakuwari Record",
  pluralDisplayName: "PolicyYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/policy/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objPolicyYakuwariYakuwariCapabilitiesItem2 = defineObject({
  apiName: "PolicyYakuwariYakuwariCapabilitiesItem2",
  displayName: "PolicyYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "PolicyYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/policy/yakuwari.edn (namespace: :yakuwari/runners)
export const objPolicyYakuwariYakuwariRunnersItem2 = defineObject({
  apiName: "PolicyYakuwariYakuwariRunnersItem2",
  displayName: "PolicyYakuwari :yakuwari/runners Item",
  pluralDisplayName: "PolicyYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-growth-yataverse-adoption/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariEntry7 = defineObject({
  apiName: "PolicyYakuwariEntry7",
  displayName: "PolicyYakuwari Entry",
  pluralDisplayName: "PolicyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-op-approver/policy/yakuwari.edn (namespace: yakuwari)
export const objPolicyYakuwariRecord3 = defineObject({
  apiName: "PolicyYakuwariRecord3",
  displayName: "PolicyYakuwari Record",
  pluralDisplayName: "PolicyYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-op-approver/policy/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objPolicyYakuwariYakuwariCapabilitiesItem3 = defineObject({
  apiName: "PolicyYakuwariYakuwariCapabilitiesItem3",
  displayName: "PolicyYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "PolicyYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-op-approver/policy/yakuwari.edn (namespace: :yakuwari/runners)
export const objPolicyYakuwariYakuwariRunnersItem3 = defineObject({
  apiName: "PolicyYakuwariYakuwariRunnersItem3",
  displayName: "PolicyYakuwari :yakuwari/runners Item",
  pluralDisplayName: "PolicyYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: kotoba/compat/examples/delivery-probe-policy.edn (namespace: delivery-probe-policy)
export const objExamplesDeliveryProbePolicyRecord = defineObject({
  apiName: "ExamplesDeliveryProbePolicyRecord",
  displayName: "ExamplesDeliveryProbePolicy Record",
  pluralDisplayName: "ExamplesDeliveryProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/events-probe-policy.edn (namespace: events-probe-policy)
export const objExamplesEventsProbePolicyRecord = defineObject({
  apiName: "ExamplesEventsProbePolicyRecord",
  displayName: "ExamplesEventsProbePolicy Record",
  pluralDisplayName: "ExamplesEventsProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/host-adapter-policy.edn (namespace: host-adapter-policy)
export const objExamplesHostAdapterPolicyRecord = defineObject({
  apiName: "ExamplesHostAdapterPolicyRecord",
  displayName: "ExamplesHostAdapterPolicy Record",
  pluralDisplayName: "ExamplesHostAdapterPolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/incidents-probe-policy.edn (namespace: incidents-probe-policy)
export const objExamplesIncidentsProbePolicyRecord = defineObject({
  apiName: "ExamplesIncidentsProbePolicyRecord",
  displayName: "ExamplesIncidentsProbePolicy Record",
  pluralDisplayName: "ExamplesIncidentsProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/journal-probe-policy.edn (namespace: journal-probe-policy)
export const objExamplesJournalProbePolicyRecord = defineObject({
  apiName: "ExamplesJournalProbePolicyRecord",
  displayName: "ExamplesJournalProbePolicy Record",
  pluralDisplayName: "ExamplesJournalProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/ledger-probe-policy.edn (namespace: ledger-probe-policy)
export const objExamplesLedgerProbePolicyRecord = defineObject({
  apiName: "ExamplesLedgerProbePolicyRecord",
  displayName: "ExamplesLedgerProbePolicy Record",
  pluralDisplayName: "ExamplesLedgerProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/links-probe-policy.edn (namespace: links-probe-policy)
export const objExamplesLinksProbePolicyRecord = defineObject({
  apiName: "ExamplesLinksProbePolicyRecord",
  displayName: "ExamplesLinksProbePolicy Record",
  pluralDisplayName: "ExamplesLinksProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/notepad-probe-policy.edn (namespace: notepad-probe-policy)
export const objExamplesNotepadProbePolicyRecord = defineObject({
  apiName: "ExamplesNotepadProbePolicyRecord",
  displayName: "ExamplesNotepadProbePolicy Record",
  pluralDisplayName: "ExamplesNotepadProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/render-probe-policy.edn (namespace: render-probe-policy)
export const objExamplesRenderProbePolicyRecord = defineObject({
  apiName: "ExamplesRenderProbePolicyRecord",
  displayName: "ExamplesRenderProbePolicy Record",
  pluralDisplayName: "ExamplesRenderProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/runs-msg-policy.edn (namespace: runs-msg-policy)
export const objExamplesRunsMsgPolicyRecord = defineObject({
  apiName: "ExamplesRunsMsgPolicyRecord",
  displayName: "ExamplesRunsMsgPolicy Record",
  pluralDisplayName: "ExamplesRunsMsgPolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/store-probe-policy.edn (namespace: store-probe-policy)
export const objExamplesStoreProbePolicyRecord = defineObject({
  apiName: "ExamplesStoreProbePolicyRecord",
  displayName: "ExamplesStoreProbePolicy Record",
  pluralDisplayName: "ExamplesStoreProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: kotoba/compat/examples/tasks-probe-policy.edn (namespace: tasks-probe-policy)
export const objExamplesTasksProbePolicyRecord = defineObject({
  apiName: "ExamplesTasksProbePolicyRecord",
  displayName: "ExamplesTasksProbePolicy Record",
  pluralDisplayName: "ExamplesTasksProbePolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    allow: string, // :allow
  },
});

// Source: app/build.edn (namespace: build)
export const objAppBuildRecord = defineObject({
  apiName: "AppBuildRecord",
  displayName: "AppBuild Record",
  pluralDisplayName: "AppBuild Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    main: string, // :main
    outputTo: string, // :output-to
    outputDir: string, // :output-dir
    optimizations: string, // :optimizations
    prettyPrint: boolean, // :pretty-print
    browserRepl: boolean, // :browser-repl
  },
});

// Source: app/test.edn (namespace: test)
export const objAppTestRecord = defineObject({
  apiName: "AppTestRecord",
  displayName: "AppTest Record",
  pluralDisplayName: "AppTest Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    main: string, // :main
    outputTo: string, // :output-to
    outputDir: string, // :output-dir
    optimizations: string, // :optimizations
    target: string, // :target
  },
});

// Source: docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn (namespace: index-draft-396c90452d4396aa)
export const objAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord = defineObject({
  apiName: "AwaiWebResearch20261118IndexDraft396c90452d4396aaRecord",
  displayName: "AwaiWebResearch20261118IndexDraft396c90452d4396aa Record",
  pluralDisplayName: "AwaiWebResearch20261118IndexDraft396c90452d4396aa Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    snapshots: string, // :snapshots
    entries: string, // :entries
    duplicates: string, // :duplicates
    excluded: string, // :excluded
    openPoints: string, // :open-points
    producedBy: string, // :produced-by
  },
});

// Source: docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn (namespace: :snapshots)
export const objAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem = defineObject({
  apiName: "AwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem",
  displayName: "AwaiWebResearch20261118IndexDraft396c90452d4396aa :snapshots Item",
  pluralDisplayName: "AwaiWebResearch20261118IndexDraft396c90452d4396aa :snapshots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    requestedUrl: string, // :requested-url
    finalUrl: string, // :final-url
    capturedAt: string, // :captured-at
  },
});

// Source: docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn (namespace: :entries)
export const objAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem = defineObject({
  apiName: "AwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem",
  displayName: "AwaiWebResearch20261118IndexDraft396c90452d4396aa :entries Item",
  pluralDisplayName: "AwaiWebResearch20261118IndexDraft396c90452d4396aa :entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    snapshotId: string, // :snapshot-id
    summary: string, // :summary
    tags: string, // :tags
    lang: string, // :lang
  },
});

// Source: docs/evidence/awai-web-research-20261118/persist-receipt-396c90452d4396aa.edn (namespace: persist-receipt-396c90452d4396aa)
export const objAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord = defineObject({
  apiName: "AwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord",
  displayName: "AwaiWebResearch20261118PersistReceipt396c90452d4396aa Record",
  pluralDisplayName: "AwaiWebResearch20261118PersistReceipt396c90452d4396aa Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    readback: string, // :readback
    carPut: string, // :car-put
    batch: string, // :batch
    awaiVol: string, // :awai-vol
    root: string, // :root
    ok: boolean, // :ok
    kind: string, // :kind
    at: string, // :at
    carGet: string, // :car-get
    destination: string, // :destination
    approval: string, // :approval
  },
});

// Source: docs/evidence/rail-selfhost-gate-20261022.edn (namespace: rail-selfhost-gate-20261022)
export const objEvidenceRailSelfhostGate20261022Record = defineObject({
  apiName: "EvidenceRailSelfhostGate20261022Record",
  displayName: "EvidenceRailSelfhostGate20261022 Record",
  pluralDisplayName: "EvidenceRailSelfhostGate20261022 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    date: string, // :date
    compiler: string, // :compiler
    source: string, // :source
    driver: string, // :driver
    host: string, // :host
    compile: string, // :compile
    run: string, // :run
    negativeControl: string, // :negative-control
    notRun: string, // :not-run
  },
});

// Source: docs/evidence/schedule-selfhost-gate-20261022.edn (namespace: schedule-selfhost-gate-20261022)
export const objEvidenceScheduleSelfhostGate20261022Record = defineObject({
  apiName: "EvidenceScheduleSelfhostGate20261022Record",
  displayName: "EvidenceScheduleSelfhostGate20261022 Record",
  pluralDisplayName: "EvidenceScheduleSelfhostGate20261022 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    date: string, // :date
    compiler: string, // :compiler
    source: string, // :source
    driver: string, // :driver
    expected: string, // :expected
    host: string, // :host
    compile: string, // :compile
    run: string, // :run
    negativeControl: string, // :negative-control
    notRun: string, // :not-run
  },
});

// Source: docs/evidence/self-org-selfhost-gate-20261022.edn (namespace: self-org-selfhost-gate-20261022)
export const objEvidenceSelfOrgSelfhostGate20261022Record = defineObject({
  apiName: "EvidenceSelfOrgSelfhostGate20261022Record",
  displayName: "EvidenceSelfOrgSelfhostGate20261022 Record",
  pluralDisplayName: "EvidenceSelfOrgSelfhostGate20261022 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    date: string, // :date
    compiler: string, // :compiler
    source: string, // :source
    unit: string, // :unit
    host: string, // :host
    compile: string, // :compile
    run: string, // :run
    negativeControls: string, // :negative-controls
    notRun: string, // :not-run
  },
});

// Source: docs/evidence/self-org-selfhost-gate-20261022.edn (namespace: :negative-controls)
export const objEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem = defineObject({
  apiName: "EvidenceSelfOrgSelfhostGate20261022NegativeControlsItem",
  displayName: "EvidenceSelfOrgSelfhostGate20261022 :negative-controls Item",
  pluralDisplayName: "EvidenceSelfOrgSelfhostGate20261022 :negative-controls Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    mutation: string, // :mutation
    unitSha256: string, // :unit-sha256
    result: integer, // :result
    expected: integer, // :expected
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/camt054-refused-unsupported.refusal.edn (namespace: request)
export const objExpectedCamt054RefusedUnsupportedRefusalRecord = defineObject({
  apiName: "ExpectedCamt054RefusedUnsupportedRefusalRecord",
  displayName: "ExpectedCamt054RefusedUnsupportedRefusal Record",
  pluralDisplayName: "ExpectedCamt054RefusedUnsupportedRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
    requestId: string, // :request/id
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn (namespace: request)
export const objExpectedMt103UsdDraftRecord = defineObject({
  apiName: "ExpectedMt103UsdDraftRecord",
  displayName: "ExpectedMt103UsdDraft Record",
  pluralDisplayName: "ExpectedMt103UsdDraft Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    sources: string, // :sources
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    validation: string, // :validation
    producedBy: string, // :produced-by
    message: string, // :message
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn (namespace: :sources)
export const objExpectedMt103UsdDraftSourcesItem = defineObject({
  apiName: "ExpectedMt103UsdDraftSourcesItem",
  displayName: "ExpectedMt103UsdDraft :sources Item",
  pluralDisplayName: "ExpectedMt103UsdDraft :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn (namespace: :validation)
export const objExpectedMt103UsdDraftValidationItem = defineObject({
  apiName: "ExpectedMt103UsdDraftValidationItem",
  displayName: "ExpectedMt103UsdDraft :validation Item",
  pluralDisplayName: "ExpectedMt103UsdDraft :validation Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    level: string, // :level
    rule: string, // :rule
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn (namespace: request)
export const objExpectedPacs008UsdTwoDraftRecord = defineObject({
  apiName: "ExpectedPacs008UsdTwoDraftRecord",
  displayName: "ExpectedPacs008UsdTwoDraft Record",
  pluralDisplayName: "ExpectedPacs008UsdTwoDraft Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    sources: string, // :sources
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    validation: string, // :validation
    producedBy: string, // :produced-by
    message: string, // :message
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn (namespace: :sources)
export const objExpectedPacs008UsdTwoDraftSourcesItem = defineObject({
  apiName: "ExpectedPacs008UsdTwoDraftSourcesItem",
  displayName: "ExpectedPacs008UsdTwoDraft :sources Item",
  pluralDisplayName: "ExpectedPacs008UsdTwoDraft :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn (namespace: :validation)
export const objExpectedPacs008UsdTwoDraftValidationItem = defineObject({
  apiName: "ExpectedPacs008UsdTwoDraftValidationItem",
  displayName: "ExpectedPacs008UsdTwoDraft :validation Item",
  pluralDisplayName: "ExpectedPacs008UsdTwoDraft :validation Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    level: string, // :level
    rule: string, // :rule
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pain001-eur-single.draft.edn (namespace: request)
export const objExpectedPain001EurSingleDraftRecord = defineObject({
  apiName: "ExpectedPain001EurSingleDraftRecord",
  displayName: "ExpectedPain001EurSingleDraft Record",
  pluralDisplayName: "ExpectedPain001EurSingleDraft Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    sources: string, // :sources
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    validation: string, // :validation
    producedBy: string, // :produced-by
    message: string, // :message
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pain001-eur-single.draft.edn (namespace: :sources)
export const objExpectedPain001EurSingleDraftSourcesItem = defineObject({
  apiName: "ExpectedPain001EurSingleDraftSourcesItem",
  displayName: "ExpectedPain001EurSingleDraft :sources Item",
  pluralDisplayName: "ExpectedPain001EurSingleDraft :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pain001-eur-single.draft.edn (namespace: :validation)
export const objExpectedPain001EurSingleDraftValidationItem = defineObject({
  apiName: "ExpectedPain001EurSingleDraftValidationItem",
  displayName: "ExpectedPain001EurSingleDraft :validation Item",
  pluralDisplayName: "ExpectedPain001EurSingleDraft :validation Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    level: string, // :level
    rule: string, // :rule
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/expected/pain001-refused-uppercase-uetr.refusal.edn (namespace: request)
export const objExpectedPain001RefusedUppercaseUetrRefusalRecord = defineObject({
  apiName: "ExpectedPain001RefusedUppercaseUetrRefusalRecord",
  displayName: "ExpectedPain001RefusedUppercaseUetrRefusal Record",
  pluralDisplayName: "ExpectedPain001RefusedUppercaseUetrRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
    requestId: string, // :request/id
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/requests/camt054-refused-unsupported.edn (namespace: request)
export const objRequestsCamt054RefusedUnsupportedRecord = defineObject({
  apiName: "RequestsCamt054RefusedUnsupportedRecord",
  displayName: "RequestsCamt054RefusedUnsupported Record",
  pluralDisplayName: "RequestsCamt054RefusedUnsupported Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/requests/mt103-usd.edn (namespace: request)
export const objRequestsMt103UsdRecord = defineObject({
  apiName: "RequestsMt103UsdRecord",
  displayName: "RequestsMt103Usd Record",
  pluralDisplayName: "RequestsMt103Usd Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/requests/pacs008-usd-two.edn (namespace: request)
export const objRequestsPacs008UsdTwoRecord = defineObject({
  apiName: "RequestsPacs008UsdTwoRecord",
  displayName: "RequestsPacs008UsdTwo Record",
  pluralDisplayName: "RequestsPacs008UsdTwo Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/requests/pain001-eur-single.edn (namespace: request)
export const objRequestsPain001EurSingleRecord = defineObject({
  apiName: "RequestsPain001EurSingleRecord",
  displayName: "RequestsPain001EurSingle Record",
  pluralDisplayName: "RequestsPain001EurSingle Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-banking-ops/fixtures/requests/pain001-refused-uppercase-uetr.edn (namespace: request)
export const objRequestsPain001RefusedUppercaseUetrRecord = defineObject({
  apiName: "RequestsPain001RefusedUppercaseUetrRecord",
  displayName: "RequestsPain001RefusedUppercaseUetr Record",
  pluralDisplayName: "RequestsPain001RefusedUppercaseUetr Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-banking-ops/itonami.edn (namespace: org)
export const objAwaiBankingOpsItonamiRecord = defineObject({
  apiName: "AwaiBankingOpsItonamiRecord",
  displayName: "AwaiBankingOpsItonami Record",
  pluralDisplayName: "AwaiBankingOpsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-banking-ops/itonami.edn (namespace: :capabilities)
export const objAwaiBankingOpsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiBankingOpsItonamiCapabilitiesItem",
  displayName: "AwaiBankingOpsItonami :capabilities Item",
  pluralDisplayName: "AwaiBankingOpsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-banking-ops/yakuwari.edn (namespace: yakuwari)
export const objAwaiBankingOpsYakuwariRecord = defineObject({
  apiName: "AwaiBankingOpsYakuwariRecord",
  displayName: "AwaiBankingOpsYakuwari Record",
  pluralDisplayName: "AwaiBankingOpsYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-banking-ops/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiBankingOpsYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiBankingOpsYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiBankingOpsYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiBankingOpsYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-banking-ops/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiBankingOpsYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiBankingOpsYakuwariYakuwariRunnersItem",
  displayName: "AwaiBankingOpsYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiBankingOpsYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-image-own-work.edn (namespace: contrib-image-own-work)
export const objExpectedContribImageOwnWorkRecord = defineObject({
  apiName: "ExpectedContribImageOwnWorkRecord",
  displayName: "ExpectedContribImageOwnWork Record",
  pluralDisplayName: "ExpectedContribImageOwnWork Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    outcome: string, // :outcome
    rights: string, // :rights
    use: string, // :use
    request: string, // :request
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-post-withdrawn.edn (namespace: contrib-post-withdrawn)
export const objExpectedContribPostWithdrawnRecord = defineObject({
  apiName: "ExpectedContribPostWithdrawnRecord",
  displayName: "ExpectedContribPostWithdrawn Record",
  pluralDisplayName: "ExpectedContribPostWithdrawn Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    outcome: string, // :outcome
    stage: string, // :stage
    error: string, // :error
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-text-no-rights-basis.edn (namespace: contrib-text-no-rights-basis)
export const objExpectedContribTextNoRightsBasisRecord = defineObject({
  apiName: "ExpectedContribTextNoRightsBasisRecord",
  displayName: "ExpectedContribTextNoRightsBasis Record",
  pluralDisplayName: "ExpectedContribTextNoRightsBasis Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    outcome: string, // :outcome
    stage: string, // :stage
    error: string, // :error
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-video-duplicate.edn (namespace: contrib-video-duplicate)
export const objExpectedContribVideoDuplicateRecord = defineObject({
  apiName: "ExpectedContribVideoDuplicateRecord",
  displayName: "ExpectedContribVideoDuplicate Record",
  pluralDisplayName: "ExpectedContribVideoDuplicate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    outcome: string, // :outcome
    stage: string, // :stage
    error: string, // :error
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-image-own-work.edn (namespace: request)
export const objRequestsContribImageOwnWorkRecord = defineObject({
  apiName: "RequestsContribImageOwnWorkRecord",
  displayName: "RequestsContribImageOwnWork Record",
  pluralDisplayName: "RequestsContribImageOwnWork Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    epoch: string, // :epoch
    contribution: string, // :contribution
    trainingUse: string, // :training-use
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-post-withdrawn.edn (namespace: request)
export const objRequestsContribPostWithdrawnRecord = defineObject({
  apiName: "RequestsContribPostWithdrawnRecord",
  displayName: "RequestsContribPostWithdrawn Record",
  pluralDisplayName: "RequestsContribPostWithdrawn Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    epoch: string, // :epoch
    contribution: string, // :contribution
    trainingUse: string, // :training-use
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-text-no-rights-basis.edn (namespace: request)
export const objRequestsContribTextNoRightsBasisRecord = defineObject({
  apiName: "RequestsContribTextNoRightsBasisRecord",
  displayName: "RequestsContribTextNoRightsBasis Record",
  pluralDisplayName: "RequestsContribTextNoRightsBasis Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    epoch: string, // :epoch
    contribution: string, // :contribution
    trainingUse: string, // :training-use
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-video-duplicate.edn (namespace: request)
export const objRequestsContribVideoDuplicateRecord = defineObject({
  apiName: "RequestsContribVideoDuplicateRecord",
  displayName: "RequestsContribVideoDuplicate Record",
  pluralDisplayName: "RequestsContribVideoDuplicate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    epoch: string, // :epoch
    contribution: string, // :contribution
    trainingUse: string, // :training-use
    fixtureKnownContent: string, // :fixture/known-content
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/itonami.edn (namespace: org)
export const objAwaiDataContributionRewardsItonamiRecord = defineObject({
  apiName: "AwaiDataContributionRewardsItonamiRecord",
  displayName: "AwaiDataContributionRewardsItonami Record",
  pluralDisplayName: "AwaiDataContributionRewardsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/itonami.edn (namespace: :capabilities)
export const objAwaiDataContributionRewardsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiDataContributionRewardsItonamiCapabilitiesItem",
  displayName: "AwaiDataContributionRewardsItonami :capabilities Item",
  pluralDisplayName: "AwaiDataContributionRewardsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/yakuwari.edn (namespace: yakuwari)
export const objAwaiDataContributionRewardsYakuwariRecord = defineObject({
  apiName: "AwaiDataContributionRewardsYakuwariRecord",
  displayName: "AwaiDataContributionRewardsYakuwari Record",
  pluralDisplayName: "AwaiDataContributionRewardsYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiDataContributionRewardsYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiDataContributionRewardsYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-data-contribution-rewards/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiDataContributionRewardsYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiDataContributionRewardsYakuwariYakuwariRunnersItem",
  displayName: "AwaiDataContributionRewardsYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiDataContributionRewardsYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-growth-economy/itonami.edn (namespace: itonami)
export const objAwaiGrowthEconomyItonamiRecord = defineObject({
  apiName: "AwaiGrowthEconomyItonamiRecord",
  displayName: "AwaiGrowthEconomyItonami Record",
  pluralDisplayName: "AwaiGrowthEconomyItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-economy/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthEconomyItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthEconomyItonamiCapabilitiesItem",
  displayName: "AwaiGrowthEconomyItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthEconomyItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-economy/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthEconomyYakuwariEntry = defineObject({
  apiName: "AwaiGrowthEconomyYakuwariEntry",
  displayName: "AwaiGrowthEconomyYakuwari Entry",
  pluralDisplayName: "AwaiGrowthEconomyYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/itonami.edn (namespace: itonami)
export const objAwaiGrowthIsekaiAdoptionItonamiRecord = defineObject({
  apiName: "AwaiGrowthIsekaiAdoptionItonamiRecord",
  displayName: "AwaiGrowthIsekaiAdoptionItonami Record",
  pluralDisplayName: "AwaiGrowthIsekaiAdoptionItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem",
  displayName: "AwaiGrowthIsekaiAdoptionItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthIsekaiAdoptionItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthIsekaiAdoptionYakuwariRecord = defineObject({
  apiName: "AwaiGrowthIsekaiAdoptionYakuwariRecord",
  displayName: "AwaiGrowthIsekaiAdoptionYakuwari Record",
  pluralDisplayName: "AwaiGrowthIsekaiAdoptionYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-isekai-adoption/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem",
  displayName: "AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-growth-marketing/itonami.edn (namespace: itonami)
export const objAwaiGrowthMarketingItonamiRecord = defineObject({
  apiName: "AwaiGrowthMarketingItonamiRecord",
  displayName: "AwaiGrowthMarketingItonami Record",
  pluralDisplayName: "AwaiGrowthMarketingItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-marketing/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthMarketingItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthMarketingItonamiCapabilitiesItem",
  displayName: "AwaiGrowthMarketingItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthMarketingItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-marketing/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthMarketingYakuwariEntry = defineObject({
  apiName: "AwaiGrowthMarketingYakuwariEntry",
  displayName: "AwaiGrowthMarketingYakuwari Entry",
  pluralDisplayName: "AwaiGrowthMarketingYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-murakumo-adoption/itonami.edn (namespace: itonami)
export const objAwaiGrowthMurakumoAdoptionItonamiRecord = defineObject({
  apiName: "AwaiGrowthMurakumoAdoptionItonamiRecord",
  displayName: "AwaiGrowthMurakumoAdoptionItonami Record",
  pluralDisplayName: "AwaiGrowthMurakumoAdoptionItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-murakumo-adoption/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem",
  displayName: "AwaiGrowthMurakumoAdoptionItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthMurakumoAdoptionItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-murakumo-adoption/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthMurakumoAdoptionYakuwariEntry = defineObject({
  apiName: "AwaiGrowthMurakumoAdoptionYakuwariEntry",
  displayName: "AwaiGrowthMurakumoAdoptionYakuwari Entry",
  pluralDisplayName: "AwaiGrowthMurakumoAdoptionYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-node-operations/itonami.edn (namespace: itonami)
export const objAwaiGrowthNodeOperationsItonamiRecord = defineObject({
  apiName: "AwaiGrowthNodeOperationsItonamiRecord",
  displayName: "AwaiGrowthNodeOperationsItonami Record",
  pluralDisplayName: "AwaiGrowthNodeOperationsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-node-operations/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthNodeOperationsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthNodeOperationsItonamiCapabilitiesItem",
  displayName: "AwaiGrowthNodeOperationsItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthNodeOperationsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-node-operations/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthNodeOperationsYakuwariEntry = defineObject({
  apiName: "AwaiGrowthNodeOperationsYakuwariEntry",
  displayName: "AwaiGrowthNodeOperationsYakuwari Entry",
  pluralDisplayName: "AwaiGrowthNodeOperationsYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-sales/itonami.edn (namespace: itonami)
export const objAwaiGrowthSalesItonamiRecord = defineObject({
  apiName: "AwaiGrowthSalesItonamiRecord",
  displayName: "AwaiGrowthSalesItonami Record",
  pluralDisplayName: "AwaiGrowthSalesItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-sales/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthSalesItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthSalesItonamiCapabilitiesItem",
  displayName: "AwaiGrowthSalesItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthSalesItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-sales/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthSalesYakuwariEntry = defineObject({
  apiName: "AwaiGrowthSalesYakuwariEntry",
  displayName: "AwaiGrowthSalesYakuwari Entry",
  pluralDisplayName: "AwaiGrowthSalesYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-steward/itonami.edn (namespace: itonami)
export const objAwaiGrowthStewardItonamiRecord = defineObject({
  apiName: "AwaiGrowthStewardItonamiRecord",
  displayName: "AwaiGrowthStewardItonami Record",
  pluralDisplayName: "AwaiGrowthStewardItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-steward/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthStewardItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthStewardItonamiCapabilitiesItem",
  displayName: "AwaiGrowthStewardItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthStewardItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-steward/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthStewardYakuwariEntry = defineObject({
  apiName: "AwaiGrowthStewardYakuwariEntry",
  displayName: "AwaiGrowthStewardYakuwari Entry",
  pluralDisplayName: "AwaiGrowthStewardYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/itonami.edn (namespace: itonami)
export const objAwaiGrowthX402AdoptionItonamiRecord = defineObject({
  apiName: "AwaiGrowthX402AdoptionItonamiRecord",
  displayName: "AwaiGrowthX402AdoptionItonami Record",
  pluralDisplayName: "AwaiGrowthX402AdoptionItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthX402AdoptionItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthX402AdoptionItonamiCapabilitiesItem",
  displayName: "AwaiGrowthX402AdoptionItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthX402AdoptionItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthX402AdoptionYakuwariRecord = defineObject({
  apiName: "AwaiGrowthX402AdoptionYakuwariRecord",
  displayName: "AwaiGrowthX402AdoptionYakuwari Record",
  pluralDisplayName: "AwaiGrowthX402AdoptionYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiGrowthX402AdoptionYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiGrowthX402AdoptionYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-x402-adoption/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem",
  displayName: "AwaiGrowthX402AdoptionYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiGrowthX402AdoptionYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-growth-yataverse-adoption/itonami.edn (namespace: itonami)
export const objAwaiGrowthYataverseAdoptionItonamiRecord = defineObject({
  apiName: "AwaiGrowthYataverseAdoptionItonamiRecord",
  displayName: "AwaiGrowthYataverseAdoptionItonami Record",
  pluralDisplayName: "AwaiGrowthYataverseAdoptionItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-growth-yataverse-adoption/itonami.edn (namespace: :capabilities)
export const objAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiGrowthYataverseAdoptionItonamiCapabilitiesItem",
  displayName: "AwaiGrowthYataverseAdoptionItonami :capabilities Item",
  pluralDisplayName: "AwaiGrowthYataverseAdoptionItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-growth-yataverse-adoption/yakuwari.edn (namespace: yakuwari)
export const objAwaiGrowthYataverseAdoptionYakuwariEntry = defineObject({
  apiName: "AwaiGrowthYataverseAdoptionYakuwariEntry",
  displayName: "AwaiGrowthYataverseAdoptionYakuwari Entry",
  pluralDisplayName: "AwaiGrowthYataverseAdoptionYakuwari Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-age-requirement.blocked.edn (namespace: request)
export const objExpectedBlockedAgeRequirementBlockedRecord = defineObject({
  apiName: "ExpectedBlockedAgeRequirementBlockedRecord",
  displayName: "ExpectedBlockedAgeRequirementBlocked Record",
  pluralDisplayName: "ExpectedBlockedAgeRequirementBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-age-requirement.blocked.edn (namespace: :checks)
export const objExpectedBlockedAgeRequirementBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedAgeRequirementBlockedChecksItem",
  displayName: "ExpectedBlockedAgeRequirementBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedAgeRequirementBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-closed-vacancy.blocked.edn (namespace: request)
export const objExpectedBlockedClosedVacancyBlockedRecord = defineObject({
  apiName: "ExpectedBlockedClosedVacancyBlockedRecord",
  displayName: "ExpectedBlockedClosedVacancyBlocked Record",
  pluralDisplayName: "ExpectedBlockedClosedVacancyBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-closed-vacancy.blocked.edn (namespace: :checks)
export const objExpectedBlockedClosedVacancyBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedClosedVacancyBlockedChecksItem",
  displayName: "ExpectedBlockedClosedVacancyBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedClosedVacancyBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-external-target.blocked.edn (namespace: request)
export const objExpectedBlockedExternalTargetBlockedRecord = defineObject({
  apiName: "ExpectedBlockedExternalTargetBlockedRecord",
  displayName: "ExpectedBlockedExternalTargetBlocked Record",
  pluralDisplayName: "ExpectedBlockedExternalTargetBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-external-target.blocked.edn (namespace: :checks)
export const objExpectedBlockedExternalTargetBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedExternalTargetBlockedChecksItem",
  displayName: "ExpectedBlockedExternalTargetBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedExternalTargetBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-other-employer.blocked.edn (namespace: request)
export const objExpectedBlockedOtherEmployerBlockedRecord = defineObject({
  apiName: "ExpectedBlockedOtherEmployerBlockedRecord",
  displayName: "ExpectedBlockedOtherEmployerBlocked Record",
  pluralDisplayName: "ExpectedBlockedOtherEmployerBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-other-employer.blocked.edn (namespace: :checks)
export const objExpectedBlockedOtherEmployerBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedOtherEmployerBlockedChecksItem",
  displayName: "ExpectedBlockedOtherEmployerBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedOtherEmployerBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-pay-mismatch.blocked.edn (namespace: request)
export const objExpectedBlockedPayMismatchBlockedRecord = defineObject({
  apiName: "ExpectedBlockedPayMismatchBlockedRecord",
  displayName: "ExpectedBlockedPayMismatchBlocked Record",
  pluralDisplayName: "ExpectedBlockedPayMismatchBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-pay-mismatch.blocked.edn (namespace: :checks)
export const objExpectedBlockedPayMismatchBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedPayMismatchBlockedChecksItem",
  displayName: "ExpectedBlockedPayMismatchBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedPayMismatchBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-recruit-did-primary.blocked.edn (namespace: request)
export const objExpectedBlockedRecruitDidPrimaryBlockedRecord = defineObject({
  apiName: "ExpectedBlockedRecruitDidPrimaryBlockedRecord",
  displayName: "ExpectedBlockedRecruitDidPrimaryBlocked Record",
  pluralDisplayName: "ExpectedBlockedRecruitDidPrimaryBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-recruit-did-primary.blocked.edn (namespace: :checks)
export const objExpectedBlockedRecruitDidPrimaryBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedRecruitDidPrimaryBlockedChecksItem",
  displayName: "ExpectedBlockedRecruitDidPrimaryBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedRecruitDidPrimaryBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-source-consent.blocked.edn (namespace: request)
export const objExpectedBlockedSourceConsentBlockedRecord = defineObject({
  apiName: "ExpectedBlockedSourceConsentBlockedRecord",
  displayName: "ExpectedBlockedSourceConsentBlocked Record",
  pluralDisplayName: "ExpectedBlockedSourceConsentBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-source-consent.blocked.edn (namespace: :checks)
export const objExpectedBlockedSourceConsentBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedSourceConsentBlockedChecksItem",
  displayName: "ExpectedBlockedSourceConsentBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedSourceConsentBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn (namespace: request)
export const objExpectedBlockedUnvettedOriginBlockedRecord = defineObject({
  apiName: "ExpectedBlockedUnvettedOriginBlockedRecord",
  displayName: "ExpectedBlockedUnvettedOriginBlocked Record",
  pluralDisplayName: "ExpectedBlockedUnvettedOriginBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedChecks: string, // :failed-checks
    recruit: string, // :recruit
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn (namespace: :checks)
export const objExpectedBlockedUnvettedOriginBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedUnvettedOriginBlockedChecksItem",
  displayName: "ExpectedBlockedUnvettedOriginBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedUnvettedOriginBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-backend-engineer.plan.edn (namespace: request)
export const objExpectedPublishBackendEngineerPlanRecord = defineObject({
  apiName: "ExpectedPublishBackendEngineerPlanRecord",
  displayName: "ExpectedPublishBackendEngineerPlan Record",
  pluralDisplayName: "ExpectedPublishBackendEngineerPlan Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    sources: string, // :sources
    indexTarget: string, // :index-target
    checks: string, // :checks
    kind: string, // :kind
    recruit: string, // :recruit
    artifact: string, // :artifact
    domain: string, // :domain
    sent: boolean, // :sent?
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-backend-engineer.plan.edn (namespace: :sources)
export const objExpectedPublishBackendEngineerPlanSourcesItem = defineObject({
  apiName: "ExpectedPublishBackendEngineerPlanSourcesItem",
  displayName: "ExpectedPublishBackendEngineerPlan :sources Item",
  pluralDisplayName: "ExpectedPublishBackendEngineerPlan :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-backend-engineer.plan.edn (namespace: :checks)
export const objExpectedPublishBackendEngineerPlanChecksItem = defineObject({
  apiName: "ExpectedPublishBackendEngineerPlanChecksItem",
  displayName: "ExpectedPublishBackendEngineerPlan :checks Item",
  pluralDisplayName: "ExpectedPublishBackendEngineerPlan :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn (namespace: request)
export const objExpectedPublishWarehouseLeadPlanRecord = defineObject({
  apiName: "ExpectedPublishWarehouseLeadPlanRecord",
  displayName: "ExpectedPublishWarehouseLeadPlan Record",
  pluralDisplayName: "ExpectedPublishWarehouseLeadPlan Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    sources: string, // :sources
    indexTarget: string, // :index-target
    checks: string, // :checks
    kind: string, // :kind
    recruit: string, // :recruit
    artifact: string, // :artifact
    domain: string, // :domain
    sent: boolean, // :sent?
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn (namespace: :sources)
export const objExpectedPublishWarehouseLeadPlanSourcesItem = defineObject({
  apiName: "ExpectedPublishWarehouseLeadPlanSourcesItem",
  displayName: "ExpectedPublishWarehouseLeadPlan :sources Item",
  pluralDisplayName: "ExpectedPublishWarehouseLeadPlan :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn (namespace: :checks)
export const objExpectedPublishWarehouseLeadPlanChecksItem = defineObject({
  apiName: "ExpectedPublishWarehouseLeadPlanChecksItem",
  displayName: "ExpectedPublishWarehouseLeadPlan :checks Item",
  pluralDisplayName: "ExpectedPublishWarehouseLeadPlan :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    check: string, // :check
    source: string, // :source
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/refused-candidate-match.refusal.edn (namespace: request)
export const objExpectedRefusedCandidateMatchRefusalRecord = defineObject({
  apiName: "ExpectedRefusedCandidateMatchRefusalRecord",
  displayName: "ExpectedRefusedCandidateMatchRefusal Record",
  pluralDisplayName: "ExpectedRefusedCandidateMatchRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn (namespace: request)
export const objExpectedSearchClojureTokyoSearchRecord = defineObject({
  apiName: "ExpectedSearchClojureTokyoSearchRecord",
  displayName: "ExpectedSearchClojureTokyoSearch Record",
  pluralDisplayName: "ExpectedSearchClojureTokyoSearch Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    query: string, // :query
    hits: string, // :hits
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn (namespace: :hits)
export const objExpectedSearchClojureTokyoSearchHitsItem = defineObject({
  apiName: "ExpectedSearchClojureTokyoSearchHitsItem",
  displayName: "ExpectedSearchClojureTokyoSearch :hits Item",
  pluralDisplayName: "ExpectedSearchClojureTokyoSearch :hits Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    postingid: string, // :postingId
    employer: string, // :employer
    location: string, // :location
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/expected/search-no-hit.search.edn (namespace: request)
export const objExpectedSearchNoHitSearchRecord = defineObject({
  apiName: "ExpectedSearchNoHitSearchRecord",
  displayName: "ExpectedSearchNoHitSearch Record",
  pluralDisplayName: "ExpectedSearchNoHitSearch Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    query: string, // :query
    hits: string, // :hits
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-age-requirement.edn (namespace: request)
export const objRequestsBlockedAgeRequirementRecord = defineObject({
  apiName: "RequestsBlockedAgeRequirementRecord",
  displayName: "RequestsBlockedAgeRequirement Record",
  pluralDisplayName: "RequestsBlockedAgeRequirement Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-closed-vacancy.edn (namespace: request)
export const objRequestsBlockedClosedVacancyRecord = defineObject({
  apiName: "RequestsBlockedClosedVacancyRecord",
  displayName: "RequestsBlockedClosedVacancy Record",
  pluralDisplayName: "RequestsBlockedClosedVacancy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-external-target.edn (namespace: request)
export const objRequestsBlockedExternalTargetRecord = defineObject({
  apiName: "RequestsBlockedExternalTargetRecord",
  displayName: "RequestsBlockedExternalTarget Record",
  pluralDisplayName: "RequestsBlockedExternalTarget Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-other-employer.edn (namespace: request)
export const objRequestsBlockedOtherEmployerRecord = defineObject({
  apiName: "RequestsBlockedOtherEmployerRecord",
  displayName: "RequestsBlockedOtherEmployer Record",
  pluralDisplayName: "RequestsBlockedOtherEmployer Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-pay-mismatch.edn (namespace: request)
export const objRequestsBlockedPayMismatchRecord = defineObject({
  apiName: "RequestsBlockedPayMismatchRecord",
  displayName: "RequestsBlockedPayMismatch Record",
  pluralDisplayName: "RequestsBlockedPayMismatch Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-recruit-did-primary.edn (namespace: request)
export const objRequestsBlockedRecruitDidPrimaryRecord = defineObject({
  apiName: "RequestsBlockedRecruitDidPrimaryRecord",
  displayName: "RequestsBlockedRecruitDidPrimary Record",
  pluralDisplayName: "RequestsBlockedRecruitDidPrimary Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-source-consent.edn (namespace: request)
export const objRequestsBlockedSourceConsentRecord = defineObject({
  apiName: "RequestsBlockedSourceConsentRecord",
  displayName: "RequestsBlockedSourceConsent Record",
  pluralDisplayName: "RequestsBlockedSourceConsent Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-unvetted-origin.edn (namespace: request)
export const objRequestsBlockedUnvettedOriginRecord = defineObject({
  apiName: "RequestsBlockedUnvettedOriginRecord",
  displayName: "RequestsBlockedUnvettedOrigin Record",
  pluralDisplayName: "RequestsBlockedUnvettedOrigin Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/publish-backend-engineer.edn (namespace: request)
export const objRequestsPublishBackendEngineerRecord = defineObject({
  apiName: "RequestsPublishBackendEngineerRecord",
  displayName: "RequestsPublishBackendEngineer Record",
  pluralDisplayName: "RequestsPublishBackendEngineer Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    onBehalfOf: string, // :on-behalf-of
    requesterOrgDid: string, // :requester-org-did
    dataOrigin: string, // :data/origin
    target: string, // :target
    computedAt: string, // :computed-at
    attestations: string, // :attestations
    posting: string, // :posting
    announcement: string, // :announcement
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/publish-warehouse-lead.edn (namespace: request)
export const objRequestsPublishWarehouseLeadRecord = defineObject({
  apiName: "RequestsPublishWarehouseLeadRecord",
  displayName: "RequestsPublishWarehouseLead Record",
  pluralDisplayName: "RequestsPublishWarehouseLead Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/refused-candidate-match.edn (namespace: request)
export const objRequestsRefusedCandidateMatchRecord = defineObject({
  apiName: "RequestsRefusedCandidateMatchRecord",
  displayName: "RequestsRefusedCandidateMatch Record",
  pluralDisplayName: "RequestsRefusedCandidateMatch Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    announcement: string, // :announcement
    attestations: string, // :attestations
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    computedAt: string, // :computed-at
    requesterOrgDid: string, // :requester-org-did
    kind: string, // :kind
    target: string, // :target
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/search-clojure-tokyo.edn (namespace: request)
export const objRequestsSearchClojureTokyoRecord = defineObject({
  apiName: "RequestsSearchClojureTokyoRecord",
  displayName: "RequestsSearchClojureTokyo Record",
  pluralDisplayName: "RequestsSearchClojureTokyo Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    query: string, // :query
    requestId: string, // :request/id
  },
});

// Source: itonami/profiles/awai-hiring-ops/fixtures/requests/search-no-hit.edn (namespace: request)
export const objRequestsSearchNoHitRecord = defineObject({
  apiName: "RequestsSearchNoHitRecord",
  displayName: "RequestsSearchNoHit Record",
  pluralDisplayName: "RequestsSearchNoHit Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    query: string, // :query
    requestId: string, // :request/id
  },
});

// Source: itonami/profiles/awai-hiring-ops/itonami.edn (namespace: org)
export const objAwaiHiringOpsItonamiRecord = defineObject({
  apiName: "AwaiHiringOpsItonamiRecord",
  displayName: "AwaiHiringOpsItonami Record",
  pluralDisplayName: "AwaiHiringOpsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-hiring-ops/itonami.edn (namespace: :capabilities)
export const objAwaiHiringOpsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiHiringOpsItonamiCapabilitiesItem",
  displayName: "AwaiHiringOpsItonami :capabilities Item",
  pluralDisplayName: "AwaiHiringOpsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-hiring-ops/yakuwari.edn (namespace: yakuwari)
export const objAwaiHiringOpsYakuwariRecord = defineObject({
  apiName: "AwaiHiringOpsYakuwariRecord",
  displayName: "AwaiHiringOpsYakuwari Record",
  pluralDisplayName: "AwaiHiringOpsYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-hiring-ops/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiHiringOpsYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiHiringOpsYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiHiringOpsYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiHiringOpsYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-hiring-ops/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiHiringOpsYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiHiringOpsYakuwariYakuwariRunnersItem",
  displayName: "AwaiHiringOpsYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiHiringOpsYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn (namespace: request)
export const objExpectedApplyBackendEngineerDraftRecord = defineObject({
  apiName: "ExpectedApplyBackendEngineerDraftRecord",
  displayName: "ExpectedApplyBackendEngineerDraft Record",
  pluralDisplayName: "ExpectedApplyBackendEngineerDraft Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    sources: string, // :sources
    checks: string, // :checks
    status: string, // :status
    kind: string, // :kind
    artifact: string, // :artifact
    domain: string, // :domain
    sent: boolean, // :sent?
    producedBy: string, // :produced-by
    match: string, // :match
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn (namespace: :sources)
export const objExpectedApplyBackendEngineerDraftSourcesItem = defineObject({
  apiName: "ExpectedApplyBackendEngineerDraftSourcesItem",
  displayName: "ExpectedApplyBackendEngineerDraft :sources Item",
  pluralDisplayName: "ExpectedApplyBackendEngineerDraft :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn (namespace: :checks)
export const objExpectedApplyBackendEngineerDraftChecksItem = defineObject({
  apiName: "ExpectedApplyBackendEngineerDraftChecksItem",
  displayName: "ExpectedApplyBackendEngineerDraft :checks Item",
  pluralDisplayName: "ExpectedApplyBackendEngineerDraft :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn (namespace: request)
export const objExpectedBlockedAgeCriterionBlockedRecord = defineObject({
  apiName: "ExpectedBlockedAgeCriterionBlockedRecord",
  displayName: "ExpectedBlockedAgeCriterionBlocked Record",
  pluralDisplayName: "ExpectedBlockedAgeCriterionBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedGates: string, // :failed-gates
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn (namespace: :checks)
export const objExpectedBlockedAgeCriterionBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedAgeCriterionBlockedChecksItem",
  displayName: "ExpectedBlockedAgeCriterionBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedAgeCriterionBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-auto-apply.blocked.edn (namespace: request)
export const objExpectedBlockedAutoApplyBlockedRecord = defineObject({
  apiName: "ExpectedBlockedAutoApplyBlockedRecord",
  displayName: "ExpectedBlockedAutoApplyBlocked Record",
  pluralDisplayName: "ExpectedBlockedAutoApplyBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedGates: string, // :failed-gates
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-auto-apply.blocked.edn (namespace: :checks)
export const objExpectedBlockedAutoApplyBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedAutoApplyBlockedChecksItem",
  displayName: "ExpectedBlockedAutoApplyBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedAutoApplyBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn (namespace: request)
export const objExpectedBlockedOtherSeekerBlockedRecord = defineObject({
  apiName: "ExpectedBlockedOtherSeekerBlockedRecord",
  displayName: "ExpectedBlockedOtherSeekerBlocked Record",
  pluralDisplayName: "ExpectedBlockedOtherSeekerBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedGates: string, // :failed-gates
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn (namespace: :checks)
export const objExpectedBlockedOtherSeekerBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedOtherSeekerBlockedChecksItem",
  displayName: "ExpectedBlockedOtherSeekerBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedOtherSeekerBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-scraped-posting.blocked.edn (namespace: request)
export const objExpectedBlockedScrapedPostingBlockedRecord = defineObject({
  apiName: "ExpectedBlockedScrapedPostingBlockedRecord",
  displayName: "ExpectedBlockedScrapedPostingBlocked Record",
  pluralDisplayName: "ExpectedBlockedScrapedPostingBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedGates: string, // :failed-gates
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-scraped-posting.blocked.edn (namespace: :checks)
export const objExpectedBlockedScrapedPostingBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedScrapedPostingBlockedChecksItem",
  displayName: "ExpectedBlockedScrapedPostingBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedScrapedPostingBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn (namespace: request)
export const objExpectedBlockedUncitedClaimBlockedRecord = defineObject({
  apiName: "ExpectedBlockedUncitedClaimBlockedRecord",
  displayName: "ExpectedBlockedUncitedClaimBlocked Record",
  pluralDisplayName: "ExpectedBlockedUncitedClaimBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedGates: string, // :failed-gates
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn (namespace: :checks)
export const objExpectedBlockedUncitedClaimBlockedChecksItem = defineObject({
  apiName: "ExpectedBlockedUncitedClaimBlockedChecksItem",
  displayName: "ExpectedBlockedUncitedClaimBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedUncitedClaimBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn (namespace: request)
export const objExpectedBlockedUnvettedOriginBlockedRecord2 = defineObject({
  apiName: "ExpectedBlockedUnvettedOriginBlockedRecord2",
  displayName: "ExpectedBlockedUnvettedOriginBlocked Record",
  pluralDisplayName: "ExpectedBlockedUnvettedOriginBlocked Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    failedGates: string, // :failed-gates
    checks: string, // :checks
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn (namespace: :checks)
export const objExpectedBlockedUnvettedOriginBlockedChecksItem2 = defineObject({
  apiName: "ExpectedBlockedUnvettedOriginBlockedChecksItem2",
  displayName: "ExpectedBlockedUnvettedOriginBlocked :checks Item",
  pluralDisplayName: "ExpectedBlockedUnvettedOriginBlocked :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gate: string, // :gate
    step: string, // :step
    result: string, // :result
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/expected/refused-placement-kind.refusal.edn (namespace: request)
export const objExpectedRefusedPlacementKindRefusalRecord = defineObject({
  apiName: "ExpectedRefusedPlacementKindRefusalRecord",
  displayName: "ExpectedRefusedPlacementKindRefusal Record",
  pluralDisplayName: "ExpectedRefusedPlacementKindRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/apply-backend-engineer.edn (namespace: request)
export const objRequestsApplyBackendEngineerRecord = defineObject({
  apiName: "RequestsApplyBackendEngineerRecord",
  displayName: "RequestsApplyBackendEngineer Record",
  pluralDisplayName: "RequestsApplyBackendEngineer Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    onBehalfOf: string, // :on-behalf-of
    dataOrigin: string, // :data/origin
    action: string, // :action
    seeker: string, // :seeker
    posting: string, // :posting
    matchCriteria: string, // :match-criteria
    letter: string, // :letter
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-age-criterion.edn (namespace: request)
export const objRequestsBlockedAgeCriterionRecord = defineObject({
  apiName: "RequestsBlockedAgeCriterionRecord",
  displayName: "RequestsBlockedAgeCriterion Record",
  pluralDisplayName: "RequestsBlockedAgeCriterion Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-auto-apply.edn (namespace: request)
export const objRequestsBlockedAutoApplyRecord = defineObject({
  apiName: "RequestsBlockedAutoApplyRecord",
  displayName: "RequestsBlockedAutoApply Record",
  pluralDisplayName: "RequestsBlockedAutoApply Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-other-seeker.edn (namespace: request)
export const objRequestsBlockedOtherSeekerRecord = defineObject({
  apiName: "RequestsBlockedOtherSeekerRecord",
  displayName: "RequestsBlockedOtherSeeker Record",
  pluralDisplayName: "RequestsBlockedOtherSeeker Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-scraped-posting.edn (namespace: request)
export const objRequestsBlockedScrapedPostingRecord = defineObject({
  apiName: "RequestsBlockedScrapedPostingRecord",
  displayName: "RequestsBlockedScrapedPosting Record",
  pluralDisplayName: "RequestsBlockedScrapedPosting Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-uncited-claim.edn (namespace: request)
export const objRequestsBlockedUncitedClaimRecord = defineObject({
  apiName: "RequestsBlockedUncitedClaimRecord",
  displayName: "RequestsBlockedUncitedClaim Record",
  pluralDisplayName: "RequestsBlockedUncitedClaim Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-unvetted-origin.edn (namespace: request)
export const objRequestsBlockedUnvettedOriginRecord2 = defineObject({
  apiName: "RequestsBlockedUnvettedOriginRecord2",
  displayName: "RequestsBlockedUnvettedOrigin Record",
  pluralDisplayName: "RequestsBlockedUnvettedOrigin Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/fixtures/requests/refused-placement-kind.edn (namespace: request)
export const objRequestsRefusedPlacementKindRecord = defineObject({
  apiName: "RequestsRefusedPlacementKindRecord",
  displayName: "RequestsRefusedPlacementKind Record",
  pluralDisplayName: "RequestsRefusedPlacementKind Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    letter: string, // :letter
    matchCriteria: string, // :match-criteria
    dataOrigin: string, // :data/origin
    onBehalfOf: string, // :on-behalf-of
    seeker: string, // :seeker
    kind: string, // :kind
    action: string, // :action
    posting: string, // :posting
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/itonami.edn (namespace: org)
export const objAwaiJobSeekerOpsItonamiRecord = defineObject({
  apiName: "AwaiJobSeekerOpsItonamiRecord",
  displayName: "AwaiJobSeekerOpsItonami Record",
  pluralDisplayName: "AwaiJobSeekerOpsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/itonami.edn (namespace: :capabilities)
export const objAwaiJobSeekerOpsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiJobSeekerOpsItonamiCapabilitiesItem",
  displayName: "AwaiJobSeekerOpsItonami :capabilities Item",
  pluralDisplayName: "AwaiJobSeekerOpsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/yakuwari.edn (namespace: yakuwari)
export const objAwaiJobSeekerOpsYakuwariRecord = defineObject({
  apiName: "AwaiJobSeekerOpsYakuwariRecord",
  displayName: "AwaiJobSeekerOpsYakuwari Record",
  pluralDisplayName: "AwaiJobSeekerOpsYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiJobSeekerOpsYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiJobSeekerOpsYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-job-seeker-ops/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiJobSeekerOpsYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiJobSeekerOpsYakuwariYakuwariRunnersItem",
  displayName: "AwaiJobSeekerOpsYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiJobSeekerOpsYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-op-approver/itonami.edn (namespace: itonami)
export const objAwaiOpApproverItonamiRecord = defineObject({
  apiName: "AwaiOpApproverItonamiRecord",
  displayName: "AwaiOpApproverItonami Record",
  pluralDisplayName: "AwaiOpApproverItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    orgGithub: string, // :org/github
    orgUnit: string, // :org/unit
    awaiBusiness: string, // :awai/business
    invocation: string, // :invocation
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    ids: string, // :ids
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
  },
});

// Source: itonami/profiles/awai-op-approver/itonami.edn (namespace: :capabilities)
export const objAwaiOpApproverItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiOpApproverItonamiCapabilitiesItem",
  displayName: "AwaiOpApproverItonami :capabilities Item",
  pluralDisplayName: "AwaiOpApproverItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-op-approver/yakuwari.edn (namespace: yakuwari)
export const objAwaiOpApproverYakuwariRecord = defineObject({
  apiName: "AwaiOpApproverYakuwariRecord",
  displayName: "AwaiOpApproverYakuwari Record",
  pluralDisplayName: "AwaiOpApproverYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-op-approver/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiOpApproverYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiOpApproverYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiOpApproverYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiOpApproverYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-op-approver/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiOpApproverYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiOpApproverYakuwariYakuwariRunnersItem",
  displayName: "AwaiOpApproverYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiOpApproverYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-public-funds/data/cofog-map.edn (namespace: map)
export const objDataCofogMapRecord = defineObject({
  apiName: "DataCofogMapRecord",
  displayName: "DataCofogMap Record",
  pluralDisplayName: "DataCofogMap Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    mapVersion: string, // :map/version
    mapBasis: string, // :map/basis
    cofogDivisions: string, // :cofog/divisions
    codes: string, // :codes
  },
});

// Source: itonami/profiles/awai-public-funds/data/ministries.edn (namespace: roster)
export const objDataMinistriesRecord = defineObject({
  apiName: "DataMinistriesRecord",
  displayName: "DataMinistries Record",
  pluralDisplayName: "DataMinistries Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    rosterSource: string, // :roster/source
    ministries: string, // :ministries
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2023-year-refused.refusal.edn (namespace: request)
export const objExpectedJpFy2023YearRefusedRefusalRecord = defineObject({
  apiName: "ExpectedJpFy2023YearRefusedRefusalRecord",
  displayName: "ExpectedJpFy2023YearRefusedRefusal Record",
  pluralDisplayName: "ExpectedJpFy2023YearRefusedRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-digest-refused.refusal.edn (namespace: request)
export const objExpectedJpFy2024DigestRefusedRefusalRecord = defineObject({
  apiName: "ExpectedJpFy2024DigestRefusedRefusalRecord",
  displayName: "ExpectedJpFy2024DigestRefusedRefusal Record",
  pluralDisplayName: "ExpectedJpFy2024DigestRefusedRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
    source: string, // :source
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn (namespace: request)
export const objExpectedJpFy2024GeneralResultRecord = defineObject({
  apiName: "ExpectedJpFy2024GeneralResultRecord",
  displayName: "ExpectedJpFy2024GeneralResult Record",
  pluralDisplayName: "ExpectedJpFy2024GeneralResult Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    requestId: string, // :request/id
    unit: string, // :unit
    sources: string, // :sources
    sourceRows: string, // :source-rows
    cofogMap: string, // :cofog-map
    checks: string, // :checks
    scope: string, // :scope
    totals: string, // :totals
    rows: string, // :rows
    kind: string, // :kind
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn (namespace: :sources)
export const objExpectedJpFy2024GeneralResultSourcesItem = defineObject({
  apiName: "ExpectedJpFy2024GeneralResultSourcesItem",
  displayName: "ExpectedJpFy2024GeneralResult :sources Item",
  pluralDisplayName: "ExpectedJpFy2024GeneralResult :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    publisher: string, // :publisher
    license: string, // :license
    verifiedSha256: boolean, // :verified-sha256
    file: string, // :file
    archiveSha256: string, // :archive-sha256
    url: string, // :url
    sha256: string, // :sha256
    fetchedAt: string, // :fetched-at
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn (namespace: :checks)
export const objExpectedJpFy2024GeneralResultChecksItem = defineObject({
  apiName: "ExpectedJpFy2024GeneralResultChecksItem",
  displayName: "ExpectedJpFy2024GeneralResult :checks Item",
  pluralDisplayName: "ExpectedJpFy2024GeneralResult :checks Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    rowsChecked: integer, // :rows-checked
    result: string, // :result
    differing: string, // :differing
    byMinistry: string, // :by-ministry
    onlyInInitial: string, // :only-in-initial
    onlyInOutturn: string, // :only-in-outturn
    withoutDid: string, // :without-did
    unmapped: string, // :unmapped
    unknown: string, // :unknown
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn (namespace: :rows)
export const objExpectedJpFy2024GeneralResultRowsItem = defineObject({
  apiName: "ExpectedJpFy2024GeneralResultRowsItem",
  displayName: "ExpectedJpFy2024GeneralResult :rows Item",
  pluralDisplayName: "ExpectedJpFy2024GeneralResult :rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    initialBudget: string, // :initial-budget
    cofog: string, // :cofog
    spent: string, // :spent
    unused: string, // :unused
    carriedOut: string, // :carried-out
    currentBudget: string, // :current-budget
    did: string, // :did
    outturnBudget: string, // :outturn-budget
    ministry: string, // :ministry
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/expected/rank-ministries-refused.refusal.edn (namespace: request)
export const objExpectedRankMinistriesRefusedRefusalRecord = defineObject({
  apiName: "ExpectedRankMinistriesRefusedRefusalRecord",
  displayName: "ExpectedRankMinistriesRefusedRefusal Record",
  pluralDisplayName: "ExpectedRankMinistriesRefusedRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    reason: string, // :reason
    detail: string, // :detail
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2023-year-refused.edn (namespace: request)
export const objRequestsJpFy2023YearRefusedRecord = defineObject({
  apiName: "RequestsJpFy2023YearRefusedRecord",
  displayName: "RequestsJpFy2023YearRefused Record",
  pluralDisplayName: "RequestsJpFy2023YearRefused Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    scope: string, // :scope
    sources: string, // :sources
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2023-year-refused.edn (namespace: :sources)
export const objRequestsJpFy2023YearRefusedSourcesItem = defineObject({
  apiName: "RequestsJpFy2023YearRefusedSourcesItem",
  displayName: "RequestsJpFy2023YearRefused :sources Item",
  pluralDisplayName: "RequestsJpFy2023YearRefused :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    file: string, // :file
    publisher: string, // :publisher
    url: string, // :url
    archiveSha256: string, // :archive-sha256
    fetchedAt: string, // :fetched-at
    license: string, // :license
    sha256: string, // :sha256
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn (namespace: request)
export const objRequestsJpFy2024DigestRefusedRecord = defineObject({
  apiName: "RequestsJpFy2024DigestRefusedRecord",
  displayName: "RequestsJpFy2024DigestRefused Record",
  pluralDisplayName: "RequestsJpFy2024DigestRefused Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    scope: string, // :scope
    sources: string, // :sources
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn (namespace: :sources)
export const objRequestsJpFy2024DigestRefusedSourcesItem = defineObject({
  apiName: "RequestsJpFy2024DigestRefusedSourcesItem",
  displayName: "RequestsJpFy2024DigestRefused :sources Item",
  pluralDisplayName: "RequestsJpFy2024DigestRefused :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    file: string, // :file
    publisher: string, // :publisher
    url: string, // :url
    archiveSha256: string, // :archive-sha256
    fetchedAt: string, // :fetched-at
    license: string, // :license
    sha256: string, // :sha256
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-general.edn (namespace: request)
export const objRequestsJpFy2024GeneralRecord = defineObject({
  apiName: "RequestsJpFy2024GeneralRecord",
  displayName: "RequestsJpFy2024General Record",
  pluralDisplayName: "RequestsJpFy2024General Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    scope: string, // :scope
    sources: string, // :sources
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-general.edn (namespace: :sources)
export const objRequestsJpFy2024GeneralSourcesItem = defineObject({
  apiName: "RequestsJpFy2024GeneralSourcesItem",
  displayName: "RequestsJpFy2024General :sources Item",
  pluralDisplayName: "RequestsJpFy2024General :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    file: string, // :file
    publisher: string, // :publisher
    url: string, // :url
    archiveSha256: string, // :archive-sha256
    fetchedAt: string, // :fetched-at
    license: string, // :license
    sha256: string, // :sha256
  },
});

// Source: itonami/profiles/awai-public-funds/fixtures/requests/rank-ministries-refused.edn (namespace: request)
export const objRequestsRankMinistriesRefusedRecord = defineObject({
  apiName: "RequestsRankMinistriesRefusedRecord",
  displayName: "RequestsRankMinistriesRefused Record",
  pluralDisplayName: "RequestsRankMinistriesRefused Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    scope: string, // :scope
    sources: string, // :sources
  },
});

// Source: itonami/profiles/awai-public-funds/itonami.edn (namespace: org)
export const objAwaiPublicFundsItonamiRecord = defineObject({
  apiName: "AwaiPublicFundsItonamiRecord",
  displayName: "AwaiPublicFundsItonami Record",
  pluralDisplayName: "AwaiPublicFundsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-public-funds/itonami.edn (namespace: :capabilities)
export const objAwaiPublicFundsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiPublicFundsItonamiCapabilitiesItem",
  displayName: "AwaiPublicFundsItonami :capabilities Item",
  pluralDisplayName: "AwaiPublicFundsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-public-funds/yakuwari.edn (namespace: yakuwari)
export const objAwaiPublicFundsYakuwariRecord = defineObject({
  apiName: "AwaiPublicFundsYakuwariRecord",
  displayName: "AwaiPublicFundsYakuwari Record",
  pluralDisplayName: "AwaiPublicFundsYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-public-funds/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiPublicFundsYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiPublicFundsYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiPublicFundsYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiPublicFundsYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-public-funds/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiPublicFundsYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiPublicFundsYakuwariYakuwariRunnersItem",
  displayName: "AwaiPublicFundsYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiPublicFundsYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/place-order-refused.refusal.edn (namespace: request)
export const objExpectedPlaceOrderRefusedRefusalRecord = defineObject({
  apiName: "ExpectedPlaceOrderRefusedRefusalRecord",
  displayName: "ExpectedPlaceOrderRefusedRefusal Record",
  pluralDisplayName: "ExpectedPlaceOrderRefusedRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reason: string, // :reason
    detail: string, // :detail
    requestId: string, // :request/id
    kind: string, // :kind
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn (namespace: request)
export const objExpectedReconcileHoldingsResultRecord = defineObject({
  apiName: "ExpectedReconcileHoldingsResultRecord",
  displayName: "ExpectedReconcileHoldingsResult Record",
  pluralDisplayName: "ExpectedReconcileHoldingsResult Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    statement: string, // :statement
    requestId: string, // :request/id
    sources: string, // :sources
    lines: string, // :lines
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn (namespace: :sources)
export const objExpectedReconcileHoldingsResultSourcesItem = defineObject({
  apiName: "ExpectedReconcileHoldingsResultSourcesItem",
  displayName: "ExpectedReconcileHoldingsResult :sources Item",
  pluralDisplayName: "ExpectedReconcileHoldingsResult :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn (namespace: :lines)
export const objExpectedReconcileHoldingsResultLinesItem = defineObject({
  apiName: "ExpectedReconcileHoldingsResultLinesItem",
  displayName: "ExpectedReconcileHoldingsResult :lines Item",
  pluralDisplayName: "ExpectedReconcileHoldingsResult :lines Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    isin: string, // :isin
    statement: string, // :statement
    holder: string, // :holder
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn (namespace: request)
export const objExpectedReconcileSettlementIsoResultRecord = defineObject({
  apiName: "ExpectedReconcileSettlementIsoResultRecord",
  displayName: "ExpectedReconcileSettlementIsoResult Record",
  pluralDisplayName: "ExpectedReconcileSettlementIsoResult Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    settled: boolean, // :settled?
    instructionTxId: string, // :instruction-tx-id
    requestId: string, // :request/id
    sources: string, // :sources
    confirmations: string, // :confirmations
    messages: string, // :messages
    status: string, // :status
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn (namespace: :sources)
export const objExpectedReconcileSettlementIsoResultSourcesItem = defineObject({
  apiName: "ExpectedReconcileSettlementIsoResultSourcesItem",
  displayName: "ExpectedReconcileSettlementIsoResult :sources Item",
  pluralDisplayName: "ExpectedReconcileSettlementIsoResult :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn (namespace: :confirmations)
export const objExpectedReconcileSettlementIsoResultConfirmationsItem = defineObject({
  apiName: "ExpectedReconcileSettlementIsoResultConfirmationsItem",
  displayName: "ExpectedReconcileSettlementIsoResult :confirmations Item",
  pluralDisplayName: "ExpectedReconcileSettlementIsoResult :confirmations Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    message: string, // :message
    effectiveSettlementDate: string, // :effective-settlement-date
    differences: string, // :differences
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn (namespace: :messages)
export const objExpectedReconcileSettlementIsoResultMessagesItem = defineObject({
  apiName: "ExpectedReconcileSettlementIsoResultMessagesItem",
  displayName: "ExpectedReconcileSettlementIsoResult :messages Item",
  pluralDisplayName: "ExpectedReconcileSettlementIsoResult :messages Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    message: string, // :message
    bodySha256: string, // :body-sha256
    refersToInstruction: boolean, // :refers-to-instruction?
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn (namespace: :status)
export const objExpectedReconcileSettlementIsoResultStatusItem = defineObject({
  apiName: "ExpectedReconcileSettlementIsoResultStatusItem",
  displayName: "ExpectedReconcileSettlementIsoResult :status Item",
  pluralDisplayName: "ExpectedReconcileSettlementIsoResult :status Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    message: string, // :message
    status: string, // :status
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn (namespace: request)
export const objExpectedReconcileSettlementMtDiffResultRecord = defineObject({
  apiName: "ExpectedReconcileSettlementMtDiffResultRecord",
  displayName: "ExpectedReconcileSettlementMtDiffResult Record",
  pluralDisplayName: "ExpectedReconcileSettlementMtDiffResult Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    settled: boolean, // :settled?
    instructionTxId: string, // :instruction-tx-id
    requestId: string, // :request/id
    sources: string, // :sources
    confirmations: string, // :confirmations
    messages: string, // :messages
    status: string, // :status
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn (namespace: :sources)
export const objExpectedReconcileSettlementMtDiffResultSourcesItem = defineObject({
  apiName: "ExpectedReconcileSettlementMtDiffResultSourcesItem",
  displayName: "ExpectedReconcileSettlementMtDiffResult :sources Item",
  pluralDisplayName: "ExpectedReconcileSettlementMtDiffResult :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn (namespace: :confirmations)
export const objExpectedReconcileSettlementMtDiffResultConfirmationsItem = defineObject({
  apiName: "ExpectedReconcileSettlementMtDiffResultConfirmationsItem",
  displayName: "ExpectedReconcileSettlementMtDiffResult :confirmations Item",
  pluralDisplayName: "ExpectedReconcileSettlementMtDiffResult :confirmations Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    message: string, // :message
    effectiveSettlementDate: string, // :effective-settlement-date
    differences: string, // :differences
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn (namespace: :messages)
export const objExpectedReconcileSettlementMtDiffResultMessagesItem = defineObject({
  apiName: "ExpectedReconcileSettlementMtDiffResultMessagesItem",
  displayName: "ExpectedReconcileSettlementMtDiffResult :messages Item",
  pluralDisplayName: "ExpectedReconcileSettlementMtDiffResult :messages Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    message: string, // :message
    bodySha256: string, // :body-sha256
    refersToInstruction: boolean, // :refers-to-instruction?
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn (namespace: :status)
export const objExpectedReconcileSettlementMtDiffResultStatusItem = defineObject({
  apiName: "ExpectedReconcileSettlementMtDiffResultStatusItem",
  displayName: "ExpectedReconcileSettlementMtDiffResult :status Item",
  pluralDisplayName: "ExpectedReconcileSettlementMtDiffResult :status Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    message: string, // :message
    status: string, // :status
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn (namespace: request)
export const objExpectedSese023ReceiveApmtResultRecord = defineObject({
  apiName: "ExpectedSese023ReceiveApmtResultRecord",
  displayName: "ExpectedSese023ReceiveApmtResult Record",
  pluralDisplayName: "ExpectedSese023ReceiveApmtResult Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    openPoints: string, // :open-points
    comparison: string, // :comparison
    requestId: string, // :request/id
    sources: string, // :sources
    kind: string, // :kind
    domain: string, // :domain
    sent: boolean, // :sent?
    validation: string, // :validation
    producedBy: string, // :produced-by
    message: string, // :message
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn (namespace: :sources)
export const objExpectedSese023ReceiveApmtResultSourcesItem = defineObject({
  apiName: "ExpectedSese023ReceiveApmtResultSourcesItem",
  displayName: "ExpectedSese023ReceiveApmtResult :sources Item",
  pluralDisplayName: "ExpectedSese023ReceiveApmtResult :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestSha256: string, // :request-sha256
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn (namespace: :validation)
export const objExpectedSese023ReceiveApmtResultValidationItem = defineObject({
  apiName: "ExpectedSese023ReceiveApmtResultValidationItem",
  displayName: "ExpectedSese023ReceiveApmtResult :validation Item",
  pluralDisplayName: "ExpectedSese023ReceiveApmtResult :validation Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    level: string, // :level
    rule: string, // :rule
    result: string, // :result
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/expected/sese023-refused-isin.refusal.edn (namespace: request)
export const objExpectedSese023RefusedIsinRefusalRecord = defineObject({
  apiName: "ExpectedSese023RefusedIsinRefusalRecord",
  displayName: "ExpectedSese023RefusedIsinRefusal Record",
  pluralDisplayName: "ExpectedSese023RefusedIsinRefusal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reason: string, // :reason
    detail: string, // :detail
    requestId: string, // :request/id
    kind: string, // :kind
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/place-order-refused.edn (namespace: request)
export const objRequestsPlaceOrderRefusedRecord = defineObject({
  apiName: "RequestsPlaceOrderRefusedRecord",
  displayName: "RequestsPlaceOrderRefused Record",
  pluralDisplayName: "RequestsPlaceOrderRefused Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn (namespace: request)
export const objRequestsReconcileHoldingsRecord = defineObject({
  apiName: "RequestsReconcileHoldingsRecord",
  displayName: "RequestsReconcileHoldings Record",
  pluralDisplayName: "RequestsReconcileHoldings Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    positions: string, // :positions
    messages: string, // :messages
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn (namespace: :positions)
export const objRequestsReconcileHoldingsPositionsItem = defineObject({
  apiName: "RequestsReconcileHoldingsPositionsItem",
  displayName: "RequestsReconcileHoldings :positions Item",
  pluralDisplayName: "RequestsReconcileHoldings :positions Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    isin: string, // :isin
    quantity: string, // :quantity
    short: boolean, // :short?
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-settlement-iso.edn (namespace: request)
export const objRequestsReconcileSettlementIsoRecord = defineObject({
  apiName: "RequestsReconcileSettlementIsoRecord",
  displayName: "RequestsReconcileSettlementIso Record",
  pluralDisplayName: "RequestsReconcileSettlementIso Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    instruction: string, // :instruction
    messages: string, // :messages
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-settlement-mt-diff.edn (namespace: request)
export const objRequestsReconcileSettlementMtDiffRecord = defineObject({
  apiName: "RequestsReconcileSettlementMtDiffRecord",
  displayName: "RequestsReconcileSettlementMtDiff Record",
  pluralDisplayName: "RequestsReconcileSettlementMtDiff Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    instruction: string, // :instruction
    messages: string, // :messages
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/sese023-receive-apmt.edn (namespace: request)
export const objRequestsSese023ReceiveApmtRecord = defineObject({
  apiName: "RequestsSese023ReceiveApmtRecord",
  displayName: "RequestsSese023ReceiveApmt Record",
  pluralDisplayName: "RequestsSese023ReceiveApmt Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
    mt: string, // :mt
  },
});

// Source: itonami/profiles/awai-securities-ops/fixtures/requests/sese023-refused-isin.edn (namespace: request)
export const objRequestsSese023RefusedIsinRecord = defineObject({
  apiName: "RequestsSese023RefusedIsinRecord",
  displayName: "RequestsSese023RefusedIsin Record",
  pluralDisplayName: "RequestsSese023RefusedIsin Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    requestId: string, // :request/id
    kind: string, // :kind
    params: string, // :params
  },
});

// Source: itonami/profiles/awai-securities-ops/itonami.edn (namespace: org)
export const objAwaiSecuritiesOpsItonamiRecord = defineObject({
  apiName: "AwaiSecuritiesOpsItonamiRecord",
  displayName: "AwaiSecuritiesOpsItonami Record",
  pluralDisplayName: "AwaiSecuritiesOpsItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-securities-ops/itonami.edn (namespace: :capabilities)
export const objAwaiSecuritiesOpsItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiSecuritiesOpsItonamiCapabilitiesItem",
  displayName: "AwaiSecuritiesOpsItonami :capabilities Item",
  pluralDisplayName: "AwaiSecuritiesOpsItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-securities-ops/yakuwari.edn (namespace: yakuwari)
export const objAwaiSecuritiesOpsYakuwariRecord = defineObject({
  apiName: "AwaiSecuritiesOpsYakuwariRecord",
  displayName: "AwaiSecuritiesOpsYakuwari Record",
  pluralDisplayName: "AwaiSecuritiesOpsYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-securities-ops/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiSecuritiesOpsYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiSecuritiesOpsYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-securities-ops/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiSecuritiesOpsYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiSecuritiesOpsYakuwariYakuwariRunnersItem",
  displayName: "AwaiSecuritiesOpsYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiSecuritiesOpsYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/awai-web-research/fixtures/expected/bundle.edn (namespace: bundle)
export const objExpectedBundleRecord = defineObject({
  apiName: "ExpectedBundleRecord",
  displayName: "ExpectedBundle Record",
  pluralDisplayName: "ExpectedBundle Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kind: string, // :kind
    snapshots: string, // :snapshots
    entries: string, // :entries
    duplicates: string, // :duplicates
    excluded: string, // :excluded
    openPoints: string, // :open-points
    producedBy: string, // :produced-by
  },
});

// Source: itonami/profiles/awai-web-research/fixtures/expected/bundle.edn (namespace: :snapshots)
export const objExpectedBundleSnapshotsItem = defineObject({
  apiName: "ExpectedBundleSnapshotsItem",
  displayName: "ExpectedBundle :snapshots Item",
  pluralDisplayName: "ExpectedBundle :snapshots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    requestedUrl: string, // :requested-url
    finalUrl: string, // :final-url
    capturedAt: string, // :captured-at
  },
});

// Source: itonami/profiles/awai-web-research/fixtures/expected/bundle.edn (namespace: :entries)
export const objExpectedBundleEntriesItem = defineObject({
  apiName: "ExpectedBundleEntriesItem",
  displayName: "ExpectedBundle :entries Item",
  pluralDisplayName: "ExpectedBundle :entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    snapshotId: string, // :snapshot-id
    summary: string, // :summary
    tags: string, // :tags
    lang: string, // :lang
  },
});

// Source: itonami/profiles/awai-web-research/fixtures/expected/bundle.edn (namespace: :excluded)
export const objExpectedBundleExcludedItem = defineObject({
  apiName: "ExpectedBundleExcludedItem",
  displayName: "ExpectedBundle :excluded Item",
  pluralDisplayName: "ExpectedBundle :excluded Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    reason: string, // :reason
  },
});

// Source: itonami/profiles/awai-web-research/itonami.edn (namespace: org)
export const objAwaiWebResearchItonamiRecord = defineObject({
  apiName: "AwaiWebResearchItonamiRecord",
  displayName: "AwaiWebResearchItonami Record",
  pluralDisplayName: "AwaiWebResearchItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    orgPath: string, // :org/path
    authority: string, // :authority
    profileDescription: string, // :profile/description
    bundle: string, // :bundle
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: itonami/profiles/awai-web-research/itonami.edn (namespace: :capabilities)
export const objAwaiWebResearchItonamiCapabilitiesItem = defineObject({
  apiName: "AwaiWebResearchItonamiCapabilitiesItem",
  displayName: "AwaiWebResearchItonami :capabilities Item",
  pluralDisplayName: "AwaiWebResearchItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-web-research/yakuwari.edn (namespace: yakuwari)
export const objAwaiWebResearchYakuwariRecord = defineObject({
  apiName: "AwaiWebResearchYakuwariRecord",
  displayName: "AwaiWebResearchYakuwari Record",
  pluralDisplayName: "AwaiWebResearchYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/awai-web-research/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objAwaiWebResearchYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "AwaiWebResearchYakuwariYakuwariCapabilitiesItem",
  displayName: "AwaiWebResearchYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "AwaiWebResearchYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/awai-web-research/yakuwari.edn (namespace: :yakuwari/runners)
export const objAwaiWebResearchYakuwariYakuwariRunnersItem = defineObject({
  apiName: "AwaiWebResearchYakuwariYakuwariRunnersItem",
  displayName: "AwaiWebResearchYakuwari :yakuwari/runners Item",
  pluralDisplayName: "AwaiWebResearchYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: itonami/profiles/itonami-compat/itonami.edn (namespace: agent)
export const objItonamiCompatItonamiRecord = defineObject({
  apiName: "ItonamiCompatItonamiRecord",
  displayName: "ItonamiCompatItonami Record",
  pluralDisplayName: "ItonamiCompatItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    agentKind: string, // :agent/kind
    authority: string, // :authority
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
    ids: string, // :ids
    inference: string, // :inference
    invocation: string, // :invocation
    itonamiSchema: string, // :itonami/schema
    orgWorld: string, // :org/world
    placement: string, // :placement
    profileDescription: string, // :profile/description
    profileId: string, // :profile/id
    runtime: string, // :runtime
    state: string, // :state
  },
});

// Source: itonami/profiles/itonami-compat/yakuwari.edn (namespace: yakuwari)
export const objItonamiCompatYakuwariRecord = defineObject({
  apiName: "ItonamiCompatYakuwariRecord",
  displayName: "ItonamiCompatYakuwari Record",
  pluralDisplayName: "ItonamiCompatYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: itonami/profiles/itonami-compat/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objItonamiCompatYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
  displayName: "ItonamiCompatYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ItonamiCompatYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: itonami/profiles/itonami-compat/yakuwari.edn (namespace: :yakuwari/runners)
export const objItonamiCompatYakuwariYakuwariRunnersItem = defineObject({
  apiName: "ItonamiCompatYakuwariYakuwariRunnersItem",
  displayName: "ItonamiCompatYakuwari :yakuwari/runners Item",
  pluralDisplayName: "ItonamiCompatYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: otehon/test/fixtures/itonami-ok/itonami.edn (namespace: itonami)
export const objItonamiOkItonamiRecord = defineObject({
  apiName: "ItonamiOkItonamiRecord",
  displayName: "ItonamiOkItonami Record",
  pluralDisplayName: "ItonamiOkItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    agentKind: string, // :agent/kind
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    bundle: string, // :bundle
    ids: string, // :ids
    authority: string, // :authority
    capabilities: string, // :capabilities
    orgWorld: string, // :org/world
    orgPath: string, // :org/path
    invocation: string, // :invocation
    cron: boolean, // :cron?
  },
});

// Source: otehon/test/fixtures/itonami-ok/itonami.edn (namespace: :capabilities)
export const objItonamiOkItonamiCapabilitiesItem = defineObject({
  apiName: "ItonamiOkItonamiCapabilitiesItem",
  displayName: "ItonamiOkItonami :capabilities Item",
  pluralDisplayName: "ItonamiOkItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
  },
});

// Source: otehon/test/fixtures/itonami-ok/yakuwari.edn (namespace: yakuwari)
export const objItonamiOkYakuwariRecord = defineObject({
  apiName: "ItonamiOkYakuwariRecord",
  displayName: "ItonamiOkYakuwari Record",
  pluralDisplayName: "ItonamiOkYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariId: string, // :yakuwari/id
    yakuwariCapabilities: string, // :yakuwari/capabilities
  },
});

// Source: otehon/test/fixtures/itonami-ok/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objItonamiOkYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ItonamiOkYakuwariYakuwariCapabilitiesItem",
  displayName: "ItonamiOkYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ItonamiOkYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
  },
});

// Source: system-one/loop.edn (namespace: loop)
export const objSystemOneLoopRecord = defineObject({
  apiName: "SystemOneLoopRecord",
  displayName: "SystemOneLoop Record",
  pluralDisplayName: "SystemOneLoop Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    moduleFile: string, // :module-file
    preservedCheck: string, // :preserved-check
    program: string, // :program
    baseline: string, // :baseline
    check: string, // :check
    checks: string, // :checks
    cases: integer, // :cases
    known: string, // :known
    wrong: string, // :wrong
  },
});

// ── Directed Links (250) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry" } },
  toMany: { object: objPolicyYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-policy-yakuwari-record-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariRecord" } },
  toMany: { object: objPolicyYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-policy-yakuwari-yakuwari-capabilities-item-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objPolicyYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-policy-yakuwari-yakuwari-runners-item-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariYakuwariRunnersItem" } },
  toMany: { object: objPolicyYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry2-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry2" } },
  toMany: { object: objPolicyYakuwariEntry2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry3-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry3" } },
  toMany: { object: objPolicyYakuwariEntry3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry4-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry4" } },
  toMany: { object: objPolicyYakuwariEntry4, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry5-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry5" } },
  toMany: { object: objPolicyYakuwariEntry5, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry6-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry6" } },
  toMany: { object: objPolicyYakuwariEntry6, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-policy-yakuwari-record2-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariRecord2" } },
  toMany: { object: objPolicyYakuwariRecord2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-policy-yakuwari-yakuwari-capabilities-item2-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariYakuwariCapabilitiesItem2" } },
  toMany: { object: objPolicyYakuwariYakuwariCapabilitiesItem2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-policy-yakuwari-yakuwari-runners-item2-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariYakuwariRunnersItem2" } },
  toMany: { object: objPolicyYakuwariYakuwariRunnersItem2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-policy-yakuwari-entry7-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariEntry7" } },
  toMany: { object: objPolicyYakuwariEntry7, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-policy-yakuwari-record3-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariRecord3" } },
  toMany: { object: objPolicyYakuwariRecord3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-policy-yakuwari-yakuwari-capabilities-item3-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariYakuwariCapabilitiesItem3" } },
  toMany: { object: objPolicyYakuwariYakuwariCapabilitiesItem3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-policy-yakuwari-yakuwari-runners-item3-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPolicyYakuwariYakuwariRunnersItem3" } },
  toMany: { object: objPolicyYakuwariYakuwariRunnersItem3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-examples-delivery-probe-policy-record-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesDeliveryProbePolicyRecord" } },
  toMany: { object: objExamplesDeliveryProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-examples-events-probe-policy-record-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesEventsProbePolicyRecord" } },
  toMany: { object: objExamplesEventsProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-examples-host-adapter-policy-record-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesHostAdapterPolicyRecord" } },
  toMany: { object: objExamplesHostAdapterPolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-examples-incidents-probe-policy-record-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesIncidentsProbePolicyRecord" } },
  toMany: { object: objExamplesIncidentsProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-examples-journal-probe-policy-record-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesJournalProbePolicyRecord" } },
  toMany: { object: objExamplesJournalProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-examples-ledger-probe-policy-record-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesLedgerProbePolicyRecord" } },
  toMany: { object: objExamplesLedgerProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-examples-links-probe-policy-record-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesLinksProbePolicyRecord" } },
  toMany: { object: objExamplesLinksProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-examples-notepad-probe-policy-record-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesNotepadProbePolicyRecord" } },
  toMany: { object: objExamplesNotepadProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-examples-render-probe-policy-record-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesRenderProbePolicyRecord" } },
  toMany: { object: objExamplesRenderProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link26 = defineLink({
  apiName: "artifact-to-examples-runs-msg-policy-record-26",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesRunsMsgPolicyRecord" } },
  toMany: { object: objExamplesRunsMsgPolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link27 = defineLink({
  apiName: "artifact-to-examples-store-probe-policy-record-27",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesStoreProbePolicyRecord" } },
  toMany: { object: objExamplesStoreProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link28 = defineLink({
  apiName: "artifact-to-examples-tasks-probe-policy-record-28",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesTasksProbePolicyRecord" } },
  toMany: { object: objExamplesTasksProbePolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link29 = defineLink({
  apiName: "artifact-to-app-build-record-29",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppBuildRecord" } },
  toMany: { object: objAppBuildRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link30 = defineLink({
  apiName: "artifact-to-app-test-record-30",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppTestRecord" } },
  toMany: { object: objAppTestRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link31 = defineLink({
  apiName: "artifact-to-awai-web-research20261118-index-draft396c90452d4396aa-record-31",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord" } },
  toMany: { object: objAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link32 = defineLink({
  apiName: "artifact-to-awai-web-research20261118-index-draft396c90452d4396aa-snapshots-item-32",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem" } },
  toMany: { object: objAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link33 = defineLink({
  apiName: "artifact-to-awai-web-research20261118-index-draft396c90452d4396aa-entries-item-33",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem" } },
  toMany: { object: objAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link34 = defineLink({
  apiName: "artifact-to-awai-web-research20261118-persist-receipt396c90452d4396aa-record-34",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord" } },
  toMany: { object: objAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link35 = defineLink({
  apiName: "artifact-to-evidence-rail-selfhost-gate20261022-record-35",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEvidenceRailSelfhostGate20261022Record" } },
  toMany: { object: objEvidenceRailSelfhostGate20261022Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link36 = defineLink({
  apiName: "artifact-to-evidence-schedule-selfhost-gate20261022-record-36",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEvidenceScheduleSelfhostGate20261022Record" } },
  toMany: { object: objEvidenceScheduleSelfhostGate20261022Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link37 = defineLink({
  apiName: "artifact-to-evidence-self-org-selfhost-gate20261022-record-37",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEvidenceSelfOrgSelfhostGate20261022Record" } },
  toMany: { object: objEvidenceSelfOrgSelfhostGate20261022Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link38 = defineLink({
  apiName: "artifact-to-evidence-self-org-selfhost-gate20261022-negative-controls-item-38",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem" } },
  toMany: { object: objEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link39 = defineLink({
  apiName: "artifact-to-expected-camt054-refused-unsupported-refusal-record-39",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedCamt054RefusedUnsupportedRefusalRecord" } },
  toMany: { object: objExpectedCamt054RefusedUnsupportedRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link40 = defineLink({
  apiName: "artifact-to-expected-mt103-usd-draft-record-40",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedMt103UsdDraftRecord" } },
  toMany: { object: objExpectedMt103UsdDraftRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link41 = defineLink({
  apiName: "artifact-to-expected-mt103-usd-draft-sources-item-41",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedMt103UsdDraftSourcesItem" } },
  toMany: { object: objExpectedMt103UsdDraftSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link42 = defineLink({
  apiName: "artifact-to-expected-mt103-usd-draft-validation-item-42",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedMt103UsdDraftValidationItem" } },
  toMany: { object: objExpectedMt103UsdDraftValidationItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link43 = defineLink({
  apiName: "artifact-to-expected-pacs008-usd-two-draft-record-43",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPacs008UsdTwoDraftRecord" } },
  toMany: { object: objExpectedPacs008UsdTwoDraftRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link44 = defineLink({
  apiName: "artifact-to-expected-pacs008-usd-two-draft-sources-item-44",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPacs008UsdTwoDraftSourcesItem" } },
  toMany: { object: objExpectedPacs008UsdTwoDraftSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link45 = defineLink({
  apiName: "artifact-to-expected-pacs008-usd-two-draft-validation-item-45",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPacs008UsdTwoDraftValidationItem" } },
  toMany: { object: objExpectedPacs008UsdTwoDraftValidationItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link46 = defineLink({
  apiName: "artifact-to-expected-pain001-eur-single-draft-record-46",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPain001EurSingleDraftRecord" } },
  toMany: { object: objExpectedPain001EurSingleDraftRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link47 = defineLink({
  apiName: "artifact-to-expected-pain001-eur-single-draft-sources-item-47",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPain001EurSingleDraftSourcesItem" } },
  toMany: { object: objExpectedPain001EurSingleDraftSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link48 = defineLink({
  apiName: "artifact-to-expected-pain001-eur-single-draft-validation-item-48",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPain001EurSingleDraftValidationItem" } },
  toMany: { object: objExpectedPain001EurSingleDraftValidationItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link49 = defineLink({
  apiName: "artifact-to-expected-pain001-refused-uppercase-uetr-refusal-record-49",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPain001RefusedUppercaseUetrRefusalRecord" } },
  toMany: { object: objExpectedPain001RefusedUppercaseUetrRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link50 = defineLink({
  apiName: "artifact-to-requests-camt054-refused-unsupported-record-50",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsCamt054RefusedUnsupportedRecord" } },
  toMany: { object: objRequestsCamt054RefusedUnsupportedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link51 = defineLink({
  apiName: "artifact-to-requests-mt103-usd-record-51",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsMt103UsdRecord" } },
  toMany: { object: objRequestsMt103UsdRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link52 = defineLink({
  apiName: "artifact-to-requests-pacs008-usd-two-record-52",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsPacs008UsdTwoRecord" } },
  toMany: { object: objRequestsPacs008UsdTwoRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link53 = defineLink({
  apiName: "artifact-to-requests-pain001-eur-single-record-53",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsPain001EurSingleRecord" } },
  toMany: { object: objRequestsPain001EurSingleRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link54 = defineLink({
  apiName: "artifact-to-requests-pain001-refused-uppercase-uetr-record-54",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsPain001RefusedUppercaseUetrRecord" } },
  toMany: { object: objRequestsPain001RefusedUppercaseUetrRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link55 = defineLink({
  apiName: "artifact-to-awai-banking-ops-itonami-record-55",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiBankingOpsItonamiRecord" } },
  toMany: { object: objAwaiBankingOpsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link56 = defineLink({
  apiName: "artifact-to-awai-banking-ops-itonami-capabilities-item-56",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiBankingOpsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiBankingOpsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link57 = defineLink({
  apiName: "artifact-to-awai-banking-ops-yakuwari-record-57",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiBankingOpsYakuwariRecord" } },
  toMany: { object: objAwaiBankingOpsYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link58 = defineLink({
  apiName: "artifact-to-awai-banking-ops-yakuwari-yakuwari-capabilities-item-58",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiBankingOpsYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiBankingOpsYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link59 = defineLink({
  apiName: "artifact-to-awai-banking-ops-yakuwari-yakuwari-runners-item-59",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiBankingOpsYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiBankingOpsYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link60 = defineLink({
  apiName: "artifact-to-expected-contrib-image-own-work-record-60",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedContribImageOwnWorkRecord" } },
  toMany: { object: objExpectedContribImageOwnWorkRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link61 = defineLink({
  apiName: "artifact-to-expected-contrib-post-withdrawn-record-61",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedContribPostWithdrawnRecord" } },
  toMany: { object: objExpectedContribPostWithdrawnRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link62 = defineLink({
  apiName: "artifact-to-expected-contrib-text-no-rights-basis-record-62",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedContribTextNoRightsBasisRecord" } },
  toMany: { object: objExpectedContribTextNoRightsBasisRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link63 = defineLink({
  apiName: "artifact-to-expected-contrib-video-duplicate-record-63",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedContribVideoDuplicateRecord" } },
  toMany: { object: objExpectedContribVideoDuplicateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link64 = defineLink({
  apiName: "artifact-to-requests-contrib-image-own-work-record-64",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsContribImageOwnWorkRecord" } },
  toMany: { object: objRequestsContribImageOwnWorkRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link65 = defineLink({
  apiName: "artifact-to-requests-contrib-post-withdrawn-record-65",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsContribPostWithdrawnRecord" } },
  toMany: { object: objRequestsContribPostWithdrawnRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link66 = defineLink({
  apiName: "artifact-to-requests-contrib-text-no-rights-basis-record-66",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsContribTextNoRightsBasisRecord" } },
  toMany: { object: objRequestsContribTextNoRightsBasisRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link67 = defineLink({
  apiName: "artifact-to-requests-contrib-video-duplicate-record-67",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsContribVideoDuplicateRecord" } },
  toMany: { object: objRequestsContribVideoDuplicateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link68 = defineLink({
  apiName: "artifact-to-awai-data-contribution-rewards-itonami-record-68",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiDataContributionRewardsItonamiRecord" } },
  toMany: { object: objAwaiDataContributionRewardsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link69 = defineLink({
  apiName: "artifact-to-awai-data-contribution-rewards-itonami-capabilities-item-69",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiDataContributionRewardsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiDataContributionRewardsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link70 = defineLink({
  apiName: "artifact-to-awai-data-contribution-rewards-yakuwari-record-70",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiDataContributionRewardsYakuwariRecord" } },
  toMany: { object: objAwaiDataContributionRewardsYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link71 = defineLink({
  apiName: "artifact-to-awai-data-contribution-rewards-yakuwari-yakuwari-capabilities-item-71",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link72 = defineLink({
  apiName: "artifact-to-awai-data-contribution-rewards-yakuwari-yakuwari-runners-item-72",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiDataContributionRewardsYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiDataContributionRewardsYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link73 = defineLink({
  apiName: "artifact-to-awai-growth-economy-itonami-record-73",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthEconomyItonamiRecord" } },
  toMany: { object: objAwaiGrowthEconomyItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link74 = defineLink({
  apiName: "artifact-to-awai-growth-economy-itonami-capabilities-item-74",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthEconomyItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthEconomyItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link75 = defineLink({
  apiName: "artifact-to-awai-growth-economy-yakuwari-entry-75",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthEconomyYakuwariEntry" } },
  toMany: { object: objAwaiGrowthEconomyYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link76 = defineLink({
  apiName: "artifact-to-awai-growth-isekai-adoption-itonami-record-76",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthIsekaiAdoptionItonamiRecord" } },
  toMany: { object: objAwaiGrowthIsekaiAdoptionItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link77 = defineLink({
  apiName: "artifact-to-awai-growth-isekai-adoption-itonami-capabilities-item-77",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link78 = defineLink({
  apiName: "artifact-to-awai-growth-isekai-adoption-yakuwari-record-78",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthIsekaiAdoptionYakuwariRecord" } },
  toMany: { object: objAwaiGrowthIsekaiAdoptionYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link79 = defineLink({
  apiName: "artifact-to-awai-growth-isekai-adoption-yakuwari-yakuwari-capabilities-item-79",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link80 = defineLink({
  apiName: "artifact-to-awai-growth-isekai-adoption-yakuwari-yakuwari-runners-item-80",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link81 = defineLink({
  apiName: "artifact-to-awai-growth-marketing-itonami-record-81",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthMarketingItonamiRecord" } },
  toMany: { object: objAwaiGrowthMarketingItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link82 = defineLink({
  apiName: "artifact-to-awai-growth-marketing-itonami-capabilities-item-82",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthMarketingItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthMarketingItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link83 = defineLink({
  apiName: "artifact-to-awai-growth-marketing-yakuwari-entry-83",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthMarketingYakuwariEntry" } },
  toMany: { object: objAwaiGrowthMarketingYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link84 = defineLink({
  apiName: "artifact-to-awai-growth-murakumo-adoption-itonami-record-84",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthMurakumoAdoptionItonamiRecord" } },
  toMany: { object: objAwaiGrowthMurakumoAdoptionItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link85 = defineLink({
  apiName: "artifact-to-awai-growth-murakumo-adoption-itonami-capabilities-item-85",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link86 = defineLink({
  apiName: "artifact-to-awai-growth-murakumo-adoption-yakuwari-entry-86",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthMurakumoAdoptionYakuwariEntry" } },
  toMany: { object: objAwaiGrowthMurakumoAdoptionYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link87 = defineLink({
  apiName: "artifact-to-awai-growth-node-operations-itonami-record-87",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthNodeOperationsItonamiRecord" } },
  toMany: { object: objAwaiGrowthNodeOperationsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link88 = defineLink({
  apiName: "artifact-to-awai-growth-node-operations-itonami-capabilities-item-88",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthNodeOperationsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthNodeOperationsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link89 = defineLink({
  apiName: "artifact-to-awai-growth-node-operations-yakuwari-entry-89",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthNodeOperationsYakuwariEntry" } },
  toMany: { object: objAwaiGrowthNodeOperationsYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link90 = defineLink({
  apiName: "artifact-to-awai-growth-sales-itonami-record-90",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthSalesItonamiRecord" } },
  toMany: { object: objAwaiGrowthSalesItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link91 = defineLink({
  apiName: "artifact-to-awai-growth-sales-itonami-capabilities-item-91",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthSalesItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthSalesItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link92 = defineLink({
  apiName: "artifact-to-awai-growth-sales-yakuwari-entry-92",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthSalesYakuwariEntry" } },
  toMany: { object: objAwaiGrowthSalesYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link93 = defineLink({
  apiName: "artifact-to-awai-growth-steward-itonami-record-93",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthStewardItonamiRecord" } },
  toMany: { object: objAwaiGrowthStewardItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link94 = defineLink({
  apiName: "artifact-to-awai-growth-steward-itonami-capabilities-item-94",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthStewardItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthStewardItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link95 = defineLink({
  apiName: "artifact-to-awai-growth-steward-yakuwari-entry-95",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthStewardYakuwariEntry" } },
  toMany: { object: objAwaiGrowthStewardYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link96 = defineLink({
  apiName: "artifact-to-awai-growth-x402-adoption-itonami-record-96",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthX402AdoptionItonamiRecord" } },
  toMany: { object: objAwaiGrowthX402AdoptionItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link97 = defineLink({
  apiName: "artifact-to-awai-growth-x402-adoption-itonami-capabilities-item-97",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthX402AdoptionItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthX402AdoptionItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link98 = defineLink({
  apiName: "artifact-to-awai-growth-x402-adoption-yakuwari-record-98",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthX402AdoptionYakuwariRecord" } },
  toMany: { object: objAwaiGrowthX402AdoptionYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link99 = defineLink({
  apiName: "artifact-to-awai-growth-x402-adoption-yakuwari-yakuwari-capabilities-item-99",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link100 = defineLink({
  apiName: "artifact-to-awai-growth-x402-adoption-yakuwari-yakuwari-runners-item-100",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link101 = defineLink({
  apiName: "artifact-to-awai-growth-yataverse-adoption-itonami-record-101",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthYataverseAdoptionItonamiRecord" } },
  toMany: { object: objAwaiGrowthYataverseAdoptionItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link102 = defineLink({
  apiName: "artifact-to-awai-growth-yataverse-adoption-itonami-capabilities-item-102",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link103 = defineLink({
  apiName: "artifact-to-awai-growth-yataverse-adoption-yakuwari-entry-103",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiGrowthYataverseAdoptionYakuwariEntry" } },
  toMany: { object: objAwaiGrowthYataverseAdoptionYakuwariEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link104 = defineLink({
  apiName: "artifact-to-expected-blocked-age-requirement-blocked-record-104",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedAgeRequirementBlockedRecord" } },
  toMany: { object: objExpectedBlockedAgeRequirementBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link105 = defineLink({
  apiName: "artifact-to-expected-blocked-age-requirement-blocked-checks-item-105",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedAgeRequirementBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedAgeRequirementBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link106 = defineLink({
  apiName: "artifact-to-expected-blocked-closed-vacancy-blocked-record-106",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedClosedVacancyBlockedRecord" } },
  toMany: { object: objExpectedBlockedClosedVacancyBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link107 = defineLink({
  apiName: "artifact-to-expected-blocked-closed-vacancy-blocked-checks-item-107",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedClosedVacancyBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedClosedVacancyBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link108 = defineLink({
  apiName: "artifact-to-expected-blocked-external-target-blocked-record-108",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedExternalTargetBlockedRecord" } },
  toMany: { object: objExpectedBlockedExternalTargetBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link109 = defineLink({
  apiName: "artifact-to-expected-blocked-external-target-blocked-checks-item-109",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedExternalTargetBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedExternalTargetBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link110 = defineLink({
  apiName: "artifact-to-expected-blocked-other-employer-blocked-record-110",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedOtherEmployerBlockedRecord" } },
  toMany: { object: objExpectedBlockedOtherEmployerBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link111 = defineLink({
  apiName: "artifact-to-expected-blocked-other-employer-blocked-checks-item-111",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedOtherEmployerBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedOtherEmployerBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link112 = defineLink({
  apiName: "artifact-to-expected-blocked-pay-mismatch-blocked-record-112",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedPayMismatchBlockedRecord" } },
  toMany: { object: objExpectedBlockedPayMismatchBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link113 = defineLink({
  apiName: "artifact-to-expected-blocked-pay-mismatch-blocked-checks-item-113",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedPayMismatchBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedPayMismatchBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link114 = defineLink({
  apiName: "artifact-to-expected-blocked-recruit-did-primary-blocked-record-114",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedRecruitDidPrimaryBlockedRecord" } },
  toMany: { object: objExpectedBlockedRecruitDidPrimaryBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link115 = defineLink({
  apiName: "artifact-to-expected-blocked-recruit-did-primary-blocked-checks-item-115",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedRecruitDidPrimaryBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedRecruitDidPrimaryBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link116 = defineLink({
  apiName: "artifact-to-expected-blocked-source-consent-blocked-record-116",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedSourceConsentBlockedRecord" } },
  toMany: { object: objExpectedBlockedSourceConsentBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link117 = defineLink({
  apiName: "artifact-to-expected-blocked-source-consent-blocked-checks-item-117",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedSourceConsentBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedSourceConsentBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link118 = defineLink({
  apiName: "artifact-to-expected-blocked-unvetted-origin-blocked-record-118",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedUnvettedOriginBlockedRecord" } },
  toMany: { object: objExpectedBlockedUnvettedOriginBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link119 = defineLink({
  apiName: "artifact-to-expected-blocked-unvetted-origin-blocked-checks-item-119",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedUnvettedOriginBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedUnvettedOriginBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link120 = defineLink({
  apiName: "artifact-to-expected-publish-backend-engineer-plan-record-120",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPublishBackendEngineerPlanRecord" } },
  toMany: { object: objExpectedPublishBackendEngineerPlanRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link121 = defineLink({
  apiName: "artifact-to-expected-publish-backend-engineer-plan-sources-item-121",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPublishBackendEngineerPlanSourcesItem" } },
  toMany: { object: objExpectedPublishBackendEngineerPlanSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link122 = defineLink({
  apiName: "artifact-to-expected-publish-backend-engineer-plan-checks-item-122",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPublishBackendEngineerPlanChecksItem" } },
  toMany: { object: objExpectedPublishBackendEngineerPlanChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link123 = defineLink({
  apiName: "artifact-to-expected-publish-warehouse-lead-plan-record-123",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPublishWarehouseLeadPlanRecord" } },
  toMany: { object: objExpectedPublishWarehouseLeadPlanRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link124 = defineLink({
  apiName: "artifact-to-expected-publish-warehouse-lead-plan-sources-item-124",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPublishWarehouseLeadPlanSourcesItem" } },
  toMany: { object: objExpectedPublishWarehouseLeadPlanSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link125 = defineLink({
  apiName: "artifact-to-expected-publish-warehouse-lead-plan-checks-item-125",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPublishWarehouseLeadPlanChecksItem" } },
  toMany: { object: objExpectedPublishWarehouseLeadPlanChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link126 = defineLink({
  apiName: "artifact-to-expected-refused-candidate-match-refusal-record-126",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedRefusedCandidateMatchRefusalRecord" } },
  toMany: { object: objExpectedRefusedCandidateMatchRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link127 = defineLink({
  apiName: "artifact-to-expected-search-clojure-tokyo-search-record-127",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSearchClojureTokyoSearchRecord" } },
  toMany: { object: objExpectedSearchClojureTokyoSearchRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link128 = defineLink({
  apiName: "artifact-to-expected-search-clojure-tokyo-search-hits-item-128",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSearchClojureTokyoSearchHitsItem" } },
  toMany: { object: objExpectedSearchClojureTokyoSearchHitsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link129 = defineLink({
  apiName: "artifact-to-expected-search-no-hit-search-record-129",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSearchNoHitSearchRecord" } },
  toMany: { object: objExpectedSearchNoHitSearchRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link130 = defineLink({
  apiName: "artifact-to-requests-blocked-age-requirement-record-130",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedAgeRequirementRecord" } },
  toMany: { object: objRequestsBlockedAgeRequirementRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link131 = defineLink({
  apiName: "artifact-to-requests-blocked-closed-vacancy-record-131",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedClosedVacancyRecord" } },
  toMany: { object: objRequestsBlockedClosedVacancyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link132 = defineLink({
  apiName: "artifact-to-requests-blocked-external-target-record-132",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedExternalTargetRecord" } },
  toMany: { object: objRequestsBlockedExternalTargetRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link133 = defineLink({
  apiName: "artifact-to-requests-blocked-other-employer-record-133",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedOtherEmployerRecord" } },
  toMany: { object: objRequestsBlockedOtherEmployerRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link134 = defineLink({
  apiName: "artifact-to-requests-blocked-pay-mismatch-record-134",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedPayMismatchRecord" } },
  toMany: { object: objRequestsBlockedPayMismatchRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link135 = defineLink({
  apiName: "artifact-to-requests-blocked-recruit-did-primary-record-135",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedRecruitDidPrimaryRecord" } },
  toMany: { object: objRequestsBlockedRecruitDidPrimaryRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link136 = defineLink({
  apiName: "artifact-to-requests-blocked-source-consent-record-136",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedSourceConsentRecord" } },
  toMany: { object: objRequestsBlockedSourceConsentRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link137 = defineLink({
  apiName: "artifact-to-requests-blocked-unvetted-origin-record-137",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedUnvettedOriginRecord" } },
  toMany: { object: objRequestsBlockedUnvettedOriginRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link138 = defineLink({
  apiName: "artifact-to-requests-publish-backend-engineer-record-138",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsPublishBackendEngineerRecord" } },
  toMany: { object: objRequestsPublishBackendEngineerRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link139 = defineLink({
  apiName: "artifact-to-requests-publish-warehouse-lead-record-139",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsPublishWarehouseLeadRecord" } },
  toMany: { object: objRequestsPublishWarehouseLeadRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link140 = defineLink({
  apiName: "artifact-to-requests-refused-candidate-match-record-140",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsRefusedCandidateMatchRecord" } },
  toMany: { object: objRequestsRefusedCandidateMatchRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link141 = defineLink({
  apiName: "artifact-to-requests-search-clojure-tokyo-record-141",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsSearchClojureTokyoRecord" } },
  toMany: { object: objRequestsSearchClojureTokyoRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link142 = defineLink({
  apiName: "artifact-to-requests-search-no-hit-record-142",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsSearchNoHitRecord" } },
  toMany: { object: objRequestsSearchNoHitRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link143 = defineLink({
  apiName: "artifact-to-awai-hiring-ops-itonami-record-143",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiHiringOpsItonamiRecord" } },
  toMany: { object: objAwaiHiringOpsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link144 = defineLink({
  apiName: "artifact-to-awai-hiring-ops-itonami-capabilities-item-144",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiHiringOpsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiHiringOpsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link145 = defineLink({
  apiName: "artifact-to-awai-hiring-ops-yakuwari-record-145",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiHiringOpsYakuwariRecord" } },
  toMany: { object: objAwaiHiringOpsYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link146 = defineLink({
  apiName: "artifact-to-awai-hiring-ops-yakuwari-yakuwari-capabilities-item-146",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiHiringOpsYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiHiringOpsYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link147 = defineLink({
  apiName: "artifact-to-awai-hiring-ops-yakuwari-yakuwari-runners-item-147",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiHiringOpsYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiHiringOpsYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link148 = defineLink({
  apiName: "artifact-to-expected-apply-backend-engineer-draft-record-148",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedApplyBackendEngineerDraftRecord" } },
  toMany: { object: objExpectedApplyBackendEngineerDraftRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link149 = defineLink({
  apiName: "artifact-to-expected-apply-backend-engineer-draft-sources-item-149",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedApplyBackendEngineerDraftSourcesItem" } },
  toMany: { object: objExpectedApplyBackendEngineerDraftSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link150 = defineLink({
  apiName: "artifact-to-expected-apply-backend-engineer-draft-checks-item-150",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedApplyBackendEngineerDraftChecksItem" } },
  toMany: { object: objExpectedApplyBackendEngineerDraftChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link151 = defineLink({
  apiName: "artifact-to-expected-blocked-age-criterion-blocked-record-151",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedAgeCriterionBlockedRecord" } },
  toMany: { object: objExpectedBlockedAgeCriterionBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link152 = defineLink({
  apiName: "artifact-to-expected-blocked-age-criterion-blocked-checks-item-152",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedAgeCriterionBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedAgeCriterionBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link153 = defineLink({
  apiName: "artifact-to-expected-blocked-auto-apply-blocked-record-153",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedAutoApplyBlockedRecord" } },
  toMany: { object: objExpectedBlockedAutoApplyBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link154 = defineLink({
  apiName: "artifact-to-expected-blocked-auto-apply-blocked-checks-item-154",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedAutoApplyBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedAutoApplyBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link155 = defineLink({
  apiName: "artifact-to-expected-blocked-other-seeker-blocked-record-155",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedOtherSeekerBlockedRecord" } },
  toMany: { object: objExpectedBlockedOtherSeekerBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link156 = defineLink({
  apiName: "artifact-to-expected-blocked-other-seeker-blocked-checks-item-156",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedOtherSeekerBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedOtherSeekerBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link157 = defineLink({
  apiName: "artifact-to-expected-blocked-scraped-posting-blocked-record-157",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedScrapedPostingBlockedRecord" } },
  toMany: { object: objExpectedBlockedScrapedPostingBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link158 = defineLink({
  apiName: "artifact-to-expected-blocked-scraped-posting-blocked-checks-item-158",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedScrapedPostingBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedScrapedPostingBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link159 = defineLink({
  apiName: "artifact-to-expected-blocked-uncited-claim-blocked-record-159",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedUncitedClaimBlockedRecord" } },
  toMany: { object: objExpectedBlockedUncitedClaimBlockedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link160 = defineLink({
  apiName: "artifact-to-expected-blocked-uncited-claim-blocked-checks-item-160",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedUncitedClaimBlockedChecksItem" } },
  toMany: { object: objExpectedBlockedUncitedClaimBlockedChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link161 = defineLink({
  apiName: "artifact-to-expected-blocked-unvetted-origin-blocked-record2-161",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedUnvettedOriginBlockedRecord2" } },
  toMany: { object: objExpectedBlockedUnvettedOriginBlockedRecord2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link162 = defineLink({
  apiName: "artifact-to-expected-blocked-unvetted-origin-blocked-checks-item2-162",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBlockedUnvettedOriginBlockedChecksItem2" } },
  toMany: { object: objExpectedBlockedUnvettedOriginBlockedChecksItem2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link163 = defineLink({
  apiName: "artifact-to-expected-refused-placement-kind-refusal-record-163",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedRefusedPlacementKindRefusalRecord" } },
  toMany: { object: objExpectedRefusedPlacementKindRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link164 = defineLink({
  apiName: "artifact-to-requests-apply-backend-engineer-record-164",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsApplyBackendEngineerRecord" } },
  toMany: { object: objRequestsApplyBackendEngineerRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link165 = defineLink({
  apiName: "artifact-to-requests-blocked-age-criterion-record-165",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedAgeCriterionRecord" } },
  toMany: { object: objRequestsBlockedAgeCriterionRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link166 = defineLink({
  apiName: "artifact-to-requests-blocked-auto-apply-record-166",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedAutoApplyRecord" } },
  toMany: { object: objRequestsBlockedAutoApplyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link167 = defineLink({
  apiName: "artifact-to-requests-blocked-other-seeker-record-167",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedOtherSeekerRecord" } },
  toMany: { object: objRequestsBlockedOtherSeekerRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link168 = defineLink({
  apiName: "artifact-to-requests-blocked-scraped-posting-record-168",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedScrapedPostingRecord" } },
  toMany: { object: objRequestsBlockedScrapedPostingRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link169 = defineLink({
  apiName: "artifact-to-requests-blocked-uncited-claim-record-169",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedUncitedClaimRecord" } },
  toMany: { object: objRequestsBlockedUncitedClaimRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link170 = defineLink({
  apiName: "artifact-to-requests-blocked-unvetted-origin-record2-170",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsBlockedUnvettedOriginRecord2" } },
  toMany: { object: objRequestsBlockedUnvettedOriginRecord2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link171 = defineLink({
  apiName: "artifact-to-requests-refused-placement-kind-record-171",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsRefusedPlacementKindRecord" } },
  toMany: { object: objRequestsRefusedPlacementKindRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link172 = defineLink({
  apiName: "artifact-to-awai-job-seeker-ops-itonami-record-172",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiJobSeekerOpsItonamiRecord" } },
  toMany: { object: objAwaiJobSeekerOpsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link173 = defineLink({
  apiName: "artifact-to-awai-job-seeker-ops-itonami-capabilities-item-173",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiJobSeekerOpsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiJobSeekerOpsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link174 = defineLink({
  apiName: "artifact-to-awai-job-seeker-ops-yakuwari-record-174",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiJobSeekerOpsYakuwariRecord" } },
  toMany: { object: objAwaiJobSeekerOpsYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link175 = defineLink({
  apiName: "artifact-to-awai-job-seeker-ops-yakuwari-yakuwari-capabilities-item-175",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link176 = defineLink({
  apiName: "artifact-to-awai-job-seeker-ops-yakuwari-yakuwari-runners-item-176",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiJobSeekerOpsYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiJobSeekerOpsYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link177 = defineLink({
  apiName: "artifact-to-awai-op-approver-itonami-record-177",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiOpApproverItonamiRecord" } },
  toMany: { object: objAwaiOpApproverItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link178 = defineLink({
  apiName: "artifact-to-awai-op-approver-itonami-capabilities-item-178",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiOpApproverItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiOpApproverItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link179 = defineLink({
  apiName: "artifact-to-awai-op-approver-yakuwari-record-179",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiOpApproverYakuwariRecord" } },
  toMany: { object: objAwaiOpApproverYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link180 = defineLink({
  apiName: "artifact-to-awai-op-approver-yakuwari-yakuwari-capabilities-item-180",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiOpApproverYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiOpApproverYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link181 = defineLink({
  apiName: "artifact-to-awai-op-approver-yakuwari-yakuwari-runners-item-181",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiOpApproverYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiOpApproverYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link182 = defineLink({
  apiName: "artifact-to-data-cofog-map-record-182",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataCofogMapRecord" } },
  toMany: { object: objDataCofogMapRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link183 = defineLink({
  apiName: "artifact-to-data-ministries-record-183",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataMinistriesRecord" } },
  toMany: { object: objDataMinistriesRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link184 = defineLink({
  apiName: "artifact-to-expected-jp-fy2023-year-refused-refusal-record-184",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedJpFy2023YearRefusedRefusalRecord" } },
  toMany: { object: objExpectedJpFy2023YearRefusedRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link185 = defineLink({
  apiName: "artifact-to-expected-jp-fy2024-digest-refused-refusal-record-185",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedJpFy2024DigestRefusedRefusalRecord" } },
  toMany: { object: objExpectedJpFy2024DigestRefusedRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link186 = defineLink({
  apiName: "artifact-to-expected-jp-fy2024-general-result-record-186",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedJpFy2024GeneralResultRecord" } },
  toMany: { object: objExpectedJpFy2024GeneralResultRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link187 = defineLink({
  apiName: "artifact-to-expected-jp-fy2024-general-result-sources-item-187",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedJpFy2024GeneralResultSourcesItem" } },
  toMany: { object: objExpectedJpFy2024GeneralResultSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link188 = defineLink({
  apiName: "artifact-to-expected-jp-fy2024-general-result-checks-item-188",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedJpFy2024GeneralResultChecksItem" } },
  toMany: { object: objExpectedJpFy2024GeneralResultChecksItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link189 = defineLink({
  apiName: "artifact-to-expected-jp-fy2024-general-result-rows-item-189",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedJpFy2024GeneralResultRowsItem" } },
  toMany: { object: objExpectedJpFy2024GeneralResultRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link190 = defineLink({
  apiName: "artifact-to-expected-rank-ministries-refused-refusal-record-190",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedRankMinistriesRefusedRefusalRecord" } },
  toMany: { object: objExpectedRankMinistriesRefusedRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link191 = defineLink({
  apiName: "artifact-to-requests-jp-fy2023-year-refused-record-191",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsJpFy2023YearRefusedRecord" } },
  toMany: { object: objRequestsJpFy2023YearRefusedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link192 = defineLink({
  apiName: "artifact-to-requests-jp-fy2023-year-refused-sources-item-192",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsJpFy2023YearRefusedSourcesItem" } },
  toMany: { object: objRequestsJpFy2023YearRefusedSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link193 = defineLink({
  apiName: "artifact-to-requests-jp-fy2024-digest-refused-record-193",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsJpFy2024DigestRefusedRecord" } },
  toMany: { object: objRequestsJpFy2024DigestRefusedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link194 = defineLink({
  apiName: "artifact-to-requests-jp-fy2024-digest-refused-sources-item-194",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsJpFy2024DigestRefusedSourcesItem" } },
  toMany: { object: objRequestsJpFy2024DigestRefusedSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link195 = defineLink({
  apiName: "artifact-to-requests-jp-fy2024-general-record-195",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsJpFy2024GeneralRecord" } },
  toMany: { object: objRequestsJpFy2024GeneralRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link196 = defineLink({
  apiName: "artifact-to-requests-jp-fy2024-general-sources-item-196",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsJpFy2024GeneralSourcesItem" } },
  toMany: { object: objRequestsJpFy2024GeneralSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link197 = defineLink({
  apiName: "artifact-to-requests-rank-ministries-refused-record-197",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsRankMinistriesRefusedRecord" } },
  toMany: { object: objRequestsRankMinistriesRefusedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link198 = defineLink({
  apiName: "artifact-to-awai-public-funds-itonami-record-198",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiPublicFundsItonamiRecord" } },
  toMany: { object: objAwaiPublicFundsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link199 = defineLink({
  apiName: "artifact-to-awai-public-funds-itonami-capabilities-item-199",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiPublicFundsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiPublicFundsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link200 = defineLink({
  apiName: "artifact-to-awai-public-funds-yakuwari-record-200",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiPublicFundsYakuwariRecord" } },
  toMany: { object: objAwaiPublicFundsYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link201 = defineLink({
  apiName: "artifact-to-awai-public-funds-yakuwari-yakuwari-capabilities-item-201",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiPublicFundsYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiPublicFundsYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link202 = defineLink({
  apiName: "artifact-to-awai-public-funds-yakuwari-yakuwari-runners-item-202",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiPublicFundsYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiPublicFundsYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link203 = defineLink({
  apiName: "artifact-to-expected-place-order-refused-refusal-record-203",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedPlaceOrderRefusedRefusalRecord" } },
  toMany: { object: objExpectedPlaceOrderRefusedRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link204 = defineLink({
  apiName: "artifact-to-expected-reconcile-holdings-result-record-204",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileHoldingsResultRecord" } },
  toMany: { object: objExpectedReconcileHoldingsResultRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link205 = defineLink({
  apiName: "artifact-to-expected-reconcile-holdings-result-sources-item-205",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileHoldingsResultSourcesItem" } },
  toMany: { object: objExpectedReconcileHoldingsResultSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link206 = defineLink({
  apiName: "artifact-to-expected-reconcile-holdings-result-lines-item-206",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileHoldingsResultLinesItem" } },
  toMany: { object: objExpectedReconcileHoldingsResultLinesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link207 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-iso-result-record-207",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementIsoResultRecord" } },
  toMany: { object: objExpectedReconcileSettlementIsoResultRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link208 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-iso-result-sources-item-208",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementIsoResultSourcesItem" } },
  toMany: { object: objExpectedReconcileSettlementIsoResultSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link209 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-iso-result-confirmations-item-209",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementIsoResultConfirmationsItem" } },
  toMany: { object: objExpectedReconcileSettlementIsoResultConfirmationsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link210 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-iso-result-messages-item-210",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementIsoResultMessagesItem" } },
  toMany: { object: objExpectedReconcileSettlementIsoResultMessagesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link211 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-iso-result-status-item-211",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementIsoResultStatusItem" } },
  toMany: { object: objExpectedReconcileSettlementIsoResultStatusItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link212 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-mt-diff-result-record-212",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementMtDiffResultRecord" } },
  toMany: { object: objExpectedReconcileSettlementMtDiffResultRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link213 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-mt-diff-result-sources-item-213",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementMtDiffResultSourcesItem" } },
  toMany: { object: objExpectedReconcileSettlementMtDiffResultSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link214 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-mt-diff-result-confirmations-item-214",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementMtDiffResultConfirmationsItem" } },
  toMany: { object: objExpectedReconcileSettlementMtDiffResultConfirmationsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link215 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-mt-diff-result-messages-item-215",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementMtDiffResultMessagesItem" } },
  toMany: { object: objExpectedReconcileSettlementMtDiffResultMessagesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link216 = defineLink({
  apiName: "artifact-to-expected-reconcile-settlement-mt-diff-result-status-item-216",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedReconcileSettlementMtDiffResultStatusItem" } },
  toMany: { object: objExpectedReconcileSettlementMtDiffResultStatusItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link217 = defineLink({
  apiName: "artifact-to-expected-sese023-receive-apmt-result-record-217",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSese023ReceiveApmtResultRecord" } },
  toMany: { object: objExpectedSese023ReceiveApmtResultRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link218 = defineLink({
  apiName: "artifact-to-expected-sese023-receive-apmt-result-sources-item-218",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSese023ReceiveApmtResultSourcesItem" } },
  toMany: { object: objExpectedSese023ReceiveApmtResultSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link219 = defineLink({
  apiName: "artifact-to-expected-sese023-receive-apmt-result-validation-item-219",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSese023ReceiveApmtResultValidationItem" } },
  toMany: { object: objExpectedSese023ReceiveApmtResultValidationItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link220 = defineLink({
  apiName: "artifact-to-expected-sese023-refused-isin-refusal-record-220",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedSese023RefusedIsinRefusalRecord" } },
  toMany: { object: objExpectedSese023RefusedIsinRefusalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link221 = defineLink({
  apiName: "artifact-to-requests-place-order-refused-record-221",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsPlaceOrderRefusedRecord" } },
  toMany: { object: objRequestsPlaceOrderRefusedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link222 = defineLink({
  apiName: "artifact-to-requests-reconcile-holdings-record-222",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsReconcileHoldingsRecord" } },
  toMany: { object: objRequestsReconcileHoldingsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link223 = defineLink({
  apiName: "artifact-to-requests-reconcile-holdings-positions-item-223",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsReconcileHoldingsPositionsItem" } },
  toMany: { object: objRequestsReconcileHoldingsPositionsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link224 = defineLink({
  apiName: "artifact-to-requests-reconcile-settlement-iso-record-224",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsReconcileSettlementIsoRecord" } },
  toMany: { object: objRequestsReconcileSettlementIsoRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link225 = defineLink({
  apiName: "artifact-to-requests-reconcile-settlement-mt-diff-record-225",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsReconcileSettlementMtDiffRecord" } },
  toMany: { object: objRequestsReconcileSettlementMtDiffRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link226 = defineLink({
  apiName: "artifact-to-requests-sese023-receive-apmt-record-226",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsSese023ReceiveApmtRecord" } },
  toMany: { object: objRequestsSese023ReceiveApmtRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link227 = defineLink({
  apiName: "artifact-to-requests-sese023-refused-isin-record-227",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRequestsSese023RefusedIsinRecord" } },
  toMany: { object: objRequestsSese023RefusedIsinRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link228 = defineLink({
  apiName: "artifact-to-awai-securities-ops-itonami-record-228",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiSecuritiesOpsItonamiRecord" } },
  toMany: { object: objAwaiSecuritiesOpsItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link229 = defineLink({
  apiName: "artifact-to-awai-securities-ops-itonami-capabilities-item-229",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiSecuritiesOpsItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiSecuritiesOpsItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link230 = defineLink({
  apiName: "artifact-to-awai-securities-ops-yakuwari-record-230",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiSecuritiesOpsYakuwariRecord" } },
  toMany: { object: objAwaiSecuritiesOpsYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link231 = defineLink({
  apiName: "artifact-to-awai-securities-ops-yakuwari-yakuwari-capabilities-item-231",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link232 = defineLink({
  apiName: "artifact-to-awai-securities-ops-yakuwari-yakuwari-runners-item-232",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiSecuritiesOpsYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiSecuritiesOpsYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link233 = defineLink({
  apiName: "artifact-to-expected-bundle-record-233",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBundleRecord" } },
  toMany: { object: objExpectedBundleRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link234 = defineLink({
  apiName: "artifact-to-expected-bundle-snapshots-item-234",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBundleSnapshotsItem" } },
  toMany: { object: objExpectedBundleSnapshotsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link235 = defineLink({
  apiName: "artifact-to-expected-bundle-entries-item-235",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBundleEntriesItem" } },
  toMany: { object: objExpectedBundleEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link236 = defineLink({
  apiName: "artifact-to-expected-bundle-excluded-item-236",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExpectedBundleExcludedItem" } },
  toMany: { object: objExpectedBundleExcludedItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link237 = defineLink({
  apiName: "artifact-to-awai-web-research-itonami-record-237",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearchItonamiRecord" } },
  toMany: { object: objAwaiWebResearchItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link238 = defineLink({
  apiName: "artifact-to-awai-web-research-itonami-capabilities-item-238",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearchItonamiCapabilitiesItem" } },
  toMany: { object: objAwaiWebResearchItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link239 = defineLink({
  apiName: "artifact-to-awai-web-research-yakuwari-record-239",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearchYakuwariRecord" } },
  toMany: { object: objAwaiWebResearchYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link240 = defineLink({
  apiName: "artifact-to-awai-web-research-yakuwari-yakuwari-capabilities-item-240",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearchYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objAwaiWebResearchYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link241 = defineLink({
  apiName: "artifact-to-awai-web-research-yakuwari-yakuwari-runners-item-241",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAwaiWebResearchYakuwariYakuwariRunnersItem" } },
  toMany: { object: objAwaiWebResearchYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link242 = defineLink({
  apiName: "artifact-to-itonami-compat-itonami-record-242",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiCompatItonamiRecord" } },
  toMany: { object: objItonamiCompatItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link243 = defineLink({
  apiName: "artifact-to-itonami-compat-yakuwari-record-243",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiCompatYakuwariRecord" } },
  toMany: { object: objItonamiCompatYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link244 = defineLink({
  apiName: "artifact-to-itonami-compat-yakuwari-yakuwari-capabilities-item-244",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiCompatYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objItonamiCompatYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link245 = defineLink({
  apiName: "artifact-to-itonami-compat-yakuwari-yakuwari-runners-item-245",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiCompatYakuwariYakuwariRunnersItem" } },
  toMany: { object: objItonamiCompatYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link246 = defineLink({
  apiName: "artifact-to-itonami-ok-itonami-record-246",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiOkItonamiRecord" } },
  toMany: { object: objItonamiOkItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link247 = defineLink({
  apiName: "artifact-to-itonami-ok-itonami-capabilities-item-247",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiOkItonamiCapabilitiesItem" } },
  toMany: { object: objItonamiOkItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link248 = defineLink({
  apiName: "artifact-to-itonami-ok-yakuwari-record-248",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiOkYakuwariRecord" } },
  toMany: { object: objItonamiOkYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link249 = defineLink({
  apiName: "artifact-to-itonami-ok-yakuwari-yakuwari-capabilities-item-249",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiOkYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objItonamiOkYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link250 = defineLink({
  apiName: "artifact-to-system-one-loop-record-250",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSystemOneLoopRecord" } },
  toMany: { object: objSystemOneLoopRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createPolicyYakuwariEntry = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry,
  apiName: "create-policy-yakuwari-entry",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry,
  apiName: "modify-policy-yakuwari-entry",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariRecord = defineCreateObjectAction({
  objectType: objPolicyYakuwariRecord,
  apiName: "create-policy-yakuwari-record",
  displayName: "Create PolicyYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariRecord = defineModifyObjectAction({
  objectType: objPolicyYakuwariRecord,
  apiName: "modify-policy-yakuwari-record",
  displayName: "Modify PolicyYakuwari Record",
});
export const createPolicyYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objPolicyYakuwariYakuwariCapabilitiesItem,
  apiName: "create-policy-yakuwari-yakuwari-capabilities-item",
  displayName: "Create PolicyYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objPolicyYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-policy-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify PolicyYakuwari :yakuwari/capabilities Item",
});
export const createPolicyYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objPolicyYakuwariYakuwariRunnersItem,
  apiName: "create-policy-yakuwari-yakuwari-runners-item",
  displayName: "Create PolicyYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objPolicyYakuwariYakuwariRunnersItem,
  apiName: "modify-policy-yakuwari-yakuwari-runners-item",
  displayName: "Modify PolicyYakuwari :yakuwari/runners Item",
});
export const createPolicyYakuwariEntry2 = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry2,
  apiName: "create-policy-yakuwari-entry2",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry2 = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry2,
  apiName: "modify-policy-yakuwari-entry2",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariEntry3 = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry3,
  apiName: "create-policy-yakuwari-entry3",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry3 = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry3,
  apiName: "modify-policy-yakuwari-entry3",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariEntry4 = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry4,
  apiName: "create-policy-yakuwari-entry4",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry4 = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry4,
  apiName: "modify-policy-yakuwari-entry4",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariEntry5 = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry5,
  apiName: "create-policy-yakuwari-entry5",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry5 = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry5,
  apiName: "modify-policy-yakuwari-entry5",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariEntry6 = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry6,
  apiName: "create-policy-yakuwari-entry6",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry6 = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry6,
  apiName: "modify-policy-yakuwari-entry6",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariRecord2 = defineCreateObjectAction({
  objectType: objPolicyYakuwariRecord2,
  apiName: "create-policy-yakuwari-record2",
  displayName: "Create PolicyYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariRecord2 = defineModifyObjectAction({
  objectType: objPolicyYakuwariRecord2,
  apiName: "modify-policy-yakuwari-record2",
  displayName: "Modify PolicyYakuwari Record",
});
export const createPolicyYakuwariYakuwariCapabilitiesItem2 = defineCreateObjectAction({
  objectType: objPolicyYakuwariYakuwariCapabilitiesItem2,
  apiName: "create-policy-yakuwari-yakuwari-capabilities-item2",
  displayName: "Create PolicyYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariYakuwariCapabilitiesItem2 = defineModifyObjectAction({
  objectType: objPolicyYakuwariYakuwariCapabilitiesItem2,
  apiName: "modify-policy-yakuwari-yakuwari-capabilities-item2",
  displayName: "Modify PolicyYakuwari :yakuwari/capabilities Item",
});
export const createPolicyYakuwariYakuwariRunnersItem2 = defineCreateObjectAction({
  objectType: objPolicyYakuwariYakuwariRunnersItem2,
  apiName: "create-policy-yakuwari-yakuwari-runners-item2",
  displayName: "Create PolicyYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariYakuwariRunnersItem2 = defineModifyObjectAction({
  objectType: objPolicyYakuwariYakuwariRunnersItem2,
  apiName: "modify-policy-yakuwari-yakuwari-runners-item2",
  displayName: "Modify PolicyYakuwari :yakuwari/runners Item",
});
export const createPolicyYakuwariEntry7 = defineCreateObjectAction({
  objectType: objPolicyYakuwariEntry7,
  apiName: "create-policy-yakuwari-entry7",
  displayName: "Create PolicyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariEntry7 = defineModifyObjectAction({
  objectType: objPolicyYakuwariEntry7,
  apiName: "modify-policy-yakuwari-entry7",
  displayName: "Modify PolicyYakuwari Entry",
});
export const createPolicyYakuwariRecord3 = defineCreateObjectAction({
  objectType: objPolicyYakuwariRecord3,
  apiName: "create-policy-yakuwari-record3",
  displayName: "Create PolicyYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariRecord3 = defineModifyObjectAction({
  objectType: objPolicyYakuwariRecord3,
  apiName: "modify-policy-yakuwari-record3",
  displayName: "Modify PolicyYakuwari Record",
});
export const createPolicyYakuwariYakuwariCapabilitiesItem3 = defineCreateObjectAction({
  objectType: objPolicyYakuwariYakuwariCapabilitiesItem3,
  apiName: "create-policy-yakuwari-yakuwari-capabilities-item3",
  displayName: "Create PolicyYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariYakuwariCapabilitiesItem3 = defineModifyObjectAction({
  objectType: objPolicyYakuwariYakuwariCapabilitiesItem3,
  apiName: "modify-policy-yakuwari-yakuwari-capabilities-item3",
  displayName: "Modify PolicyYakuwari :yakuwari/capabilities Item",
});
export const createPolicyYakuwariYakuwariRunnersItem3 = defineCreateObjectAction({
  objectType: objPolicyYakuwariYakuwariRunnersItem3,
  apiName: "create-policy-yakuwari-yakuwari-runners-item3",
  displayName: "Create PolicyYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyPolicyYakuwariYakuwariRunnersItem3 = defineModifyObjectAction({
  objectType: objPolicyYakuwariYakuwariRunnersItem3,
  apiName: "modify-policy-yakuwari-yakuwari-runners-item3",
  displayName: "Modify PolicyYakuwari :yakuwari/runners Item",
});
export const createExamplesDeliveryProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesDeliveryProbePolicyRecord,
  apiName: "create-examples-delivery-probe-policy-record",
  displayName: "Create ExamplesDeliveryProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesDeliveryProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesDeliveryProbePolicyRecord,
  apiName: "modify-examples-delivery-probe-policy-record",
  displayName: "Modify ExamplesDeliveryProbePolicy Record",
});
export const createExamplesEventsProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesEventsProbePolicyRecord,
  apiName: "create-examples-events-probe-policy-record",
  displayName: "Create ExamplesEventsProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesEventsProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesEventsProbePolicyRecord,
  apiName: "modify-examples-events-probe-policy-record",
  displayName: "Modify ExamplesEventsProbePolicy Record",
});
export const createExamplesHostAdapterPolicyRecord = defineCreateObjectAction({
  objectType: objExamplesHostAdapterPolicyRecord,
  apiName: "create-examples-host-adapter-policy-record",
  displayName: "Create ExamplesHostAdapterPolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesHostAdapterPolicyRecord = defineModifyObjectAction({
  objectType: objExamplesHostAdapterPolicyRecord,
  apiName: "modify-examples-host-adapter-policy-record",
  displayName: "Modify ExamplesHostAdapterPolicy Record",
});
export const createExamplesIncidentsProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesIncidentsProbePolicyRecord,
  apiName: "create-examples-incidents-probe-policy-record",
  displayName: "Create ExamplesIncidentsProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesIncidentsProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesIncidentsProbePolicyRecord,
  apiName: "modify-examples-incidents-probe-policy-record",
  displayName: "Modify ExamplesIncidentsProbePolicy Record",
});
export const createExamplesJournalProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesJournalProbePolicyRecord,
  apiName: "create-examples-journal-probe-policy-record",
  displayName: "Create ExamplesJournalProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesJournalProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesJournalProbePolicyRecord,
  apiName: "modify-examples-journal-probe-policy-record",
  displayName: "Modify ExamplesJournalProbePolicy Record",
});
export const createExamplesLedgerProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesLedgerProbePolicyRecord,
  apiName: "create-examples-ledger-probe-policy-record",
  displayName: "Create ExamplesLedgerProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesLedgerProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesLedgerProbePolicyRecord,
  apiName: "modify-examples-ledger-probe-policy-record",
  displayName: "Modify ExamplesLedgerProbePolicy Record",
});
export const createExamplesLinksProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesLinksProbePolicyRecord,
  apiName: "create-examples-links-probe-policy-record",
  displayName: "Create ExamplesLinksProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesLinksProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesLinksProbePolicyRecord,
  apiName: "modify-examples-links-probe-policy-record",
  displayName: "Modify ExamplesLinksProbePolicy Record",
});
export const createExamplesNotepadProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesNotepadProbePolicyRecord,
  apiName: "create-examples-notepad-probe-policy-record",
  displayName: "Create ExamplesNotepadProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesNotepadProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesNotepadProbePolicyRecord,
  apiName: "modify-examples-notepad-probe-policy-record",
  displayName: "Modify ExamplesNotepadProbePolicy Record",
});
export const createExamplesRenderProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesRenderProbePolicyRecord,
  apiName: "create-examples-render-probe-policy-record",
  displayName: "Create ExamplesRenderProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesRenderProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesRenderProbePolicyRecord,
  apiName: "modify-examples-render-probe-policy-record",
  displayName: "Modify ExamplesRenderProbePolicy Record",
});
export const createExamplesRunsMsgPolicyRecord = defineCreateObjectAction({
  objectType: objExamplesRunsMsgPolicyRecord,
  apiName: "create-examples-runs-msg-policy-record",
  displayName: "Create ExamplesRunsMsgPolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesRunsMsgPolicyRecord = defineModifyObjectAction({
  objectType: objExamplesRunsMsgPolicyRecord,
  apiName: "modify-examples-runs-msg-policy-record",
  displayName: "Modify ExamplesRunsMsgPolicy Record",
});
export const createExamplesStoreProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesStoreProbePolicyRecord,
  apiName: "create-examples-store-probe-policy-record",
  displayName: "Create ExamplesStoreProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesStoreProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesStoreProbePolicyRecord,
  apiName: "modify-examples-store-probe-policy-record",
  displayName: "Modify ExamplesStoreProbePolicy Record",
});
export const createExamplesTasksProbePolicyRecord = defineCreateObjectAction({
  objectType: objExamplesTasksProbePolicyRecord,
  apiName: "create-examples-tasks-probe-policy-record",
  displayName: "Create ExamplesTasksProbePolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesTasksProbePolicyRecord = defineModifyObjectAction({
  objectType: objExamplesTasksProbePolicyRecord,
  apiName: "modify-examples-tasks-probe-policy-record",
  displayName: "Modify ExamplesTasksProbePolicy Record",
});
export const createAppBuildRecord = defineCreateObjectAction({
  objectType: objAppBuildRecord,
  apiName: "create-app-build-record",
  displayName: "Create AppBuild Record",
  primaryKeyOption: "userInput",
});
export const modifyAppBuildRecord = defineModifyObjectAction({
  objectType: objAppBuildRecord,
  apiName: "modify-app-build-record",
  displayName: "Modify AppBuild Record",
});
export const createAppTestRecord = defineCreateObjectAction({
  objectType: objAppTestRecord,
  apiName: "create-app-test-record",
  displayName: "Create AppTest Record",
  primaryKeyOption: "userInput",
});
export const modifyAppTestRecord = defineModifyObjectAction({
  objectType: objAppTestRecord,
  apiName: "modify-app-test-record",
  displayName: "Modify AppTest Record",
});
export const createAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord = defineCreateObjectAction({
  objectType: objAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord,
  apiName: "create-awai-web-research20261118-index-draft396c90452d4396aa-record",
  displayName: "Create AwaiWebResearch20261118IndexDraft396c90452d4396aa Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord = defineModifyObjectAction({
  objectType: objAwaiWebResearch20261118IndexDraft396c90452d4396aaRecord,
  apiName: "modify-awai-web-research20261118-index-draft396c90452d4396aa-record",
  displayName: "Modify AwaiWebResearch20261118IndexDraft396c90452d4396aa Record",
});
export const createAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem = defineCreateObjectAction({
  objectType: objAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem,
  apiName: "create-awai-web-research20261118-index-draft396c90452d4396aa-snapshots-item",
  displayName: "Create AwaiWebResearch20261118IndexDraft396c90452d4396aa :snapshots Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem = defineModifyObjectAction({
  objectType: objAwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem,
  apiName: "modify-awai-web-research20261118-index-draft396c90452d4396aa-snapshots-item",
  displayName: "Modify AwaiWebResearch20261118IndexDraft396c90452d4396aa :snapshots Item",
});
export const createAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem = defineCreateObjectAction({
  objectType: objAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem,
  apiName: "create-awai-web-research20261118-index-draft396c90452d4396aa-entries-item",
  displayName: "Create AwaiWebResearch20261118IndexDraft396c90452d4396aa :entries Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem = defineModifyObjectAction({
  objectType: objAwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem,
  apiName: "modify-awai-web-research20261118-index-draft396c90452d4396aa-entries-item",
  displayName: "Modify AwaiWebResearch20261118IndexDraft396c90452d4396aa :entries Item",
});
export const createAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord = defineCreateObjectAction({
  objectType: objAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord,
  apiName: "create-awai-web-research20261118-persist-receipt396c90452d4396aa-record",
  displayName: "Create AwaiWebResearch20261118PersistReceipt396c90452d4396aa Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord = defineModifyObjectAction({
  objectType: objAwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord,
  apiName: "modify-awai-web-research20261118-persist-receipt396c90452d4396aa-record",
  displayName: "Modify AwaiWebResearch20261118PersistReceipt396c90452d4396aa Record",
});
export const createEvidenceRailSelfhostGate20261022Record = defineCreateObjectAction({
  objectType: objEvidenceRailSelfhostGate20261022Record,
  apiName: "create-evidence-rail-selfhost-gate20261022-record",
  displayName: "Create EvidenceRailSelfhostGate20261022 Record",
  primaryKeyOption: "userInput",
});
export const modifyEvidenceRailSelfhostGate20261022Record = defineModifyObjectAction({
  objectType: objEvidenceRailSelfhostGate20261022Record,
  apiName: "modify-evidence-rail-selfhost-gate20261022-record",
  displayName: "Modify EvidenceRailSelfhostGate20261022 Record",
});
export const createEvidenceScheduleSelfhostGate20261022Record = defineCreateObjectAction({
  objectType: objEvidenceScheduleSelfhostGate20261022Record,
  apiName: "create-evidence-schedule-selfhost-gate20261022-record",
  displayName: "Create EvidenceScheduleSelfhostGate20261022 Record",
  primaryKeyOption: "userInput",
});
export const modifyEvidenceScheduleSelfhostGate20261022Record = defineModifyObjectAction({
  objectType: objEvidenceScheduleSelfhostGate20261022Record,
  apiName: "modify-evidence-schedule-selfhost-gate20261022-record",
  displayName: "Modify EvidenceScheduleSelfhostGate20261022 Record",
});
export const createEvidenceSelfOrgSelfhostGate20261022Record = defineCreateObjectAction({
  objectType: objEvidenceSelfOrgSelfhostGate20261022Record,
  apiName: "create-evidence-self-org-selfhost-gate20261022-record",
  displayName: "Create EvidenceSelfOrgSelfhostGate20261022 Record",
  primaryKeyOption: "userInput",
});
export const modifyEvidenceSelfOrgSelfhostGate20261022Record = defineModifyObjectAction({
  objectType: objEvidenceSelfOrgSelfhostGate20261022Record,
  apiName: "modify-evidence-self-org-selfhost-gate20261022-record",
  displayName: "Modify EvidenceSelfOrgSelfhostGate20261022 Record",
});
export const createEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem = defineCreateObjectAction({
  objectType: objEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem,
  apiName: "create-evidence-self-org-selfhost-gate20261022-negative-controls-item",
  displayName: "Create EvidenceSelfOrgSelfhostGate20261022 :negative-controls Item",
  primaryKeyOption: "userInput",
});
export const modifyEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem = defineModifyObjectAction({
  objectType: objEvidenceSelfOrgSelfhostGate20261022NegativeControlsItem,
  apiName: "modify-evidence-self-org-selfhost-gate20261022-negative-controls-item",
  displayName: "Modify EvidenceSelfOrgSelfhostGate20261022 :negative-controls Item",
});
export const createExpectedCamt054RefusedUnsupportedRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedCamt054RefusedUnsupportedRefusalRecord,
  apiName: "create-expected-camt054-refused-unsupported-refusal-record",
  displayName: "Create ExpectedCamt054RefusedUnsupportedRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedCamt054RefusedUnsupportedRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedCamt054RefusedUnsupportedRefusalRecord,
  apiName: "modify-expected-camt054-refused-unsupported-refusal-record",
  displayName: "Modify ExpectedCamt054RefusedUnsupportedRefusal Record",
});
export const createExpectedMt103UsdDraftRecord = defineCreateObjectAction({
  objectType: objExpectedMt103UsdDraftRecord,
  apiName: "create-expected-mt103-usd-draft-record",
  displayName: "Create ExpectedMt103UsdDraft Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedMt103UsdDraftRecord = defineModifyObjectAction({
  objectType: objExpectedMt103UsdDraftRecord,
  apiName: "modify-expected-mt103-usd-draft-record",
  displayName: "Modify ExpectedMt103UsdDraft Record",
});
export const createExpectedMt103UsdDraftSourcesItem = defineCreateObjectAction({
  objectType: objExpectedMt103UsdDraftSourcesItem,
  apiName: "create-expected-mt103-usd-draft-sources-item",
  displayName: "Create ExpectedMt103UsdDraft :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedMt103UsdDraftSourcesItem = defineModifyObjectAction({
  objectType: objExpectedMt103UsdDraftSourcesItem,
  apiName: "modify-expected-mt103-usd-draft-sources-item",
  displayName: "Modify ExpectedMt103UsdDraft :sources Item",
});
export const createExpectedMt103UsdDraftValidationItem = defineCreateObjectAction({
  objectType: objExpectedMt103UsdDraftValidationItem,
  apiName: "create-expected-mt103-usd-draft-validation-item",
  displayName: "Create ExpectedMt103UsdDraft :validation Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedMt103UsdDraftValidationItem = defineModifyObjectAction({
  objectType: objExpectedMt103UsdDraftValidationItem,
  apiName: "modify-expected-mt103-usd-draft-validation-item",
  displayName: "Modify ExpectedMt103UsdDraft :validation Item",
});
export const createExpectedPacs008UsdTwoDraftRecord = defineCreateObjectAction({
  objectType: objExpectedPacs008UsdTwoDraftRecord,
  apiName: "create-expected-pacs008-usd-two-draft-record",
  displayName: "Create ExpectedPacs008UsdTwoDraft Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPacs008UsdTwoDraftRecord = defineModifyObjectAction({
  objectType: objExpectedPacs008UsdTwoDraftRecord,
  apiName: "modify-expected-pacs008-usd-two-draft-record",
  displayName: "Modify ExpectedPacs008UsdTwoDraft Record",
});
export const createExpectedPacs008UsdTwoDraftSourcesItem = defineCreateObjectAction({
  objectType: objExpectedPacs008UsdTwoDraftSourcesItem,
  apiName: "create-expected-pacs008-usd-two-draft-sources-item",
  displayName: "Create ExpectedPacs008UsdTwoDraft :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPacs008UsdTwoDraftSourcesItem = defineModifyObjectAction({
  objectType: objExpectedPacs008UsdTwoDraftSourcesItem,
  apiName: "modify-expected-pacs008-usd-two-draft-sources-item",
  displayName: "Modify ExpectedPacs008UsdTwoDraft :sources Item",
});
export const createExpectedPacs008UsdTwoDraftValidationItem = defineCreateObjectAction({
  objectType: objExpectedPacs008UsdTwoDraftValidationItem,
  apiName: "create-expected-pacs008-usd-two-draft-validation-item",
  displayName: "Create ExpectedPacs008UsdTwoDraft :validation Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPacs008UsdTwoDraftValidationItem = defineModifyObjectAction({
  objectType: objExpectedPacs008UsdTwoDraftValidationItem,
  apiName: "modify-expected-pacs008-usd-two-draft-validation-item",
  displayName: "Modify ExpectedPacs008UsdTwoDraft :validation Item",
});
export const createExpectedPain001EurSingleDraftRecord = defineCreateObjectAction({
  objectType: objExpectedPain001EurSingleDraftRecord,
  apiName: "create-expected-pain001-eur-single-draft-record",
  displayName: "Create ExpectedPain001EurSingleDraft Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPain001EurSingleDraftRecord = defineModifyObjectAction({
  objectType: objExpectedPain001EurSingleDraftRecord,
  apiName: "modify-expected-pain001-eur-single-draft-record",
  displayName: "Modify ExpectedPain001EurSingleDraft Record",
});
export const createExpectedPain001EurSingleDraftSourcesItem = defineCreateObjectAction({
  objectType: objExpectedPain001EurSingleDraftSourcesItem,
  apiName: "create-expected-pain001-eur-single-draft-sources-item",
  displayName: "Create ExpectedPain001EurSingleDraft :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPain001EurSingleDraftSourcesItem = defineModifyObjectAction({
  objectType: objExpectedPain001EurSingleDraftSourcesItem,
  apiName: "modify-expected-pain001-eur-single-draft-sources-item",
  displayName: "Modify ExpectedPain001EurSingleDraft :sources Item",
});
export const createExpectedPain001EurSingleDraftValidationItem = defineCreateObjectAction({
  objectType: objExpectedPain001EurSingleDraftValidationItem,
  apiName: "create-expected-pain001-eur-single-draft-validation-item",
  displayName: "Create ExpectedPain001EurSingleDraft :validation Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPain001EurSingleDraftValidationItem = defineModifyObjectAction({
  objectType: objExpectedPain001EurSingleDraftValidationItem,
  apiName: "modify-expected-pain001-eur-single-draft-validation-item",
  displayName: "Modify ExpectedPain001EurSingleDraft :validation Item",
});
export const createExpectedPain001RefusedUppercaseUetrRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedPain001RefusedUppercaseUetrRefusalRecord,
  apiName: "create-expected-pain001-refused-uppercase-uetr-refusal-record",
  displayName: "Create ExpectedPain001RefusedUppercaseUetrRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPain001RefusedUppercaseUetrRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedPain001RefusedUppercaseUetrRefusalRecord,
  apiName: "modify-expected-pain001-refused-uppercase-uetr-refusal-record",
  displayName: "Modify ExpectedPain001RefusedUppercaseUetrRefusal Record",
});
export const createRequestsCamt054RefusedUnsupportedRecord = defineCreateObjectAction({
  objectType: objRequestsCamt054RefusedUnsupportedRecord,
  apiName: "create-requests-camt054-refused-unsupported-record",
  displayName: "Create RequestsCamt054RefusedUnsupported Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsCamt054RefusedUnsupportedRecord = defineModifyObjectAction({
  objectType: objRequestsCamt054RefusedUnsupportedRecord,
  apiName: "modify-requests-camt054-refused-unsupported-record",
  displayName: "Modify RequestsCamt054RefusedUnsupported Record",
});
export const createRequestsMt103UsdRecord = defineCreateObjectAction({
  objectType: objRequestsMt103UsdRecord,
  apiName: "create-requests-mt103-usd-record",
  displayName: "Create RequestsMt103Usd Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsMt103UsdRecord = defineModifyObjectAction({
  objectType: objRequestsMt103UsdRecord,
  apiName: "modify-requests-mt103-usd-record",
  displayName: "Modify RequestsMt103Usd Record",
});
export const createRequestsPacs008UsdTwoRecord = defineCreateObjectAction({
  objectType: objRequestsPacs008UsdTwoRecord,
  apiName: "create-requests-pacs008-usd-two-record",
  displayName: "Create RequestsPacs008UsdTwo Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsPacs008UsdTwoRecord = defineModifyObjectAction({
  objectType: objRequestsPacs008UsdTwoRecord,
  apiName: "modify-requests-pacs008-usd-two-record",
  displayName: "Modify RequestsPacs008UsdTwo Record",
});
export const createRequestsPain001EurSingleRecord = defineCreateObjectAction({
  objectType: objRequestsPain001EurSingleRecord,
  apiName: "create-requests-pain001-eur-single-record",
  displayName: "Create RequestsPain001EurSingle Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsPain001EurSingleRecord = defineModifyObjectAction({
  objectType: objRequestsPain001EurSingleRecord,
  apiName: "modify-requests-pain001-eur-single-record",
  displayName: "Modify RequestsPain001EurSingle Record",
});
export const createRequestsPain001RefusedUppercaseUetrRecord = defineCreateObjectAction({
  objectType: objRequestsPain001RefusedUppercaseUetrRecord,
  apiName: "create-requests-pain001-refused-uppercase-uetr-record",
  displayName: "Create RequestsPain001RefusedUppercaseUetr Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsPain001RefusedUppercaseUetrRecord = defineModifyObjectAction({
  objectType: objRequestsPain001RefusedUppercaseUetrRecord,
  apiName: "modify-requests-pain001-refused-uppercase-uetr-record",
  displayName: "Modify RequestsPain001RefusedUppercaseUetr Record",
});
export const createAwaiBankingOpsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiBankingOpsItonamiRecord,
  apiName: "create-awai-banking-ops-itonami-record",
  displayName: "Create AwaiBankingOpsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiBankingOpsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiBankingOpsItonamiRecord,
  apiName: "modify-awai-banking-ops-itonami-record",
  displayName: "Modify AwaiBankingOpsItonami Record",
});
export const createAwaiBankingOpsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiBankingOpsItonamiCapabilitiesItem,
  apiName: "create-awai-banking-ops-itonami-capabilities-item",
  displayName: "Create AwaiBankingOpsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiBankingOpsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiBankingOpsItonamiCapabilitiesItem,
  apiName: "modify-awai-banking-ops-itonami-capabilities-item",
  displayName: "Modify AwaiBankingOpsItonami :capabilities Item",
});
export const createAwaiBankingOpsYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiBankingOpsYakuwariRecord,
  apiName: "create-awai-banking-ops-yakuwari-record",
  displayName: "Create AwaiBankingOpsYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiBankingOpsYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiBankingOpsYakuwariRecord,
  apiName: "modify-awai-banking-ops-yakuwari-record",
  displayName: "Modify AwaiBankingOpsYakuwari Record",
});
export const createAwaiBankingOpsYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiBankingOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-banking-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiBankingOpsYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiBankingOpsYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiBankingOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-banking-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiBankingOpsYakuwari :yakuwari/capabilities Item",
});
export const createAwaiBankingOpsYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiBankingOpsYakuwariYakuwariRunnersItem,
  apiName: "create-awai-banking-ops-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiBankingOpsYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiBankingOpsYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiBankingOpsYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-banking-ops-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiBankingOpsYakuwari :yakuwari/runners Item",
});
export const createExpectedContribImageOwnWorkRecord = defineCreateObjectAction({
  objectType: objExpectedContribImageOwnWorkRecord,
  apiName: "create-expected-contrib-image-own-work-record",
  displayName: "Create ExpectedContribImageOwnWork Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedContribImageOwnWorkRecord = defineModifyObjectAction({
  objectType: objExpectedContribImageOwnWorkRecord,
  apiName: "modify-expected-contrib-image-own-work-record",
  displayName: "Modify ExpectedContribImageOwnWork Record",
});
export const createExpectedContribPostWithdrawnRecord = defineCreateObjectAction({
  objectType: objExpectedContribPostWithdrawnRecord,
  apiName: "create-expected-contrib-post-withdrawn-record",
  displayName: "Create ExpectedContribPostWithdrawn Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedContribPostWithdrawnRecord = defineModifyObjectAction({
  objectType: objExpectedContribPostWithdrawnRecord,
  apiName: "modify-expected-contrib-post-withdrawn-record",
  displayName: "Modify ExpectedContribPostWithdrawn Record",
});
export const createExpectedContribTextNoRightsBasisRecord = defineCreateObjectAction({
  objectType: objExpectedContribTextNoRightsBasisRecord,
  apiName: "create-expected-contrib-text-no-rights-basis-record",
  displayName: "Create ExpectedContribTextNoRightsBasis Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedContribTextNoRightsBasisRecord = defineModifyObjectAction({
  objectType: objExpectedContribTextNoRightsBasisRecord,
  apiName: "modify-expected-contrib-text-no-rights-basis-record",
  displayName: "Modify ExpectedContribTextNoRightsBasis Record",
});
export const createExpectedContribVideoDuplicateRecord = defineCreateObjectAction({
  objectType: objExpectedContribVideoDuplicateRecord,
  apiName: "create-expected-contrib-video-duplicate-record",
  displayName: "Create ExpectedContribVideoDuplicate Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedContribVideoDuplicateRecord = defineModifyObjectAction({
  objectType: objExpectedContribVideoDuplicateRecord,
  apiName: "modify-expected-contrib-video-duplicate-record",
  displayName: "Modify ExpectedContribVideoDuplicate Record",
});
export const createRequestsContribImageOwnWorkRecord = defineCreateObjectAction({
  objectType: objRequestsContribImageOwnWorkRecord,
  apiName: "create-requests-contrib-image-own-work-record",
  displayName: "Create RequestsContribImageOwnWork Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsContribImageOwnWorkRecord = defineModifyObjectAction({
  objectType: objRequestsContribImageOwnWorkRecord,
  apiName: "modify-requests-contrib-image-own-work-record",
  displayName: "Modify RequestsContribImageOwnWork Record",
});
export const createRequestsContribPostWithdrawnRecord = defineCreateObjectAction({
  objectType: objRequestsContribPostWithdrawnRecord,
  apiName: "create-requests-contrib-post-withdrawn-record",
  displayName: "Create RequestsContribPostWithdrawn Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsContribPostWithdrawnRecord = defineModifyObjectAction({
  objectType: objRequestsContribPostWithdrawnRecord,
  apiName: "modify-requests-contrib-post-withdrawn-record",
  displayName: "Modify RequestsContribPostWithdrawn Record",
});
export const createRequestsContribTextNoRightsBasisRecord = defineCreateObjectAction({
  objectType: objRequestsContribTextNoRightsBasisRecord,
  apiName: "create-requests-contrib-text-no-rights-basis-record",
  displayName: "Create RequestsContribTextNoRightsBasis Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsContribTextNoRightsBasisRecord = defineModifyObjectAction({
  objectType: objRequestsContribTextNoRightsBasisRecord,
  apiName: "modify-requests-contrib-text-no-rights-basis-record",
  displayName: "Modify RequestsContribTextNoRightsBasis Record",
});
export const createRequestsContribVideoDuplicateRecord = defineCreateObjectAction({
  objectType: objRequestsContribVideoDuplicateRecord,
  apiName: "create-requests-contrib-video-duplicate-record",
  displayName: "Create RequestsContribVideoDuplicate Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsContribVideoDuplicateRecord = defineModifyObjectAction({
  objectType: objRequestsContribVideoDuplicateRecord,
  apiName: "modify-requests-contrib-video-duplicate-record",
  displayName: "Modify RequestsContribVideoDuplicate Record",
});
export const createAwaiDataContributionRewardsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiDataContributionRewardsItonamiRecord,
  apiName: "create-awai-data-contribution-rewards-itonami-record",
  displayName: "Create AwaiDataContributionRewardsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiDataContributionRewardsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiDataContributionRewardsItonamiRecord,
  apiName: "modify-awai-data-contribution-rewards-itonami-record",
  displayName: "Modify AwaiDataContributionRewardsItonami Record",
});
export const createAwaiDataContributionRewardsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiDataContributionRewardsItonamiCapabilitiesItem,
  apiName: "create-awai-data-contribution-rewards-itonami-capabilities-item",
  displayName: "Create AwaiDataContributionRewardsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiDataContributionRewardsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiDataContributionRewardsItonamiCapabilitiesItem,
  apiName: "modify-awai-data-contribution-rewards-itonami-capabilities-item",
  displayName: "Modify AwaiDataContributionRewardsItonami :capabilities Item",
});
export const createAwaiDataContributionRewardsYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiDataContributionRewardsYakuwariRecord,
  apiName: "create-awai-data-contribution-rewards-yakuwari-record",
  displayName: "Create AwaiDataContributionRewardsYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiDataContributionRewardsYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiDataContributionRewardsYakuwariRecord,
  apiName: "modify-awai-data-contribution-rewards-yakuwari-record",
  displayName: "Modify AwaiDataContributionRewardsYakuwari Record",
});
export const createAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-data-contribution-rewards-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiDataContributionRewardsYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiDataContributionRewardsYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-data-contribution-rewards-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiDataContributionRewardsYakuwari :yakuwari/capabilities Item",
});
export const createAwaiDataContributionRewardsYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiDataContributionRewardsYakuwariYakuwariRunnersItem,
  apiName: "create-awai-data-contribution-rewards-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiDataContributionRewardsYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiDataContributionRewardsYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiDataContributionRewardsYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-data-contribution-rewards-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiDataContributionRewardsYakuwari :yakuwari/runners Item",
});
export const createAwaiGrowthEconomyItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthEconomyItonamiRecord,
  apiName: "create-awai-growth-economy-itonami-record",
  displayName: "Create AwaiGrowthEconomyItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthEconomyItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthEconomyItonamiRecord,
  apiName: "modify-awai-growth-economy-itonami-record",
  displayName: "Modify AwaiGrowthEconomyItonami Record",
});
export const createAwaiGrowthEconomyItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthEconomyItonamiCapabilitiesItem,
  apiName: "create-awai-growth-economy-itonami-capabilities-item",
  displayName: "Create AwaiGrowthEconomyItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthEconomyItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthEconomyItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-economy-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthEconomyItonami :capabilities Item",
});
export const createAwaiGrowthEconomyYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthEconomyYakuwariEntry,
  apiName: "create-awai-growth-economy-yakuwari-entry",
  displayName: "Create AwaiGrowthEconomyYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthEconomyYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthEconomyYakuwariEntry,
  apiName: "modify-awai-growth-economy-yakuwari-entry",
  displayName: "Modify AwaiGrowthEconomyYakuwari Entry",
});
export const createAwaiGrowthIsekaiAdoptionItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionItonamiRecord,
  apiName: "create-awai-growth-isekai-adoption-itonami-record",
  displayName: "Create AwaiGrowthIsekaiAdoptionItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthIsekaiAdoptionItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionItonamiRecord,
  apiName: "modify-awai-growth-isekai-adoption-itonami-record",
  displayName: "Modify AwaiGrowthIsekaiAdoptionItonami Record",
});
export const createAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem,
  apiName: "create-awai-growth-isekai-adoption-itonami-capabilities-item",
  displayName: "Create AwaiGrowthIsekaiAdoptionItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-isekai-adoption-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthIsekaiAdoptionItonami :capabilities Item",
});
export const createAwaiGrowthIsekaiAdoptionYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionYakuwariRecord,
  apiName: "create-awai-growth-isekai-adoption-yakuwari-record",
  displayName: "Create AwaiGrowthIsekaiAdoptionYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthIsekaiAdoptionYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionYakuwariRecord,
  apiName: "modify-awai-growth-isekai-adoption-yakuwari-record",
  displayName: "Modify AwaiGrowthIsekaiAdoptionYakuwari Record",
});
export const createAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-growth-isekai-adoption-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-growth-isekai-adoption-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/capabilities Item",
});
export const createAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem,
  apiName: "create-awai-growth-isekai-adoption-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiGrowthIsekaiAdoptionYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-growth-isekai-adoption-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiGrowthIsekaiAdoptionYakuwari :yakuwari/runners Item",
});
export const createAwaiGrowthMarketingItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthMarketingItonamiRecord,
  apiName: "create-awai-growth-marketing-itonami-record",
  displayName: "Create AwaiGrowthMarketingItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthMarketingItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthMarketingItonamiRecord,
  apiName: "modify-awai-growth-marketing-itonami-record",
  displayName: "Modify AwaiGrowthMarketingItonami Record",
});
export const createAwaiGrowthMarketingItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthMarketingItonamiCapabilitiesItem,
  apiName: "create-awai-growth-marketing-itonami-capabilities-item",
  displayName: "Create AwaiGrowthMarketingItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthMarketingItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthMarketingItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-marketing-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthMarketingItonami :capabilities Item",
});
export const createAwaiGrowthMarketingYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthMarketingYakuwariEntry,
  apiName: "create-awai-growth-marketing-yakuwari-entry",
  displayName: "Create AwaiGrowthMarketingYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthMarketingYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthMarketingYakuwariEntry,
  apiName: "modify-awai-growth-marketing-yakuwari-entry",
  displayName: "Modify AwaiGrowthMarketingYakuwari Entry",
});
export const createAwaiGrowthMurakumoAdoptionItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthMurakumoAdoptionItonamiRecord,
  apiName: "create-awai-growth-murakumo-adoption-itonami-record",
  displayName: "Create AwaiGrowthMurakumoAdoptionItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthMurakumoAdoptionItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthMurakumoAdoptionItonamiRecord,
  apiName: "modify-awai-growth-murakumo-adoption-itonami-record",
  displayName: "Modify AwaiGrowthMurakumoAdoptionItonami Record",
});
export const createAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem,
  apiName: "create-awai-growth-murakumo-adoption-itonami-capabilities-item",
  displayName: "Create AwaiGrowthMurakumoAdoptionItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthMurakumoAdoptionItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-murakumo-adoption-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthMurakumoAdoptionItonami :capabilities Item",
});
export const createAwaiGrowthMurakumoAdoptionYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthMurakumoAdoptionYakuwariEntry,
  apiName: "create-awai-growth-murakumo-adoption-yakuwari-entry",
  displayName: "Create AwaiGrowthMurakumoAdoptionYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthMurakumoAdoptionYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthMurakumoAdoptionYakuwariEntry,
  apiName: "modify-awai-growth-murakumo-adoption-yakuwari-entry",
  displayName: "Modify AwaiGrowthMurakumoAdoptionYakuwari Entry",
});
export const createAwaiGrowthNodeOperationsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthNodeOperationsItonamiRecord,
  apiName: "create-awai-growth-node-operations-itonami-record",
  displayName: "Create AwaiGrowthNodeOperationsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthNodeOperationsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthNodeOperationsItonamiRecord,
  apiName: "modify-awai-growth-node-operations-itonami-record",
  displayName: "Modify AwaiGrowthNodeOperationsItonami Record",
});
export const createAwaiGrowthNodeOperationsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthNodeOperationsItonamiCapabilitiesItem,
  apiName: "create-awai-growth-node-operations-itonami-capabilities-item",
  displayName: "Create AwaiGrowthNodeOperationsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthNodeOperationsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthNodeOperationsItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-node-operations-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthNodeOperationsItonami :capabilities Item",
});
export const createAwaiGrowthNodeOperationsYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthNodeOperationsYakuwariEntry,
  apiName: "create-awai-growth-node-operations-yakuwari-entry",
  displayName: "Create AwaiGrowthNodeOperationsYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthNodeOperationsYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthNodeOperationsYakuwariEntry,
  apiName: "modify-awai-growth-node-operations-yakuwari-entry",
  displayName: "Modify AwaiGrowthNodeOperationsYakuwari Entry",
});
export const createAwaiGrowthSalesItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthSalesItonamiRecord,
  apiName: "create-awai-growth-sales-itonami-record",
  displayName: "Create AwaiGrowthSalesItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthSalesItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthSalesItonamiRecord,
  apiName: "modify-awai-growth-sales-itonami-record",
  displayName: "Modify AwaiGrowthSalesItonami Record",
});
export const createAwaiGrowthSalesItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthSalesItonamiCapabilitiesItem,
  apiName: "create-awai-growth-sales-itonami-capabilities-item",
  displayName: "Create AwaiGrowthSalesItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthSalesItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthSalesItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-sales-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthSalesItonami :capabilities Item",
});
export const createAwaiGrowthSalesYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthSalesYakuwariEntry,
  apiName: "create-awai-growth-sales-yakuwari-entry",
  displayName: "Create AwaiGrowthSalesYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthSalesYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthSalesYakuwariEntry,
  apiName: "modify-awai-growth-sales-yakuwari-entry",
  displayName: "Modify AwaiGrowthSalesYakuwari Entry",
});
export const createAwaiGrowthStewardItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthStewardItonamiRecord,
  apiName: "create-awai-growth-steward-itonami-record",
  displayName: "Create AwaiGrowthStewardItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthStewardItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthStewardItonamiRecord,
  apiName: "modify-awai-growth-steward-itonami-record",
  displayName: "Modify AwaiGrowthStewardItonami Record",
});
export const createAwaiGrowthStewardItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthStewardItonamiCapabilitiesItem,
  apiName: "create-awai-growth-steward-itonami-capabilities-item",
  displayName: "Create AwaiGrowthStewardItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthStewardItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthStewardItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-steward-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthStewardItonami :capabilities Item",
});
export const createAwaiGrowthStewardYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthStewardYakuwariEntry,
  apiName: "create-awai-growth-steward-yakuwari-entry",
  displayName: "Create AwaiGrowthStewardYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthStewardYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthStewardYakuwariEntry,
  apiName: "modify-awai-growth-steward-yakuwari-entry",
  displayName: "Modify AwaiGrowthStewardYakuwari Entry",
});
export const createAwaiGrowthX402AdoptionItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthX402AdoptionItonamiRecord,
  apiName: "create-awai-growth-x402-adoption-itonami-record",
  displayName: "Create AwaiGrowthX402AdoptionItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthX402AdoptionItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthX402AdoptionItonamiRecord,
  apiName: "modify-awai-growth-x402-adoption-itonami-record",
  displayName: "Modify AwaiGrowthX402AdoptionItonami Record",
});
export const createAwaiGrowthX402AdoptionItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthX402AdoptionItonamiCapabilitiesItem,
  apiName: "create-awai-growth-x402-adoption-itonami-capabilities-item",
  displayName: "Create AwaiGrowthX402AdoptionItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthX402AdoptionItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthX402AdoptionItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-x402-adoption-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthX402AdoptionItonami :capabilities Item",
});
export const createAwaiGrowthX402AdoptionYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthX402AdoptionYakuwariRecord,
  apiName: "create-awai-growth-x402-adoption-yakuwari-record",
  displayName: "Create AwaiGrowthX402AdoptionYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthX402AdoptionYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthX402AdoptionYakuwariRecord,
  apiName: "modify-awai-growth-x402-adoption-yakuwari-record",
  displayName: "Modify AwaiGrowthX402AdoptionYakuwari Record",
});
export const createAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-growth-x402-adoption-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiGrowthX402AdoptionYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthX402AdoptionYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-growth-x402-adoption-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiGrowthX402AdoptionYakuwari :yakuwari/capabilities Item",
});
export const createAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem,
  apiName: "create-awai-growth-x402-adoption-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiGrowthX402AdoptionYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiGrowthX402AdoptionYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-growth-x402-adoption-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiGrowthX402AdoptionYakuwari :yakuwari/runners Item",
});
export const createAwaiGrowthYataverseAdoptionItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiGrowthYataverseAdoptionItonamiRecord,
  apiName: "create-awai-growth-yataverse-adoption-itonami-record",
  displayName: "Create AwaiGrowthYataverseAdoptionItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthYataverseAdoptionItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiGrowthYataverseAdoptionItonamiRecord,
  apiName: "modify-awai-growth-yataverse-adoption-itonami-record",
  displayName: "Modify AwaiGrowthYataverseAdoptionItonami Record",
});
export const createAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem,
  apiName: "create-awai-growth-yataverse-adoption-itonami-capabilities-item",
  displayName: "Create AwaiGrowthYataverseAdoptionItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiGrowthYataverseAdoptionItonamiCapabilitiesItem,
  apiName: "modify-awai-growth-yataverse-adoption-itonami-capabilities-item",
  displayName: "Modify AwaiGrowthYataverseAdoptionItonami :capabilities Item",
});
export const createAwaiGrowthYataverseAdoptionYakuwariEntry = defineCreateObjectAction({
  objectType: objAwaiGrowthYataverseAdoptionYakuwariEntry,
  apiName: "create-awai-growth-yataverse-adoption-yakuwari-entry",
  displayName: "Create AwaiGrowthYataverseAdoptionYakuwari Entry",
  primaryKeyOption: "userInput",
});
export const modifyAwaiGrowthYataverseAdoptionYakuwariEntry = defineModifyObjectAction({
  objectType: objAwaiGrowthYataverseAdoptionYakuwariEntry,
  apiName: "modify-awai-growth-yataverse-adoption-yakuwari-entry",
  displayName: "Modify AwaiGrowthYataverseAdoptionYakuwari Entry",
});
export const createExpectedBlockedAgeRequirementBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedAgeRequirementBlockedRecord,
  apiName: "create-expected-blocked-age-requirement-blocked-record",
  displayName: "Create ExpectedBlockedAgeRequirementBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedAgeRequirementBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedAgeRequirementBlockedRecord,
  apiName: "modify-expected-blocked-age-requirement-blocked-record",
  displayName: "Modify ExpectedBlockedAgeRequirementBlocked Record",
});
export const createExpectedBlockedAgeRequirementBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedAgeRequirementBlockedChecksItem,
  apiName: "create-expected-blocked-age-requirement-blocked-checks-item",
  displayName: "Create ExpectedBlockedAgeRequirementBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedAgeRequirementBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedAgeRequirementBlockedChecksItem,
  apiName: "modify-expected-blocked-age-requirement-blocked-checks-item",
  displayName: "Modify ExpectedBlockedAgeRequirementBlocked :checks Item",
});
export const createExpectedBlockedClosedVacancyBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedClosedVacancyBlockedRecord,
  apiName: "create-expected-blocked-closed-vacancy-blocked-record",
  displayName: "Create ExpectedBlockedClosedVacancyBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedClosedVacancyBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedClosedVacancyBlockedRecord,
  apiName: "modify-expected-blocked-closed-vacancy-blocked-record",
  displayName: "Modify ExpectedBlockedClosedVacancyBlocked Record",
});
export const createExpectedBlockedClosedVacancyBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedClosedVacancyBlockedChecksItem,
  apiName: "create-expected-blocked-closed-vacancy-blocked-checks-item",
  displayName: "Create ExpectedBlockedClosedVacancyBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedClosedVacancyBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedClosedVacancyBlockedChecksItem,
  apiName: "modify-expected-blocked-closed-vacancy-blocked-checks-item",
  displayName: "Modify ExpectedBlockedClosedVacancyBlocked :checks Item",
});
export const createExpectedBlockedExternalTargetBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedExternalTargetBlockedRecord,
  apiName: "create-expected-blocked-external-target-blocked-record",
  displayName: "Create ExpectedBlockedExternalTargetBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedExternalTargetBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedExternalTargetBlockedRecord,
  apiName: "modify-expected-blocked-external-target-blocked-record",
  displayName: "Modify ExpectedBlockedExternalTargetBlocked Record",
});
export const createExpectedBlockedExternalTargetBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedExternalTargetBlockedChecksItem,
  apiName: "create-expected-blocked-external-target-blocked-checks-item",
  displayName: "Create ExpectedBlockedExternalTargetBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedExternalTargetBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedExternalTargetBlockedChecksItem,
  apiName: "modify-expected-blocked-external-target-blocked-checks-item",
  displayName: "Modify ExpectedBlockedExternalTargetBlocked :checks Item",
});
export const createExpectedBlockedOtherEmployerBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedOtherEmployerBlockedRecord,
  apiName: "create-expected-blocked-other-employer-blocked-record",
  displayName: "Create ExpectedBlockedOtherEmployerBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedOtherEmployerBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedOtherEmployerBlockedRecord,
  apiName: "modify-expected-blocked-other-employer-blocked-record",
  displayName: "Modify ExpectedBlockedOtherEmployerBlocked Record",
});
export const createExpectedBlockedOtherEmployerBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedOtherEmployerBlockedChecksItem,
  apiName: "create-expected-blocked-other-employer-blocked-checks-item",
  displayName: "Create ExpectedBlockedOtherEmployerBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedOtherEmployerBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedOtherEmployerBlockedChecksItem,
  apiName: "modify-expected-blocked-other-employer-blocked-checks-item",
  displayName: "Modify ExpectedBlockedOtherEmployerBlocked :checks Item",
});
export const createExpectedBlockedPayMismatchBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedPayMismatchBlockedRecord,
  apiName: "create-expected-blocked-pay-mismatch-blocked-record",
  displayName: "Create ExpectedBlockedPayMismatchBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedPayMismatchBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedPayMismatchBlockedRecord,
  apiName: "modify-expected-blocked-pay-mismatch-blocked-record",
  displayName: "Modify ExpectedBlockedPayMismatchBlocked Record",
});
export const createExpectedBlockedPayMismatchBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedPayMismatchBlockedChecksItem,
  apiName: "create-expected-blocked-pay-mismatch-blocked-checks-item",
  displayName: "Create ExpectedBlockedPayMismatchBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedPayMismatchBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedPayMismatchBlockedChecksItem,
  apiName: "modify-expected-blocked-pay-mismatch-blocked-checks-item",
  displayName: "Modify ExpectedBlockedPayMismatchBlocked :checks Item",
});
export const createExpectedBlockedRecruitDidPrimaryBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedRecruitDidPrimaryBlockedRecord,
  apiName: "create-expected-blocked-recruit-did-primary-blocked-record",
  displayName: "Create ExpectedBlockedRecruitDidPrimaryBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedRecruitDidPrimaryBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedRecruitDidPrimaryBlockedRecord,
  apiName: "modify-expected-blocked-recruit-did-primary-blocked-record",
  displayName: "Modify ExpectedBlockedRecruitDidPrimaryBlocked Record",
});
export const createExpectedBlockedRecruitDidPrimaryBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedRecruitDidPrimaryBlockedChecksItem,
  apiName: "create-expected-blocked-recruit-did-primary-blocked-checks-item",
  displayName: "Create ExpectedBlockedRecruitDidPrimaryBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedRecruitDidPrimaryBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedRecruitDidPrimaryBlockedChecksItem,
  apiName: "modify-expected-blocked-recruit-did-primary-blocked-checks-item",
  displayName: "Modify ExpectedBlockedRecruitDidPrimaryBlocked :checks Item",
});
export const createExpectedBlockedSourceConsentBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedSourceConsentBlockedRecord,
  apiName: "create-expected-blocked-source-consent-blocked-record",
  displayName: "Create ExpectedBlockedSourceConsentBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedSourceConsentBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedSourceConsentBlockedRecord,
  apiName: "modify-expected-blocked-source-consent-blocked-record",
  displayName: "Modify ExpectedBlockedSourceConsentBlocked Record",
});
export const createExpectedBlockedSourceConsentBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedSourceConsentBlockedChecksItem,
  apiName: "create-expected-blocked-source-consent-blocked-checks-item",
  displayName: "Create ExpectedBlockedSourceConsentBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedSourceConsentBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedSourceConsentBlockedChecksItem,
  apiName: "modify-expected-blocked-source-consent-blocked-checks-item",
  displayName: "Modify ExpectedBlockedSourceConsentBlocked :checks Item",
});
export const createExpectedBlockedUnvettedOriginBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedRecord,
  apiName: "create-expected-blocked-unvetted-origin-blocked-record",
  displayName: "Create ExpectedBlockedUnvettedOriginBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedUnvettedOriginBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedRecord,
  apiName: "modify-expected-blocked-unvetted-origin-blocked-record",
  displayName: "Modify ExpectedBlockedUnvettedOriginBlocked Record",
});
export const createExpectedBlockedUnvettedOriginBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedChecksItem,
  apiName: "create-expected-blocked-unvetted-origin-blocked-checks-item",
  displayName: "Create ExpectedBlockedUnvettedOriginBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedUnvettedOriginBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedChecksItem,
  apiName: "modify-expected-blocked-unvetted-origin-blocked-checks-item",
  displayName: "Modify ExpectedBlockedUnvettedOriginBlocked :checks Item",
});
export const createExpectedPublishBackendEngineerPlanRecord = defineCreateObjectAction({
  objectType: objExpectedPublishBackendEngineerPlanRecord,
  apiName: "create-expected-publish-backend-engineer-plan-record",
  displayName: "Create ExpectedPublishBackendEngineerPlan Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPublishBackendEngineerPlanRecord = defineModifyObjectAction({
  objectType: objExpectedPublishBackendEngineerPlanRecord,
  apiName: "modify-expected-publish-backend-engineer-plan-record",
  displayName: "Modify ExpectedPublishBackendEngineerPlan Record",
});
export const createExpectedPublishBackendEngineerPlanSourcesItem = defineCreateObjectAction({
  objectType: objExpectedPublishBackendEngineerPlanSourcesItem,
  apiName: "create-expected-publish-backend-engineer-plan-sources-item",
  displayName: "Create ExpectedPublishBackendEngineerPlan :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPublishBackendEngineerPlanSourcesItem = defineModifyObjectAction({
  objectType: objExpectedPublishBackendEngineerPlanSourcesItem,
  apiName: "modify-expected-publish-backend-engineer-plan-sources-item",
  displayName: "Modify ExpectedPublishBackendEngineerPlan :sources Item",
});
export const createExpectedPublishBackendEngineerPlanChecksItem = defineCreateObjectAction({
  objectType: objExpectedPublishBackendEngineerPlanChecksItem,
  apiName: "create-expected-publish-backend-engineer-plan-checks-item",
  displayName: "Create ExpectedPublishBackendEngineerPlan :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPublishBackendEngineerPlanChecksItem = defineModifyObjectAction({
  objectType: objExpectedPublishBackendEngineerPlanChecksItem,
  apiName: "modify-expected-publish-backend-engineer-plan-checks-item",
  displayName: "Modify ExpectedPublishBackendEngineerPlan :checks Item",
});
export const createExpectedPublishWarehouseLeadPlanRecord = defineCreateObjectAction({
  objectType: objExpectedPublishWarehouseLeadPlanRecord,
  apiName: "create-expected-publish-warehouse-lead-plan-record",
  displayName: "Create ExpectedPublishWarehouseLeadPlan Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPublishWarehouseLeadPlanRecord = defineModifyObjectAction({
  objectType: objExpectedPublishWarehouseLeadPlanRecord,
  apiName: "modify-expected-publish-warehouse-lead-plan-record",
  displayName: "Modify ExpectedPublishWarehouseLeadPlan Record",
});
export const createExpectedPublishWarehouseLeadPlanSourcesItem = defineCreateObjectAction({
  objectType: objExpectedPublishWarehouseLeadPlanSourcesItem,
  apiName: "create-expected-publish-warehouse-lead-plan-sources-item",
  displayName: "Create ExpectedPublishWarehouseLeadPlan :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPublishWarehouseLeadPlanSourcesItem = defineModifyObjectAction({
  objectType: objExpectedPublishWarehouseLeadPlanSourcesItem,
  apiName: "modify-expected-publish-warehouse-lead-plan-sources-item",
  displayName: "Modify ExpectedPublishWarehouseLeadPlan :sources Item",
});
export const createExpectedPublishWarehouseLeadPlanChecksItem = defineCreateObjectAction({
  objectType: objExpectedPublishWarehouseLeadPlanChecksItem,
  apiName: "create-expected-publish-warehouse-lead-plan-checks-item",
  displayName: "Create ExpectedPublishWarehouseLeadPlan :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPublishWarehouseLeadPlanChecksItem = defineModifyObjectAction({
  objectType: objExpectedPublishWarehouseLeadPlanChecksItem,
  apiName: "modify-expected-publish-warehouse-lead-plan-checks-item",
  displayName: "Modify ExpectedPublishWarehouseLeadPlan :checks Item",
});
export const createExpectedRefusedCandidateMatchRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedRefusedCandidateMatchRefusalRecord,
  apiName: "create-expected-refused-candidate-match-refusal-record",
  displayName: "Create ExpectedRefusedCandidateMatchRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedRefusedCandidateMatchRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedRefusedCandidateMatchRefusalRecord,
  apiName: "modify-expected-refused-candidate-match-refusal-record",
  displayName: "Modify ExpectedRefusedCandidateMatchRefusal Record",
});
export const createExpectedSearchClojureTokyoSearchRecord = defineCreateObjectAction({
  objectType: objExpectedSearchClojureTokyoSearchRecord,
  apiName: "create-expected-search-clojure-tokyo-search-record",
  displayName: "Create ExpectedSearchClojureTokyoSearch Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSearchClojureTokyoSearchRecord = defineModifyObjectAction({
  objectType: objExpectedSearchClojureTokyoSearchRecord,
  apiName: "modify-expected-search-clojure-tokyo-search-record",
  displayName: "Modify ExpectedSearchClojureTokyoSearch Record",
});
export const createExpectedSearchClojureTokyoSearchHitsItem = defineCreateObjectAction({
  objectType: objExpectedSearchClojureTokyoSearchHitsItem,
  apiName: "create-expected-search-clojure-tokyo-search-hits-item",
  displayName: "Create ExpectedSearchClojureTokyoSearch :hits Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSearchClojureTokyoSearchHitsItem = defineModifyObjectAction({
  objectType: objExpectedSearchClojureTokyoSearchHitsItem,
  apiName: "modify-expected-search-clojure-tokyo-search-hits-item",
  displayName: "Modify ExpectedSearchClojureTokyoSearch :hits Item",
});
export const createExpectedSearchNoHitSearchRecord = defineCreateObjectAction({
  objectType: objExpectedSearchNoHitSearchRecord,
  apiName: "create-expected-search-no-hit-search-record",
  displayName: "Create ExpectedSearchNoHitSearch Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSearchNoHitSearchRecord = defineModifyObjectAction({
  objectType: objExpectedSearchNoHitSearchRecord,
  apiName: "modify-expected-search-no-hit-search-record",
  displayName: "Modify ExpectedSearchNoHitSearch Record",
});
export const createRequestsBlockedAgeRequirementRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedAgeRequirementRecord,
  apiName: "create-requests-blocked-age-requirement-record",
  displayName: "Create RequestsBlockedAgeRequirement Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedAgeRequirementRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedAgeRequirementRecord,
  apiName: "modify-requests-blocked-age-requirement-record",
  displayName: "Modify RequestsBlockedAgeRequirement Record",
});
export const createRequestsBlockedClosedVacancyRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedClosedVacancyRecord,
  apiName: "create-requests-blocked-closed-vacancy-record",
  displayName: "Create RequestsBlockedClosedVacancy Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedClosedVacancyRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedClosedVacancyRecord,
  apiName: "modify-requests-blocked-closed-vacancy-record",
  displayName: "Modify RequestsBlockedClosedVacancy Record",
});
export const createRequestsBlockedExternalTargetRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedExternalTargetRecord,
  apiName: "create-requests-blocked-external-target-record",
  displayName: "Create RequestsBlockedExternalTarget Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedExternalTargetRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedExternalTargetRecord,
  apiName: "modify-requests-blocked-external-target-record",
  displayName: "Modify RequestsBlockedExternalTarget Record",
});
export const createRequestsBlockedOtherEmployerRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedOtherEmployerRecord,
  apiName: "create-requests-blocked-other-employer-record",
  displayName: "Create RequestsBlockedOtherEmployer Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedOtherEmployerRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedOtherEmployerRecord,
  apiName: "modify-requests-blocked-other-employer-record",
  displayName: "Modify RequestsBlockedOtherEmployer Record",
});
export const createRequestsBlockedPayMismatchRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedPayMismatchRecord,
  apiName: "create-requests-blocked-pay-mismatch-record",
  displayName: "Create RequestsBlockedPayMismatch Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedPayMismatchRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedPayMismatchRecord,
  apiName: "modify-requests-blocked-pay-mismatch-record",
  displayName: "Modify RequestsBlockedPayMismatch Record",
});
export const createRequestsBlockedRecruitDidPrimaryRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedRecruitDidPrimaryRecord,
  apiName: "create-requests-blocked-recruit-did-primary-record",
  displayName: "Create RequestsBlockedRecruitDidPrimary Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedRecruitDidPrimaryRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedRecruitDidPrimaryRecord,
  apiName: "modify-requests-blocked-recruit-did-primary-record",
  displayName: "Modify RequestsBlockedRecruitDidPrimary Record",
});
export const createRequestsBlockedSourceConsentRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedSourceConsentRecord,
  apiName: "create-requests-blocked-source-consent-record",
  displayName: "Create RequestsBlockedSourceConsent Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedSourceConsentRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedSourceConsentRecord,
  apiName: "modify-requests-blocked-source-consent-record",
  displayName: "Modify RequestsBlockedSourceConsent Record",
});
export const createRequestsBlockedUnvettedOriginRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedUnvettedOriginRecord,
  apiName: "create-requests-blocked-unvetted-origin-record",
  displayName: "Create RequestsBlockedUnvettedOrigin Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedUnvettedOriginRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedUnvettedOriginRecord,
  apiName: "modify-requests-blocked-unvetted-origin-record",
  displayName: "Modify RequestsBlockedUnvettedOrigin Record",
});
export const createRequestsPublishBackendEngineerRecord = defineCreateObjectAction({
  objectType: objRequestsPublishBackendEngineerRecord,
  apiName: "create-requests-publish-backend-engineer-record",
  displayName: "Create RequestsPublishBackendEngineer Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsPublishBackendEngineerRecord = defineModifyObjectAction({
  objectType: objRequestsPublishBackendEngineerRecord,
  apiName: "modify-requests-publish-backend-engineer-record",
  displayName: "Modify RequestsPublishBackendEngineer Record",
});
export const createRequestsPublishWarehouseLeadRecord = defineCreateObjectAction({
  objectType: objRequestsPublishWarehouseLeadRecord,
  apiName: "create-requests-publish-warehouse-lead-record",
  displayName: "Create RequestsPublishWarehouseLead Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsPublishWarehouseLeadRecord = defineModifyObjectAction({
  objectType: objRequestsPublishWarehouseLeadRecord,
  apiName: "modify-requests-publish-warehouse-lead-record",
  displayName: "Modify RequestsPublishWarehouseLead Record",
});
export const createRequestsRefusedCandidateMatchRecord = defineCreateObjectAction({
  objectType: objRequestsRefusedCandidateMatchRecord,
  apiName: "create-requests-refused-candidate-match-record",
  displayName: "Create RequestsRefusedCandidateMatch Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsRefusedCandidateMatchRecord = defineModifyObjectAction({
  objectType: objRequestsRefusedCandidateMatchRecord,
  apiName: "modify-requests-refused-candidate-match-record",
  displayName: "Modify RequestsRefusedCandidateMatch Record",
});
export const createRequestsSearchClojureTokyoRecord = defineCreateObjectAction({
  objectType: objRequestsSearchClojureTokyoRecord,
  apiName: "create-requests-search-clojure-tokyo-record",
  displayName: "Create RequestsSearchClojureTokyo Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsSearchClojureTokyoRecord = defineModifyObjectAction({
  objectType: objRequestsSearchClojureTokyoRecord,
  apiName: "modify-requests-search-clojure-tokyo-record",
  displayName: "Modify RequestsSearchClojureTokyo Record",
});
export const createRequestsSearchNoHitRecord = defineCreateObjectAction({
  objectType: objRequestsSearchNoHitRecord,
  apiName: "create-requests-search-no-hit-record",
  displayName: "Create RequestsSearchNoHit Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsSearchNoHitRecord = defineModifyObjectAction({
  objectType: objRequestsSearchNoHitRecord,
  apiName: "modify-requests-search-no-hit-record",
  displayName: "Modify RequestsSearchNoHit Record",
});
export const createAwaiHiringOpsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiHiringOpsItonamiRecord,
  apiName: "create-awai-hiring-ops-itonami-record",
  displayName: "Create AwaiHiringOpsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiHiringOpsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiHiringOpsItonamiRecord,
  apiName: "modify-awai-hiring-ops-itonami-record",
  displayName: "Modify AwaiHiringOpsItonami Record",
});
export const createAwaiHiringOpsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiHiringOpsItonamiCapabilitiesItem,
  apiName: "create-awai-hiring-ops-itonami-capabilities-item",
  displayName: "Create AwaiHiringOpsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiHiringOpsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiHiringOpsItonamiCapabilitiesItem,
  apiName: "modify-awai-hiring-ops-itonami-capabilities-item",
  displayName: "Modify AwaiHiringOpsItonami :capabilities Item",
});
export const createAwaiHiringOpsYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiHiringOpsYakuwariRecord,
  apiName: "create-awai-hiring-ops-yakuwari-record",
  displayName: "Create AwaiHiringOpsYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiHiringOpsYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiHiringOpsYakuwariRecord,
  apiName: "modify-awai-hiring-ops-yakuwari-record",
  displayName: "Modify AwaiHiringOpsYakuwari Record",
});
export const createAwaiHiringOpsYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiHiringOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-hiring-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiHiringOpsYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiHiringOpsYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiHiringOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-hiring-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiHiringOpsYakuwari :yakuwari/capabilities Item",
});
export const createAwaiHiringOpsYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiHiringOpsYakuwariYakuwariRunnersItem,
  apiName: "create-awai-hiring-ops-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiHiringOpsYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiHiringOpsYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiHiringOpsYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-hiring-ops-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiHiringOpsYakuwari :yakuwari/runners Item",
});
export const createExpectedApplyBackendEngineerDraftRecord = defineCreateObjectAction({
  objectType: objExpectedApplyBackendEngineerDraftRecord,
  apiName: "create-expected-apply-backend-engineer-draft-record",
  displayName: "Create ExpectedApplyBackendEngineerDraft Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedApplyBackendEngineerDraftRecord = defineModifyObjectAction({
  objectType: objExpectedApplyBackendEngineerDraftRecord,
  apiName: "modify-expected-apply-backend-engineer-draft-record",
  displayName: "Modify ExpectedApplyBackendEngineerDraft Record",
});
export const createExpectedApplyBackendEngineerDraftSourcesItem = defineCreateObjectAction({
  objectType: objExpectedApplyBackendEngineerDraftSourcesItem,
  apiName: "create-expected-apply-backend-engineer-draft-sources-item",
  displayName: "Create ExpectedApplyBackendEngineerDraft :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedApplyBackendEngineerDraftSourcesItem = defineModifyObjectAction({
  objectType: objExpectedApplyBackendEngineerDraftSourcesItem,
  apiName: "modify-expected-apply-backend-engineer-draft-sources-item",
  displayName: "Modify ExpectedApplyBackendEngineerDraft :sources Item",
});
export const createExpectedApplyBackendEngineerDraftChecksItem = defineCreateObjectAction({
  objectType: objExpectedApplyBackendEngineerDraftChecksItem,
  apiName: "create-expected-apply-backend-engineer-draft-checks-item",
  displayName: "Create ExpectedApplyBackendEngineerDraft :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedApplyBackendEngineerDraftChecksItem = defineModifyObjectAction({
  objectType: objExpectedApplyBackendEngineerDraftChecksItem,
  apiName: "modify-expected-apply-backend-engineer-draft-checks-item",
  displayName: "Modify ExpectedApplyBackendEngineerDraft :checks Item",
});
export const createExpectedBlockedAgeCriterionBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedAgeCriterionBlockedRecord,
  apiName: "create-expected-blocked-age-criterion-blocked-record",
  displayName: "Create ExpectedBlockedAgeCriterionBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedAgeCriterionBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedAgeCriterionBlockedRecord,
  apiName: "modify-expected-blocked-age-criterion-blocked-record",
  displayName: "Modify ExpectedBlockedAgeCriterionBlocked Record",
});
export const createExpectedBlockedAgeCriterionBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedAgeCriterionBlockedChecksItem,
  apiName: "create-expected-blocked-age-criterion-blocked-checks-item",
  displayName: "Create ExpectedBlockedAgeCriterionBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedAgeCriterionBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedAgeCriterionBlockedChecksItem,
  apiName: "modify-expected-blocked-age-criterion-blocked-checks-item",
  displayName: "Modify ExpectedBlockedAgeCriterionBlocked :checks Item",
});
export const createExpectedBlockedAutoApplyBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedAutoApplyBlockedRecord,
  apiName: "create-expected-blocked-auto-apply-blocked-record",
  displayName: "Create ExpectedBlockedAutoApplyBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedAutoApplyBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedAutoApplyBlockedRecord,
  apiName: "modify-expected-blocked-auto-apply-blocked-record",
  displayName: "Modify ExpectedBlockedAutoApplyBlocked Record",
});
export const createExpectedBlockedAutoApplyBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedAutoApplyBlockedChecksItem,
  apiName: "create-expected-blocked-auto-apply-blocked-checks-item",
  displayName: "Create ExpectedBlockedAutoApplyBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedAutoApplyBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedAutoApplyBlockedChecksItem,
  apiName: "modify-expected-blocked-auto-apply-blocked-checks-item",
  displayName: "Modify ExpectedBlockedAutoApplyBlocked :checks Item",
});
export const createExpectedBlockedOtherSeekerBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedOtherSeekerBlockedRecord,
  apiName: "create-expected-blocked-other-seeker-blocked-record",
  displayName: "Create ExpectedBlockedOtherSeekerBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedOtherSeekerBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedOtherSeekerBlockedRecord,
  apiName: "modify-expected-blocked-other-seeker-blocked-record",
  displayName: "Modify ExpectedBlockedOtherSeekerBlocked Record",
});
export const createExpectedBlockedOtherSeekerBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedOtherSeekerBlockedChecksItem,
  apiName: "create-expected-blocked-other-seeker-blocked-checks-item",
  displayName: "Create ExpectedBlockedOtherSeekerBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedOtherSeekerBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedOtherSeekerBlockedChecksItem,
  apiName: "modify-expected-blocked-other-seeker-blocked-checks-item",
  displayName: "Modify ExpectedBlockedOtherSeekerBlocked :checks Item",
});
export const createExpectedBlockedScrapedPostingBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedScrapedPostingBlockedRecord,
  apiName: "create-expected-blocked-scraped-posting-blocked-record",
  displayName: "Create ExpectedBlockedScrapedPostingBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedScrapedPostingBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedScrapedPostingBlockedRecord,
  apiName: "modify-expected-blocked-scraped-posting-blocked-record",
  displayName: "Modify ExpectedBlockedScrapedPostingBlocked Record",
});
export const createExpectedBlockedScrapedPostingBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedScrapedPostingBlockedChecksItem,
  apiName: "create-expected-blocked-scraped-posting-blocked-checks-item",
  displayName: "Create ExpectedBlockedScrapedPostingBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedScrapedPostingBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedScrapedPostingBlockedChecksItem,
  apiName: "modify-expected-blocked-scraped-posting-blocked-checks-item",
  displayName: "Modify ExpectedBlockedScrapedPostingBlocked :checks Item",
});
export const createExpectedBlockedUncitedClaimBlockedRecord = defineCreateObjectAction({
  objectType: objExpectedBlockedUncitedClaimBlockedRecord,
  apiName: "create-expected-blocked-uncited-claim-blocked-record",
  displayName: "Create ExpectedBlockedUncitedClaimBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedUncitedClaimBlockedRecord = defineModifyObjectAction({
  objectType: objExpectedBlockedUncitedClaimBlockedRecord,
  apiName: "modify-expected-blocked-uncited-claim-blocked-record",
  displayName: "Modify ExpectedBlockedUncitedClaimBlocked Record",
});
export const createExpectedBlockedUncitedClaimBlockedChecksItem = defineCreateObjectAction({
  objectType: objExpectedBlockedUncitedClaimBlockedChecksItem,
  apiName: "create-expected-blocked-uncited-claim-blocked-checks-item",
  displayName: "Create ExpectedBlockedUncitedClaimBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedUncitedClaimBlockedChecksItem = defineModifyObjectAction({
  objectType: objExpectedBlockedUncitedClaimBlockedChecksItem,
  apiName: "modify-expected-blocked-uncited-claim-blocked-checks-item",
  displayName: "Modify ExpectedBlockedUncitedClaimBlocked :checks Item",
});
export const createExpectedBlockedUnvettedOriginBlockedRecord2 = defineCreateObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedRecord2,
  apiName: "create-expected-blocked-unvetted-origin-blocked-record2",
  displayName: "Create ExpectedBlockedUnvettedOriginBlocked Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedUnvettedOriginBlockedRecord2 = defineModifyObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedRecord2,
  apiName: "modify-expected-blocked-unvetted-origin-blocked-record2",
  displayName: "Modify ExpectedBlockedUnvettedOriginBlocked Record",
});
export const createExpectedBlockedUnvettedOriginBlockedChecksItem2 = defineCreateObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedChecksItem2,
  apiName: "create-expected-blocked-unvetted-origin-blocked-checks-item2",
  displayName: "Create ExpectedBlockedUnvettedOriginBlocked :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBlockedUnvettedOriginBlockedChecksItem2 = defineModifyObjectAction({
  objectType: objExpectedBlockedUnvettedOriginBlockedChecksItem2,
  apiName: "modify-expected-blocked-unvetted-origin-blocked-checks-item2",
  displayName: "Modify ExpectedBlockedUnvettedOriginBlocked :checks Item",
});
export const createExpectedRefusedPlacementKindRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedRefusedPlacementKindRefusalRecord,
  apiName: "create-expected-refused-placement-kind-refusal-record",
  displayName: "Create ExpectedRefusedPlacementKindRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedRefusedPlacementKindRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedRefusedPlacementKindRefusalRecord,
  apiName: "modify-expected-refused-placement-kind-refusal-record",
  displayName: "Modify ExpectedRefusedPlacementKindRefusal Record",
});
export const createRequestsApplyBackendEngineerRecord = defineCreateObjectAction({
  objectType: objRequestsApplyBackendEngineerRecord,
  apiName: "create-requests-apply-backend-engineer-record",
  displayName: "Create RequestsApplyBackendEngineer Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsApplyBackendEngineerRecord = defineModifyObjectAction({
  objectType: objRequestsApplyBackendEngineerRecord,
  apiName: "modify-requests-apply-backend-engineer-record",
  displayName: "Modify RequestsApplyBackendEngineer Record",
});
export const createRequestsBlockedAgeCriterionRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedAgeCriterionRecord,
  apiName: "create-requests-blocked-age-criterion-record",
  displayName: "Create RequestsBlockedAgeCriterion Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedAgeCriterionRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedAgeCriterionRecord,
  apiName: "modify-requests-blocked-age-criterion-record",
  displayName: "Modify RequestsBlockedAgeCriterion Record",
});
export const createRequestsBlockedAutoApplyRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedAutoApplyRecord,
  apiName: "create-requests-blocked-auto-apply-record",
  displayName: "Create RequestsBlockedAutoApply Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedAutoApplyRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedAutoApplyRecord,
  apiName: "modify-requests-blocked-auto-apply-record",
  displayName: "Modify RequestsBlockedAutoApply Record",
});
export const createRequestsBlockedOtherSeekerRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedOtherSeekerRecord,
  apiName: "create-requests-blocked-other-seeker-record",
  displayName: "Create RequestsBlockedOtherSeeker Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedOtherSeekerRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedOtherSeekerRecord,
  apiName: "modify-requests-blocked-other-seeker-record",
  displayName: "Modify RequestsBlockedOtherSeeker Record",
});
export const createRequestsBlockedScrapedPostingRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedScrapedPostingRecord,
  apiName: "create-requests-blocked-scraped-posting-record",
  displayName: "Create RequestsBlockedScrapedPosting Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedScrapedPostingRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedScrapedPostingRecord,
  apiName: "modify-requests-blocked-scraped-posting-record",
  displayName: "Modify RequestsBlockedScrapedPosting Record",
});
export const createRequestsBlockedUncitedClaimRecord = defineCreateObjectAction({
  objectType: objRequestsBlockedUncitedClaimRecord,
  apiName: "create-requests-blocked-uncited-claim-record",
  displayName: "Create RequestsBlockedUncitedClaim Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedUncitedClaimRecord = defineModifyObjectAction({
  objectType: objRequestsBlockedUncitedClaimRecord,
  apiName: "modify-requests-blocked-uncited-claim-record",
  displayName: "Modify RequestsBlockedUncitedClaim Record",
});
export const createRequestsBlockedUnvettedOriginRecord2 = defineCreateObjectAction({
  objectType: objRequestsBlockedUnvettedOriginRecord2,
  apiName: "create-requests-blocked-unvetted-origin-record2",
  displayName: "Create RequestsBlockedUnvettedOrigin Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsBlockedUnvettedOriginRecord2 = defineModifyObjectAction({
  objectType: objRequestsBlockedUnvettedOriginRecord2,
  apiName: "modify-requests-blocked-unvetted-origin-record2",
  displayName: "Modify RequestsBlockedUnvettedOrigin Record",
});
export const createRequestsRefusedPlacementKindRecord = defineCreateObjectAction({
  objectType: objRequestsRefusedPlacementKindRecord,
  apiName: "create-requests-refused-placement-kind-record",
  displayName: "Create RequestsRefusedPlacementKind Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsRefusedPlacementKindRecord = defineModifyObjectAction({
  objectType: objRequestsRefusedPlacementKindRecord,
  apiName: "modify-requests-refused-placement-kind-record",
  displayName: "Modify RequestsRefusedPlacementKind Record",
});
export const createAwaiJobSeekerOpsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiJobSeekerOpsItonamiRecord,
  apiName: "create-awai-job-seeker-ops-itonami-record",
  displayName: "Create AwaiJobSeekerOpsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiJobSeekerOpsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiJobSeekerOpsItonamiRecord,
  apiName: "modify-awai-job-seeker-ops-itonami-record",
  displayName: "Modify AwaiJobSeekerOpsItonami Record",
});
export const createAwaiJobSeekerOpsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiJobSeekerOpsItonamiCapabilitiesItem,
  apiName: "create-awai-job-seeker-ops-itonami-capabilities-item",
  displayName: "Create AwaiJobSeekerOpsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiJobSeekerOpsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiJobSeekerOpsItonamiCapabilitiesItem,
  apiName: "modify-awai-job-seeker-ops-itonami-capabilities-item",
  displayName: "Modify AwaiJobSeekerOpsItonami :capabilities Item",
});
export const createAwaiJobSeekerOpsYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiJobSeekerOpsYakuwariRecord,
  apiName: "create-awai-job-seeker-ops-yakuwari-record",
  displayName: "Create AwaiJobSeekerOpsYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiJobSeekerOpsYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiJobSeekerOpsYakuwariRecord,
  apiName: "modify-awai-job-seeker-ops-yakuwari-record",
  displayName: "Modify AwaiJobSeekerOpsYakuwari Record",
});
export const createAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-job-seeker-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiJobSeekerOpsYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiJobSeekerOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-job-seeker-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiJobSeekerOpsYakuwari :yakuwari/capabilities Item",
});
export const createAwaiJobSeekerOpsYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiJobSeekerOpsYakuwariYakuwariRunnersItem,
  apiName: "create-awai-job-seeker-ops-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiJobSeekerOpsYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiJobSeekerOpsYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiJobSeekerOpsYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-job-seeker-ops-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiJobSeekerOpsYakuwari :yakuwari/runners Item",
});
export const createAwaiOpApproverItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiOpApproverItonamiRecord,
  apiName: "create-awai-op-approver-itonami-record",
  displayName: "Create AwaiOpApproverItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiOpApproverItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiOpApproverItonamiRecord,
  apiName: "modify-awai-op-approver-itonami-record",
  displayName: "Modify AwaiOpApproverItonami Record",
});
export const createAwaiOpApproverItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiOpApproverItonamiCapabilitiesItem,
  apiName: "create-awai-op-approver-itonami-capabilities-item",
  displayName: "Create AwaiOpApproverItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiOpApproverItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiOpApproverItonamiCapabilitiesItem,
  apiName: "modify-awai-op-approver-itonami-capabilities-item",
  displayName: "Modify AwaiOpApproverItonami :capabilities Item",
});
export const createAwaiOpApproverYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiOpApproverYakuwariRecord,
  apiName: "create-awai-op-approver-yakuwari-record",
  displayName: "Create AwaiOpApproverYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiOpApproverYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiOpApproverYakuwariRecord,
  apiName: "modify-awai-op-approver-yakuwari-record",
  displayName: "Modify AwaiOpApproverYakuwari Record",
});
export const createAwaiOpApproverYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiOpApproverYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-op-approver-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiOpApproverYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiOpApproverYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiOpApproverYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-op-approver-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiOpApproverYakuwari :yakuwari/capabilities Item",
});
export const createAwaiOpApproverYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiOpApproverYakuwariYakuwariRunnersItem,
  apiName: "create-awai-op-approver-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiOpApproverYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiOpApproverYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiOpApproverYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-op-approver-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiOpApproverYakuwari :yakuwari/runners Item",
});
export const createDataCofogMapRecord = defineCreateObjectAction({
  objectType: objDataCofogMapRecord,
  apiName: "create-data-cofog-map-record",
  displayName: "Create DataCofogMap Record",
  primaryKeyOption: "userInput",
});
export const modifyDataCofogMapRecord = defineModifyObjectAction({
  objectType: objDataCofogMapRecord,
  apiName: "modify-data-cofog-map-record",
  displayName: "Modify DataCofogMap Record",
});
export const createDataMinistriesRecord = defineCreateObjectAction({
  objectType: objDataMinistriesRecord,
  apiName: "create-data-ministries-record",
  displayName: "Create DataMinistries Record",
  primaryKeyOption: "userInput",
});
export const modifyDataMinistriesRecord = defineModifyObjectAction({
  objectType: objDataMinistriesRecord,
  apiName: "modify-data-ministries-record",
  displayName: "Modify DataMinistries Record",
});
export const createExpectedJpFy2023YearRefusedRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedJpFy2023YearRefusedRefusalRecord,
  apiName: "create-expected-jp-fy2023-year-refused-refusal-record",
  displayName: "Create ExpectedJpFy2023YearRefusedRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedJpFy2023YearRefusedRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedJpFy2023YearRefusedRefusalRecord,
  apiName: "modify-expected-jp-fy2023-year-refused-refusal-record",
  displayName: "Modify ExpectedJpFy2023YearRefusedRefusal Record",
});
export const createExpectedJpFy2024DigestRefusedRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedJpFy2024DigestRefusedRefusalRecord,
  apiName: "create-expected-jp-fy2024-digest-refused-refusal-record",
  displayName: "Create ExpectedJpFy2024DigestRefusedRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedJpFy2024DigestRefusedRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedJpFy2024DigestRefusedRefusalRecord,
  apiName: "modify-expected-jp-fy2024-digest-refused-refusal-record",
  displayName: "Modify ExpectedJpFy2024DigestRefusedRefusal Record",
});
export const createExpectedJpFy2024GeneralResultRecord = defineCreateObjectAction({
  objectType: objExpectedJpFy2024GeneralResultRecord,
  apiName: "create-expected-jp-fy2024-general-result-record",
  displayName: "Create ExpectedJpFy2024GeneralResult Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedJpFy2024GeneralResultRecord = defineModifyObjectAction({
  objectType: objExpectedJpFy2024GeneralResultRecord,
  apiName: "modify-expected-jp-fy2024-general-result-record",
  displayName: "Modify ExpectedJpFy2024GeneralResult Record",
});
export const createExpectedJpFy2024GeneralResultSourcesItem = defineCreateObjectAction({
  objectType: objExpectedJpFy2024GeneralResultSourcesItem,
  apiName: "create-expected-jp-fy2024-general-result-sources-item",
  displayName: "Create ExpectedJpFy2024GeneralResult :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedJpFy2024GeneralResultSourcesItem = defineModifyObjectAction({
  objectType: objExpectedJpFy2024GeneralResultSourcesItem,
  apiName: "modify-expected-jp-fy2024-general-result-sources-item",
  displayName: "Modify ExpectedJpFy2024GeneralResult :sources Item",
});
export const createExpectedJpFy2024GeneralResultChecksItem = defineCreateObjectAction({
  objectType: objExpectedJpFy2024GeneralResultChecksItem,
  apiName: "create-expected-jp-fy2024-general-result-checks-item",
  displayName: "Create ExpectedJpFy2024GeneralResult :checks Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedJpFy2024GeneralResultChecksItem = defineModifyObjectAction({
  objectType: objExpectedJpFy2024GeneralResultChecksItem,
  apiName: "modify-expected-jp-fy2024-general-result-checks-item",
  displayName: "Modify ExpectedJpFy2024GeneralResult :checks Item",
});
export const createExpectedJpFy2024GeneralResultRowsItem = defineCreateObjectAction({
  objectType: objExpectedJpFy2024GeneralResultRowsItem,
  apiName: "create-expected-jp-fy2024-general-result-rows-item",
  displayName: "Create ExpectedJpFy2024GeneralResult :rows Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedJpFy2024GeneralResultRowsItem = defineModifyObjectAction({
  objectType: objExpectedJpFy2024GeneralResultRowsItem,
  apiName: "modify-expected-jp-fy2024-general-result-rows-item",
  displayName: "Modify ExpectedJpFy2024GeneralResult :rows Item",
});
export const createExpectedRankMinistriesRefusedRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedRankMinistriesRefusedRefusalRecord,
  apiName: "create-expected-rank-ministries-refused-refusal-record",
  displayName: "Create ExpectedRankMinistriesRefusedRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedRankMinistriesRefusedRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedRankMinistriesRefusedRefusalRecord,
  apiName: "modify-expected-rank-ministries-refused-refusal-record",
  displayName: "Modify ExpectedRankMinistriesRefusedRefusal Record",
});
export const createRequestsJpFy2023YearRefusedRecord = defineCreateObjectAction({
  objectType: objRequestsJpFy2023YearRefusedRecord,
  apiName: "create-requests-jp-fy2023-year-refused-record",
  displayName: "Create RequestsJpFy2023YearRefused Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsJpFy2023YearRefusedRecord = defineModifyObjectAction({
  objectType: objRequestsJpFy2023YearRefusedRecord,
  apiName: "modify-requests-jp-fy2023-year-refused-record",
  displayName: "Modify RequestsJpFy2023YearRefused Record",
});
export const createRequestsJpFy2023YearRefusedSourcesItem = defineCreateObjectAction({
  objectType: objRequestsJpFy2023YearRefusedSourcesItem,
  apiName: "create-requests-jp-fy2023-year-refused-sources-item",
  displayName: "Create RequestsJpFy2023YearRefused :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyRequestsJpFy2023YearRefusedSourcesItem = defineModifyObjectAction({
  objectType: objRequestsJpFy2023YearRefusedSourcesItem,
  apiName: "modify-requests-jp-fy2023-year-refused-sources-item",
  displayName: "Modify RequestsJpFy2023YearRefused :sources Item",
});
export const createRequestsJpFy2024DigestRefusedRecord = defineCreateObjectAction({
  objectType: objRequestsJpFy2024DigestRefusedRecord,
  apiName: "create-requests-jp-fy2024-digest-refused-record",
  displayName: "Create RequestsJpFy2024DigestRefused Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsJpFy2024DigestRefusedRecord = defineModifyObjectAction({
  objectType: objRequestsJpFy2024DigestRefusedRecord,
  apiName: "modify-requests-jp-fy2024-digest-refused-record",
  displayName: "Modify RequestsJpFy2024DigestRefused Record",
});
export const createRequestsJpFy2024DigestRefusedSourcesItem = defineCreateObjectAction({
  objectType: objRequestsJpFy2024DigestRefusedSourcesItem,
  apiName: "create-requests-jp-fy2024-digest-refused-sources-item",
  displayName: "Create RequestsJpFy2024DigestRefused :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyRequestsJpFy2024DigestRefusedSourcesItem = defineModifyObjectAction({
  objectType: objRequestsJpFy2024DigestRefusedSourcesItem,
  apiName: "modify-requests-jp-fy2024-digest-refused-sources-item",
  displayName: "Modify RequestsJpFy2024DigestRefused :sources Item",
});
export const createRequestsJpFy2024GeneralRecord = defineCreateObjectAction({
  objectType: objRequestsJpFy2024GeneralRecord,
  apiName: "create-requests-jp-fy2024-general-record",
  displayName: "Create RequestsJpFy2024General Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsJpFy2024GeneralRecord = defineModifyObjectAction({
  objectType: objRequestsJpFy2024GeneralRecord,
  apiName: "modify-requests-jp-fy2024-general-record",
  displayName: "Modify RequestsJpFy2024General Record",
});
export const createRequestsJpFy2024GeneralSourcesItem = defineCreateObjectAction({
  objectType: objRequestsJpFy2024GeneralSourcesItem,
  apiName: "create-requests-jp-fy2024-general-sources-item",
  displayName: "Create RequestsJpFy2024General :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyRequestsJpFy2024GeneralSourcesItem = defineModifyObjectAction({
  objectType: objRequestsJpFy2024GeneralSourcesItem,
  apiName: "modify-requests-jp-fy2024-general-sources-item",
  displayName: "Modify RequestsJpFy2024General :sources Item",
});
export const createRequestsRankMinistriesRefusedRecord = defineCreateObjectAction({
  objectType: objRequestsRankMinistriesRefusedRecord,
  apiName: "create-requests-rank-ministries-refused-record",
  displayName: "Create RequestsRankMinistriesRefused Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsRankMinistriesRefusedRecord = defineModifyObjectAction({
  objectType: objRequestsRankMinistriesRefusedRecord,
  apiName: "modify-requests-rank-ministries-refused-record",
  displayName: "Modify RequestsRankMinistriesRefused Record",
});
export const createAwaiPublicFundsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiPublicFundsItonamiRecord,
  apiName: "create-awai-public-funds-itonami-record",
  displayName: "Create AwaiPublicFundsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiPublicFundsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiPublicFundsItonamiRecord,
  apiName: "modify-awai-public-funds-itonami-record",
  displayName: "Modify AwaiPublicFundsItonami Record",
});
export const createAwaiPublicFundsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiPublicFundsItonamiCapabilitiesItem,
  apiName: "create-awai-public-funds-itonami-capabilities-item",
  displayName: "Create AwaiPublicFundsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiPublicFundsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiPublicFundsItonamiCapabilitiesItem,
  apiName: "modify-awai-public-funds-itonami-capabilities-item",
  displayName: "Modify AwaiPublicFundsItonami :capabilities Item",
});
export const createAwaiPublicFundsYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiPublicFundsYakuwariRecord,
  apiName: "create-awai-public-funds-yakuwari-record",
  displayName: "Create AwaiPublicFundsYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiPublicFundsYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiPublicFundsYakuwariRecord,
  apiName: "modify-awai-public-funds-yakuwari-record",
  displayName: "Modify AwaiPublicFundsYakuwari Record",
});
export const createAwaiPublicFundsYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiPublicFundsYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-public-funds-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiPublicFundsYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiPublicFundsYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiPublicFundsYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-public-funds-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiPublicFundsYakuwari :yakuwari/capabilities Item",
});
export const createAwaiPublicFundsYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiPublicFundsYakuwariYakuwariRunnersItem,
  apiName: "create-awai-public-funds-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiPublicFundsYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiPublicFundsYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiPublicFundsYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-public-funds-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiPublicFundsYakuwari :yakuwari/runners Item",
});
export const createExpectedPlaceOrderRefusedRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedPlaceOrderRefusedRefusalRecord,
  apiName: "create-expected-place-order-refused-refusal-record",
  displayName: "Create ExpectedPlaceOrderRefusedRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedPlaceOrderRefusedRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedPlaceOrderRefusedRefusalRecord,
  apiName: "modify-expected-place-order-refused-refusal-record",
  displayName: "Modify ExpectedPlaceOrderRefusedRefusal Record",
});
export const createExpectedReconcileHoldingsResultRecord = defineCreateObjectAction({
  objectType: objExpectedReconcileHoldingsResultRecord,
  apiName: "create-expected-reconcile-holdings-result-record",
  displayName: "Create ExpectedReconcileHoldingsResult Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileHoldingsResultRecord = defineModifyObjectAction({
  objectType: objExpectedReconcileHoldingsResultRecord,
  apiName: "modify-expected-reconcile-holdings-result-record",
  displayName: "Modify ExpectedReconcileHoldingsResult Record",
});
export const createExpectedReconcileHoldingsResultSourcesItem = defineCreateObjectAction({
  objectType: objExpectedReconcileHoldingsResultSourcesItem,
  apiName: "create-expected-reconcile-holdings-result-sources-item",
  displayName: "Create ExpectedReconcileHoldingsResult :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileHoldingsResultSourcesItem = defineModifyObjectAction({
  objectType: objExpectedReconcileHoldingsResultSourcesItem,
  apiName: "modify-expected-reconcile-holdings-result-sources-item",
  displayName: "Modify ExpectedReconcileHoldingsResult :sources Item",
});
export const createExpectedReconcileHoldingsResultLinesItem = defineCreateObjectAction({
  objectType: objExpectedReconcileHoldingsResultLinesItem,
  apiName: "create-expected-reconcile-holdings-result-lines-item",
  displayName: "Create ExpectedReconcileHoldingsResult :lines Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileHoldingsResultLinesItem = defineModifyObjectAction({
  objectType: objExpectedReconcileHoldingsResultLinesItem,
  apiName: "modify-expected-reconcile-holdings-result-lines-item",
  displayName: "Modify ExpectedReconcileHoldingsResult :lines Item",
});
export const createExpectedReconcileSettlementIsoResultRecord = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultRecord,
  apiName: "create-expected-reconcile-settlement-iso-result-record",
  displayName: "Create ExpectedReconcileSettlementIsoResult Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementIsoResultRecord = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultRecord,
  apiName: "modify-expected-reconcile-settlement-iso-result-record",
  displayName: "Modify ExpectedReconcileSettlementIsoResult Record",
});
export const createExpectedReconcileSettlementIsoResultSourcesItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultSourcesItem,
  apiName: "create-expected-reconcile-settlement-iso-result-sources-item",
  displayName: "Create ExpectedReconcileSettlementIsoResult :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementIsoResultSourcesItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultSourcesItem,
  apiName: "modify-expected-reconcile-settlement-iso-result-sources-item",
  displayName: "Modify ExpectedReconcileSettlementIsoResult :sources Item",
});
export const createExpectedReconcileSettlementIsoResultConfirmationsItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultConfirmationsItem,
  apiName: "create-expected-reconcile-settlement-iso-result-confirmations-item",
  displayName: "Create ExpectedReconcileSettlementIsoResult :confirmations Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementIsoResultConfirmationsItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultConfirmationsItem,
  apiName: "modify-expected-reconcile-settlement-iso-result-confirmations-item",
  displayName: "Modify ExpectedReconcileSettlementIsoResult :confirmations Item",
});
export const createExpectedReconcileSettlementIsoResultMessagesItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultMessagesItem,
  apiName: "create-expected-reconcile-settlement-iso-result-messages-item",
  displayName: "Create ExpectedReconcileSettlementIsoResult :messages Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementIsoResultMessagesItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultMessagesItem,
  apiName: "modify-expected-reconcile-settlement-iso-result-messages-item",
  displayName: "Modify ExpectedReconcileSettlementIsoResult :messages Item",
});
export const createExpectedReconcileSettlementIsoResultStatusItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultStatusItem,
  apiName: "create-expected-reconcile-settlement-iso-result-status-item",
  displayName: "Create ExpectedReconcileSettlementIsoResult :status Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementIsoResultStatusItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementIsoResultStatusItem,
  apiName: "modify-expected-reconcile-settlement-iso-result-status-item",
  displayName: "Modify ExpectedReconcileSettlementIsoResult :status Item",
});
export const createExpectedReconcileSettlementMtDiffResultRecord = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultRecord,
  apiName: "create-expected-reconcile-settlement-mt-diff-result-record",
  displayName: "Create ExpectedReconcileSettlementMtDiffResult Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementMtDiffResultRecord = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultRecord,
  apiName: "modify-expected-reconcile-settlement-mt-diff-result-record",
  displayName: "Modify ExpectedReconcileSettlementMtDiffResult Record",
});
export const createExpectedReconcileSettlementMtDiffResultSourcesItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultSourcesItem,
  apiName: "create-expected-reconcile-settlement-mt-diff-result-sources-item",
  displayName: "Create ExpectedReconcileSettlementMtDiffResult :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementMtDiffResultSourcesItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultSourcesItem,
  apiName: "modify-expected-reconcile-settlement-mt-diff-result-sources-item",
  displayName: "Modify ExpectedReconcileSettlementMtDiffResult :sources Item",
});
export const createExpectedReconcileSettlementMtDiffResultConfirmationsItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultConfirmationsItem,
  apiName: "create-expected-reconcile-settlement-mt-diff-result-confirmations-item",
  displayName: "Create ExpectedReconcileSettlementMtDiffResult :confirmations Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementMtDiffResultConfirmationsItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultConfirmationsItem,
  apiName: "modify-expected-reconcile-settlement-mt-diff-result-confirmations-item",
  displayName: "Modify ExpectedReconcileSettlementMtDiffResult :confirmations Item",
});
export const createExpectedReconcileSettlementMtDiffResultMessagesItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultMessagesItem,
  apiName: "create-expected-reconcile-settlement-mt-diff-result-messages-item",
  displayName: "Create ExpectedReconcileSettlementMtDiffResult :messages Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementMtDiffResultMessagesItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultMessagesItem,
  apiName: "modify-expected-reconcile-settlement-mt-diff-result-messages-item",
  displayName: "Modify ExpectedReconcileSettlementMtDiffResult :messages Item",
});
export const createExpectedReconcileSettlementMtDiffResultStatusItem = defineCreateObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultStatusItem,
  apiName: "create-expected-reconcile-settlement-mt-diff-result-status-item",
  displayName: "Create ExpectedReconcileSettlementMtDiffResult :status Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedReconcileSettlementMtDiffResultStatusItem = defineModifyObjectAction({
  objectType: objExpectedReconcileSettlementMtDiffResultStatusItem,
  apiName: "modify-expected-reconcile-settlement-mt-diff-result-status-item",
  displayName: "Modify ExpectedReconcileSettlementMtDiffResult :status Item",
});
export const createExpectedSese023ReceiveApmtResultRecord = defineCreateObjectAction({
  objectType: objExpectedSese023ReceiveApmtResultRecord,
  apiName: "create-expected-sese023-receive-apmt-result-record",
  displayName: "Create ExpectedSese023ReceiveApmtResult Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSese023ReceiveApmtResultRecord = defineModifyObjectAction({
  objectType: objExpectedSese023ReceiveApmtResultRecord,
  apiName: "modify-expected-sese023-receive-apmt-result-record",
  displayName: "Modify ExpectedSese023ReceiveApmtResult Record",
});
export const createExpectedSese023ReceiveApmtResultSourcesItem = defineCreateObjectAction({
  objectType: objExpectedSese023ReceiveApmtResultSourcesItem,
  apiName: "create-expected-sese023-receive-apmt-result-sources-item",
  displayName: "Create ExpectedSese023ReceiveApmtResult :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSese023ReceiveApmtResultSourcesItem = defineModifyObjectAction({
  objectType: objExpectedSese023ReceiveApmtResultSourcesItem,
  apiName: "modify-expected-sese023-receive-apmt-result-sources-item",
  displayName: "Modify ExpectedSese023ReceiveApmtResult :sources Item",
});
export const createExpectedSese023ReceiveApmtResultValidationItem = defineCreateObjectAction({
  objectType: objExpectedSese023ReceiveApmtResultValidationItem,
  apiName: "create-expected-sese023-receive-apmt-result-validation-item",
  displayName: "Create ExpectedSese023ReceiveApmtResult :validation Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSese023ReceiveApmtResultValidationItem = defineModifyObjectAction({
  objectType: objExpectedSese023ReceiveApmtResultValidationItem,
  apiName: "modify-expected-sese023-receive-apmt-result-validation-item",
  displayName: "Modify ExpectedSese023ReceiveApmtResult :validation Item",
});
export const createExpectedSese023RefusedIsinRefusalRecord = defineCreateObjectAction({
  objectType: objExpectedSese023RefusedIsinRefusalRecord,
  apiName: "create-expected-sese023-refused-isin-refusal-record",
  displayName: "Create ExpectedSese023RefusedIsinRefusal Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedSese023RefusedIsinRefusalRecord = defineModifyObjectAction({
  objectType: objExpectedSese023RefusedIsinRefusalRecord,
  apiName: "modify-expected-sese023-refused-isin-refusal-record",
  displayName: "Modify ExpectedSese023RefusedIsinRefusal Record",
});
export const createRequestsPlaceOrderRefusedRecord = defineCreateObjectAction({
  objectType: objRequestsPlaceOrderRefusedRecord,
  apiName: "create-requests-place-order-refused-record",
  displayName: "Create RequestsPlaceOrderRefused Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsPlaceOrderRefusedRecord = defineModifyObjectAction({
  objectType: objRequestsPlaceOrderRefusedRecord,
  apiName: "modify-requests-place-order-refused-record",
  displayName: "Modify RequestsPlaceOrderRefused Record",
});
export const createRequestsReconcileHoldingsRecord = defineCreateObjectAction({
  objectType: objRequestsReconcileHoldingsRecord,
  apiName: "create-requests-reconcile-holdings-record",
  displayName: "Create RequestsReconcileHoldings Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsReconcileHoldingsRecord = defineModifyObjectAction({
  objectType: objRequestsReconcileHoldingsRecord,
  apiName: "modify-requests-reconcile-holdings-record",
  displayName: "Modify RequestsReconcileHoldings Record",
});
export const createRequestsReconcileHoldingsPositionsItem = defineCreateObjectAction({
  objectType: objRequestsReconcileHoldingsPositionsItem,
  apiName: "create-requests-reconcile-holdings-positions-item",
  displayName: "Create RequestsReconcileHoldings :positions Item",
  primaryKeyOption: "userInput",
});
export const modifyRequestsReconcileHoldingsPositionsItem = defineModifyObjectAction({
  objectType: objRequestsReconcileHoldingsPositionsItem,
  apiName: "modify-requests-reconcile-holdings-positions-item",
  displayName: "Modify RequestsReconcileHoldings :positions Item",
});
export const createRequestsReconcileSettlementIsoRecord = defineCreateObjectAction({
  objectType: objRequestsReconcileSettlementIsoRecord,
  apiName: "create-requests-reconcile-settlement-iso-record",
  displayName: "Create RequestsReconcileSettlementIso Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsReconcileSettlementIsoRecord = defineModifyObjectAction({
  objectType: objRequestsReconcileSettlementIsoRecord,
  apiName: "modify-requests-reconcile-settlement-iso-record",
  displayName: "Modify RequestsReconcileSettlementIso Record",
});
export const createRequestsReconcileSettlementMtDiffRecord = defineCreateObjectAction({
  objectType: objRequestsReconcileSettlementMtDiffRecord,
  apiName: "create-requests-reconcile-settlement-mt-diff-record",
  displayName: "Create RequestsReconcileSettlementMtDiff Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsReconcileSettlementMtDiffRecord = defineModifyObjectAction({
  objectType: objRequestsReconcileSettlementMtDiffRecord,
  apiName: "modify-requests-reconcile-settlement-mt-diff-record",
  displayName: "Modify RequestsReconcileSettlementMtDiff Record",
});
export const createRequestsSese023ReceiveApmtRecord = defineCreateObjectAction({
  objectType: objRequestsSese023ReceiveApmtRecord,
  apiName: "create-requests-sese023-receive-apmt-record",
  displayName: "Create RequestsSese023ReceiveApmt Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsSese023ReceiveApmtRecord = defineModifyObjectAction({
  objectType: objRequestsSese023ReceiveApmtRecord,
  apiName: "modify-requests-sese023-receive-apmt-record",
  displayName: "Modify RequestsSese023ReceiveApmt Record",
});
export const createRequestsSese023RefusedIsinRecord = defineCreateObjectAction({
  objectType: objRequestsSese023RefusedIsinRecord,
  apiName: "create-requests-sese023-refused-isin-record",
  displayName: "Create RequestsSese023RefusedIsin Record",
  primaryKeyOption: "userInput",
});
export const modifyRequestsSese023RefusedIsinRecord = defineModifyObjectAction({
  objectType: objRequestsSese023RefusedIsinRecord,
  apiName: "modify-requests-sese023-refused-isin-record",
  displayName: "Modify RequestsSese023RefusedIsin Record",
});
export const createAwaiSecuritiesOpsItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiSecuritiesOpsItonamiRecord,
  apiName: "create-awai-securities-ops-itonami-record",
  displayName: "Create AwaiSecuritiesOpsItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiSecuritiesOpsItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiSecuritiesOpsItonamiRecord,
  apiName: "modify-awai-securities-ops-itonami-record",
  displayName: "Modify AwaiSecuritiesOpsItonami Record",
});
export const createAwaiSecuritiesOpsItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiSecuritiesOpsItonamiCapabilitiesItem,
  apiName: "create-awai-securities-ops-itonami-capabilities-item",
  displayName: "Create AwaiSecuritiesOpsItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiSecuritiesOpsItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiSecuritiesOpsItonamiCapabilitiesItem,
  apiName: "modify-awai-securities-ops-itonami-capabilities-item",
  displayName: "Modify AwaiSecuritiesOpsItonami :capabilities Item",
});
export const createAwaiSecuritiesOpsYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiSecuritiesOpsYakuwariRecord,
  apiName: "create-awai-securities-ops-yakuwari-record",
  displayName: "Create AwaiSecuritiesOpsYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiSecuritiesOpsYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiSecuritiesOpsYakuwariRecord,
  apiName: "modify-awai-securities-ops-yakuwari-record",
  displayName: "Modify AwaiSecuritiesOpsYakuwari Record",
});
export const createAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-securities-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiSecuritiesOpsYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-securities-ops-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiSecuritiesOpsYakuwari :yakuwari/capabilities Item",
});
export const createAwaiSecuritiesOpsYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiSecuritiesOpsYakuwariYakuwariRunnersItem,
  apiName: "create-awai-securities-ops-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiSecuritiesOpsYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiSecuritiesOpsYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiSecuritiesOpsYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-securities-ops-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiSecuritiesOpsYakuwari :yakuwari/runners Item",
});
export const createExpectedBundleRecord = defineCreateObjectAction({
  objectType: objExpectedBundleRecord,
  apiName: "create-expected-bundle-record",
  displayName: "Create ExpectedBundle Record",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBundleRecord = defineModifyObjectAction({
  objectType: objExpectedBundleRecord,
  apiName: "modify-expected-bundle-record",
  displayName: "Modify ExpectedBundle Record",
});
export const createExpectedBundleSnapshotsItem = defineCreateObjectAction({
  objectType: objExpectedBundleSnapshotsItem,
  apiName: "create-expected-bundle-snapshots-item",
  displayName: "Create ExpectedBundle :snapshots Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBundleSnapshotsItem = defineModifyObjectAction({
  objectType: objExpectedBundleSnapshotsItem,
  apiName: "modify-expected-bundle-snapshots-item",
  displayName: "Modify ExpectedBundle :snapshots Item",
});
export const createExpectedBundleEntriesItem = defineCreateObjectAction({
  objectType: objExpectedBundleEntriesItem,
  apiName: "create-expected-bundle-entries-item",
  displayName: "Create ExpectedBundle :entries Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBundleEntriesItem = defineModifyObjectAction({
  objectType: objExpectedBundleEntriesItem,
  apiName: "modify-expected-bundle-entries-item",
  displayName: "Modify ExpectedBundle :entries Item",
});
export const createExpectedBundleExcludedItem = defineCreateObjectAction({
  objectType: objExpectedBundleExcludedItem,
  apiName: "create-expected-bundle-excluded-item",
  displayName: "Create ExpectedBundle :excluded Item",
  primaryKeyOption: "userInput",
});
export const modifyExpectedBundleExcludedItem = defineModifyObjectAction({
  objectType: objExpectedBundleExcludedItem,
  apiName: "modify-expected-bundle-excluded-item",
  displayName: "Modify ExpectedBundle :excluded Item",
});
export const createAwaiWebResearchItonamiRecord = defineCreateObjectAction({
  objectType: objAwaiWebResearchItonamiRecord,
  apiName: "create-awai-web-research-itonami-record",
  displayName: "Create AwaiWebResearchItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearchItonamiRecord = defineModifyObjectAction({
  objectType: objAwaiWebResearchItonamiRecord,
  apiName: "modify-awai-web-research-itonami-record",
  displayName: "Modify AwaiWebResearchItonami Record",
});
export const createAwaiWebResearchItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiWebResearchItonamiCapabilitiesItem,
  apiName: "create-awai-web-research-itonami-capabilities-item",
  displayName: "Create AwaiWebResearchItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearchItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiWebResearchItonamiCapabilitiesItem,
  apiName: "modify-awai-web-research-itonami-capabilities-item",
  displayName: "Modify AwaiWebResearchItonami :capabilities Item",
});
export const createAwaiWebResearchYakuwariRecord = defineCreateObjectAction({
  objectType: objAwaiWebResearchYakuwariRecord,
  apiName: "create-awai-web-research-yakuwari-record",
  displayName: "Create AwaiWebResearchYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearchYakuwariRecord = defineModifyObjectAction({
  objectType: objAwaiWebResearchYakuwariRecord,
  apiName: "modify-awai-web-research-yakuwari-record",
  displayName: "Modify AwaiWebResearchYakuwari Record",
});
export const createAwaiWebResearchYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objAwaiWebResearchYakuwariYakuwariCapabilitiesItem,
  apiName: "create-awai-web-research-yakuwari-yakuwari-capabilities-item",
  displayName: "Create AwaiWebResearchYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearchYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objAwaiWebResearchYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-awai-web-research-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify AwaiWebResearchYakuwari :yakuwari/capabilities Item",
});
export const createAwaiWebResearchYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objAwaiWebResearchYakuwariYakuwariRunnersItem,
  apiName: "create-awai-web-research-yakuwari-yakuwari-runners-item",
  displayName: "Create AwaiWebResearchYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyAwaiWebResearchYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objAwaiWebResearchYakuwariYakuwariRunnersItem,
  apiName: "modify-awai-web-research-yakuwari-yakuwari-runners-item",
  displayName: "Modify AwaiWebResearchYakuwari :yakuwari/runners Item",
});
export const createItonamiCompatItonamiRecord = defineCreateObjectAction({
  objectType: objItonamiCompatItonamiRecord,
  apiName: "create-itonami-compat-itonami-record",
  displayName: "Create ItonamiCompatItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiCompatItonamiRecord = defineModifyObjectAction({
  objectType: objItonamiCompatItonamiRecord,
  apiName: "modify-itonami-compat-itonami-record",
  displayName: "Modify ItonamiCompatItonami Record",
});
export const createItonamiCompatYakuwariRecord = defineCreateObjectAction({
  objectType: objItonamiCompatYakuwariRecord,
  apiName: "create-itonami-compat-yakuwari-record",
  displayName: "Create ItonamiCompatYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiCompatYakuwariRecord = defineModifyObjectAction({
  objectType: objItonamiCompatYakuwariRecord,
  apiName: "modify-itonami-compat-yakuwari-record",
  displayName: "Modify ItonamiCompatYakuwari Record",
});
export const createItonamiCompatYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiCompatYakuwariYakuwariCapabilitiesItem,
  apiName: "create-itonami-compat-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ItonamiCompatYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiCompatYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiCompatYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-itonami-compat-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ItonamiCompatYakuwari :yakuwari/capabilities Item",
});
export const createItonamiCompatYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objItonamiCompatYakuwariYakuwariRunnersItem,
  apiName: "create-itonami-compat-yakuwari-yakuwari-runners-item",
  displayName: "Create ItonamiCompatYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiCompatYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objItonamiCompatYakuwariYakuwariRunnersItem,
  apiName: "modify-itonami-compat-yakuwari-yakuwari-runners-item",
  displayName: "Modify ItonamiCompatYakuwari :yakuwari/runners Item",
});
export const createItonamiOkItonamiRecord = defineCreateObjectAction({
  objectType: objItonamiOkItonamiRecord,
  apiName: "create-itonami-ok-itonami-record",
  displayName: "Create ItonamiOkItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiOkItonamiRecord = defineModifyObjectAction({
  objectType: objItonamiOkItonamiRecord,
  apiName: "modify-itonami-ok-itonami-record",
  displayName: "Modify ItonamiOkItonami Record",
});
export const createItonamiOkItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiOkItonamiCapabilitiesItem,
  apiName: "create-itonami-ok-itonami-capabilities-item",
  displayName: "Create ItonamiOkItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiOkItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiOkItonamiCapabilitiesItem,
  apiName: "modify-itonami-ok-itonami-capabilities-item",
  displayName: "Modify ItonamiOkItonami :capabilities Item",
});
export const createItonamiOkYakuwariRecord = defineCreateObjectAction({
  objectType: objItonamiOkYakuwariRecord,
  apiName: "create-itonami-ok-yakuwari-record",
  displayName: "Create ItonamiOkYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiOkYakuwariRecord = defineModifyObjectAction({
  objectType: objItonamiOkYakuwariRecord,
  apiName: "modify-itonami-ok-yakuwari-record",
  displayName: "Modify ItonamiOkYakuwari Record",
});
export const createItonamiOkYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiOkYakuwariYakuwariCapabilitiesItem,
  apiName: "create-itonami-ok-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ItonamiOkYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiOkYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiOkYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-itonami-ok-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ItonamiOkYakuwari :yakuwari/capabilities Item",
});
export const createSystemOneLoopRecord = defineCreateObjectAction({
  objectType: objSystemOneLoopRecord,
  apiName: "create-system-one-loop-record",
  displayName: "Create SystemOneLoop Record",
  primaryKeyOption: "userInput",
});
export const modifySystemOneLoopRecord = defineModifyObjectAction({
  objectType: objSystemOneLoopRecord,
  apiName: "modify-system-one-loop-record",
  displayName: "Modify SystemOneLoop Record",
});
