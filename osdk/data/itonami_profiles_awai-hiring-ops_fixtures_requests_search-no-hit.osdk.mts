// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/requests/search-no-hit.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/requests/search-no-hit.edn",
  "sourceSha256": "456c7919f9caec36a647cd4bcdb16acfc609e4376b5119ea771568e85d44f0bf",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsSearchNoHitRecord"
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsSearchNoHitRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/search-no-hit.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/search-no-hit.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/search-no-hit.edn#root",
      "kind": ":search",
      "query": "{\":location\":\"Fukuoka\"}",
      "requestId": "search-no-hit"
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
          "ns": "request",
          "name": "id"
        },
        "search-no-hit"
      ]
    ]
  }
] as const;
