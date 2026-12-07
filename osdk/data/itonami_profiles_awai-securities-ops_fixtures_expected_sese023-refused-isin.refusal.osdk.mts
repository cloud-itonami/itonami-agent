// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/expected/sese023-refused-isin.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/expected/sese023-refused-isin.refusal.edn",
  "sourceSha256": "c4172354afaa0959653df1a74f53b9bb78393c5efdeff25bbe12ed26abc3497d",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedSese023RefusedIsinRefusalRecord"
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
    "objectApiName": "ExpectedSese023RefusedIsinRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-refused-isin.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-refused-isin.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-refused-isin.refusal.edn#root",
      "reason": ":builder-refused",
      "detail": "sese.023.001.09 builder returned no document: a required field is missing, or a value is outside the XSD or the modeled subset (ISIN check digit, quantity, amount, code, date)",
      "requestId": "sese023-refused-isin",
      "kind": ":sese023"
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
        "sese.023.001.09 builder returned no document: a required field is missing, or a value is outside the XSD or the modeled subset (ISIN check digit, quantity, amount, code, date)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "sese023-refused-isin"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "sese023"
        }
      ]
    ]
  }
] as const;
