// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/expected/search-no-hit.search.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/expected/search-no-hit.search.edn",
  "sourceSha256": "7ef4a88d09785e94fd3c5984e3bceb761a250fffa5d5c0c70a6aab4382bb382f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedSearchNoHitSearchRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":hits",
    "keyKind": "keyword",
    "localName": "hits",
    "osdkProperty": "hits",
    "occurrences": 1
  },
  {
    "ednKey": ":location",
    "keyKind": "keyword",
    "localName": "location",
    "osdkProperty": "location",
    "occurrences": 1
  },
  {
    "ednKey": ":query",
    "keyKind": "keyword",
    "localName": "query",
    "osdkProperty": "query",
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
    "objectApiName": "ExpectedSearchNoHitSearchRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-no-hit.search.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-no-hit.search.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-no-hit.search.edn#root",
      "requestId": "search-no-hit",
      "query": "{\":location\":\"Fukuoka\"}",
      "hits": "[]"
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
        "search-no-hit"
      ],
      [
        {
          "$edn": "kw",
          "name": "query"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "location"
              },
              "Fukuoka"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "hits"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ]
    ]
  }
] as const;
