// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: kotoba/compat/examples/incidents-probe-policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "kotoba/compat/examples/incidents-probe-policy.edn",
  "sourceSha256": "f44d08d75346a103aa3ca7a30338e67897acae26058cbdd39ead081703a7cb73",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExamplesIncidentsProbePolicyRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":allow",
    "keyKind": "keyword",
    "localName": "allow",
    "osdkProperty": "allow",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExamplesIncidentsProbePolicyRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::kotoba/compat/examples/incidents-probe-policy.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::kotoba/compat/examples/incidents-probe-policy.edn",
      "title": "cloud-itonami/itonami-agent::kotoba/compat/examples/incidents-probe-policy.edn#root",
      "allow": "[[\":cap/call\",\":fs/app-data\"],[\":cap/call\",\":hash/sha256\"],[\":cap/call\",\":io/write\"]]"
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
          "name": "allow"
        },
        {
          "$edn": "set",
          "items": [
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "ns": "cap",
                  "name": "call"
                },
                {
                  "$edn": "kw",
                  "ns": "fs",
                  "name": "app-data"
                }
              ]
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "ns": "cap",
                  "name": "call"
                },
                {
                  "$edn": "kw",
                  "ns": "hash",
                  "name": "sha256"
                }
              ]
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "ns": "cap",
                  "name": "call"
                },
                {
                  "$edn": "kw",
                  "ns": "io",
                  "name": "write"
                }
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
