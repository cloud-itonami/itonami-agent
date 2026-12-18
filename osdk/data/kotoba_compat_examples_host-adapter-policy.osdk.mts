// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: kotoba/compat/examples/host-adapter-policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "kotoba/compat/examples/host-adapter-policy.edn",
  "sourceSha256": "9ca4382a2e396aab852b9e6d7b9446b28fdc4e46362f17a307ce63cc61e1bcc0",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExamplesHostAdapterPolicyRecord"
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
    "objectApiName": "ExamplesHostAdapterPolicyRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::kotoba/compat/examples/host-adapter-policy.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::kotoba/compat/examples/host-adapter-policy.edn",
      "title": "cloud-itonami/itonami-agent::kotoba/compat/examples/host-adapter-policy.edn#root",
      "allow": "[[\":cap/call\",\":io/write\"],[\":cap/call\",\":cli/args\"]]"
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
                  "ns": "io",
                  "name": "write"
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
                  "ns": "cli",
                  "name": "args"
                }
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
