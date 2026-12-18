// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/expected/pain001-refused-uppercase-uetr.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/expected/pain001-refused-uppercase-uetr.refusal.edn",
  "sourceSha256": "acac596a6464382a622959ef2799f18b04bb780ab8ff80537a310dd028bcfe64",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedPain001RefusedUppercaseUetrRefusalRecord"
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
    "objectApiName": "ExpectedPain001RefusedUppercaseUetrRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pain001-refused-uppercase-uetr.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pain001-refused-uppercase-uetr.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pain001-refused-uppercase-uetr.refusal.edn#root",
      "kind": ":pain001",
      "reason": ":builder-refused",
      "detail": "pain.001.001.09 builder returned no document: a required field is missing, or a value is outside the XSD (identifier length, UETR form, date, code)",
      "requestId": "pain001-refused-uppercase-uetr"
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
          "name": "pain001"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "reason"
        },
        {
          "$edn": "kw",
          "name": "builder-refused"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "detail"
        },
        "pain.001.001.09 builder returned no document: a required field is missing, or a value is outside the XSD (identifier length, UETR form, date, code)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "pain001-refused-uppercase-uetr"
      ]
    ]
  }
] as const;
