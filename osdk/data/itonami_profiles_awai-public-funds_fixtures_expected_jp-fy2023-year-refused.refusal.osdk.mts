// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2023-year-refused.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2023-year-refused.refusal.edn",
  "sourceSha256": "970bbcdf61e94f959bf6f30e65ad7dc8fa61d00b44183a5e576d128c273977dc",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedJpFy2023YearRefusedRefusalRecord"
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
    "objectApiName": "ExpectedJpFy2023YearRefusedRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2023-year-refused.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2023-year-refused.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2023-year-refused.refusal.edn#root",
      "requestId": "jp-fy2023-year-refused",
      "kind": ":budget-vs-outturn",
      "reason": ":fiscal-year-mismatch",
      "detail": "header says 令和6年度要求額; request says 2023"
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
          "ns": "request",
          "name": "id"
        },
        "jp-fy2023-year-refused"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "budget-vs-outturn"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "reason"
        },
        {
          "$edn": "kw",
          "name": "fiscal-year-mismatch"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "detail"
        },
        "header says 令和6年度要求額; request says 2023"
      ]
    ]
  }
] as const;
