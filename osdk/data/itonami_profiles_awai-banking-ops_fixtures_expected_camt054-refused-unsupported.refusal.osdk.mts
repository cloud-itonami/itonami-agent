// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/expected/camt054-refused-unsupported.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/expected/camt054-refused-unsupported.refusal.edn",
  "sourceSha256": "6e43be42ba45d92f3adbb9057d6eb287db2ed1dd508934fccef37a8f4b002e42",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedCamt054RefusedUnsupportedRefusalRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":detail",
    "keyKind": "keyword",
    "localName": "detail",
    "osdkProperty": "detail",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":reason",
    "keyKind": "keyword",
    "localName": "reason",
    "osdkProperty": "reason",
    "occurrences": 1
  },
  {
    "ednKey": ":request/id",
    "keyKind": "keyword",
    "namespace": "request",
    "localName": "id",
    "osdkProperty": "requestId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedCamt054RefusedUnsupportedRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/camt054-refused-unsupported.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/camt054-refused-unsupported.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/camt054-refused-unsupported.refusal.edn#root",
      "kind": ":camt054",
      "reason": ":unsupported-kind",
      "detail": "supported kinds: :pain001 :pacs008 :mt103",
      "requestId": "camt054-refused-unsupported"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "camt054"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "reason"
        },
        {
          "$edn": "kw",
          "name": "unsupported-kind"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "detail"
        },
        "supported kinds: :pain001 :pacs008 :mt103"
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "camt054-refused-unsupported"
      ]
    ]
  }
] as const;
