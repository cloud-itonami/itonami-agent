// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/requests/search-clojure-tokyo.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/requests/search-clojure-tokyo.edn",
  "sourceSha256": "1c033254f2a03a1366b893d164bf9be5c903446ba511654219e9c750476ac46d",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsSearchClojureTokyoRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsSearchClojureTokyoRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/search-clojure-tokyo.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/search-clojure-tokyo.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/search-clojure-tokyo.edn#root",
      "kind": ":search",
      "query": "{\":text\":\"engineer\",\":location\":\"Tokyo\",\":skill\":\"Clojure\"}",
      "requestId": "search-clojure-tokyo"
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
          "name": "search"
        }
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
          "ns": "request",
          "name": "id"
        },
        "search-clojure-tokyo"
      ]
    ]
  }
] as const;
