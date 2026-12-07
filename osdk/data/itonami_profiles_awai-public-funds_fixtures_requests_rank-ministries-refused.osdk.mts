// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/fixtures/requests/rank-ministries-refused.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/fixtures/requests/rank-ministries-refused.edn",
  "sourceSha256": "85b4e8a25da2d0c8bcb0bbc967acb449cdf7533034ae8381f336fd0471ff2789",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsRankMinistriesRefusedRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":account",
    "keyKind": "keyword",
    "localName": "account",
    "osdkProperty": "account",
    "occurrences": 1
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":fiscal-year",
    "keyKind": "keyword",
    "localName": "fiscal-year",
    "osdkProperty": "fiscalYear",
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
    "ednKey": ":level",
    "keyKind": "keyword",
    "localName": "level",
    "osdkProperty": "level",
    "occurrences": 1
  },
  {
    "ednKey": ":request/id",
    "keyKind": "keyword",
    "namespace": "request",
    "localName": "id",
    "osdkProperty": "requestId",
    "occurrences": 1
  },
  {
    "ednKey": ":scope",
    "keyKind": "keyword",
    "localName": "scope",
    "osdkProperty": "scope",
    "occurrences": 1
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsRankMinistriesRefusedRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/rank-ministries-refused.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/rank-ministries-refused.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/rank-ministries-refused.edn#root",
      "requestId": "rank-ministries-refused",
      "kind": ":rank-ministries",
      "scope": "{\":country\":\"JP\",\":level\":\":central\",\":account\":\":general\",\":fiscal-year\":\"2024\"}",
      "sources": "[]"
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
        "rank-ministries-refused"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "rank-ministries"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "scope"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "JP"
            ],
            [
              {
                "$edn": "kw",
                "name": "level"
              },
              {
                "$edn": "kw",
                "name": "central"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "account"
              },
              {
                "$edn": "kw",
                "name": "general"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "fiscal-year"
              },
              "2024"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ]
    ]
  }
] as const;
