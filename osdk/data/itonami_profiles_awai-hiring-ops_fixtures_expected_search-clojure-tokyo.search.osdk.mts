// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn",
  "sourceSha256": "3c8e2389cbf03d4b05a742c10ae7f0fbf3ffe42d1736a1fc7ef0eac78331ec6a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedSearchClojureTokyoSearchRecord",
  "ExpectedSearchClojureTokyoSearchHitsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":employer",
    "keyKind": "keyword",
    "localName": "employer",
    "osdkProperty": "employer",
    "occurrences": 1
  },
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
    "occurrences": 2
  },
  {
    "ednKey": ":postingId",
    "keyKind": "keyword",
    "localName": "postingId",
    "osdkProperty": "postingid",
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
  },
  {
    "ednKey": ":skill",
    "keyKind": "keyword",
    "localName": "skill",
    "osdkProperty": "skill",
    "occurrences": 1
  },
  {
    "ednKey": ":text",
    "keyKind": "keyword",
    "localName": "text",
    "osdkProperty": "text",
    "occurrences": 1
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedSearchClojureTokyoSearchRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn#root",
      "requestId": "search-clojure-tokyo",
      "query": "{\":text\":\"engineer\",\":location\":\"Tokyo\",\":skill\":\"Clojure\"}",
      "hits": "[{\":postingId\":\"posting-001\",\":title\":\"Backend Engineer\",\":employer\":\"Example Logistics KK\",\":location\":\"Tokyo\"}]"
    }
  },
  {
    "objectApiName": "ExpectedSearchClojureTokyoSearchHitsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn#:hits[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/search-clojure-tokyo.search.edn#:hits[0]",
      "postingid": "posting-001",
      "employer": "Example Logistics KK",
      "location": "Tokyo"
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
        "search-clojure-tokyo"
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
                "name": "text"
              },
              "engineer"
            ],
            [
              {
                "$edn": "kw",
                "name": "location"
              },
              "Tokyo"
            ],
            [
              {
                "$edn": "kw",
                "name": "skill"
              },
              "Clojure"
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
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "postingId"
                  },
                  "posting-001"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Backend Engineer"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "employer"
                  },
                  "Example Logistics KK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "location"
                  },
                  "Tokyo"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
