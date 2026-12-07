// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn",
  "sourceSha256": "fbee4c203ca82436598a5e7ab7336658549486d855f40a224ee9e0cc67c7d0d7",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedPacs008UsdTwoDraftRecord",
  "ExpectedPacs008UsdTwoDraftSourcesItem",
  "ExpectedPacs008UsdTwoDraftValidationItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":body-sha256",
    "keyKind": "keyword",
    "localName": "body-sha256",
    "osdkProperty": "bodySha256",
    "occurrences": 1
  },
  {
    "ednKey": ":domain",
    "keyKind": "keyword",
    "localName": "domain",
    "osdkProperty": "domain",
    "occurrences": 1
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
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
    "occurrences": 3
  },
  {
    "ednKey": ":library",
    "keyKind": "keyword",
    "localName": "library",
    "osdkProperty": "library",
    "occurrences": 1
  },
  {
    "ednKey": ":message",
    "keyKind": "keyword",
    "localName": "message",
    "osdkProperty": "message",
    "occurrences": 1
  },
  {
    "ednKey": ":open-points",
    "keyKind": "keyword",
    "localName": "open-points",
    "osdkProperty": "openPoints",
    "occurrences": 1
  },
  {
    "ednKey": ":paths",
    "keyKind": "keyword",
    "localName": "paths",
    "osdkProperty": "paths",
    "occurrences": 1
  },
  {
    "ednKey": ":produced-by",
    "keyKind": "keyword",
    "localName": "produced-by",
    "osdkProperty": "producedBy",
    "occurrences": 1
  },
  {
    "ednKey": ":profile",
    "keyKind": "keyword",
    "localName": "profile",
    "osdkProperty": "profile",
    "occurrences": 1
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":request-sha256",
    "keyKind": "keyword",
    "localName": "request-sha256",
    "osdkProperty": "requestSha256",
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
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 3
  },
  {
    "ednKey": ":rule",
    "keyKind": "keyword",
    "localName": "rule",
    "osdkProperty": "rule",
    "occurrences": 3
  },
  {
    "ednKey": ":sent?",
    "keyKind": "keyword",
    "localName": "sent?",
    "osdkProperty": "sent",
    "occurrences": 1
  },
  {
    "ednKey": ":sha",
    "keyKind": "keyword",
    "localName": "sha",
    "osdkProperty": "sha",
    "occurrences": 1
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":standard",
    "keyKind": "keyword",
    "localName": "standard",
    "osdkProperty": "standard",
    "occurrences": 1
  },
  {
    "ednKey": ":validation",
    "keyKind": "keyword",
    "localName": "validation",
    "osdkProperty": "validation",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedPacs008UsdTwoDraftRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#root",
      "openPoints": "[\"L2 (usage guidelines such as CBPR+) not checked: ADR 0042 O3 is pending.\",\"L3 (acceptance by the holder's bank) not checked: ADR 0042 O5 is pending.\",\"Not sent. The account holder reviews the draft and sends it through their own bank.\"]",
      "requestId": "pacs008-usd-two",
      "sources": "[{\":request-sha256\":\"55e5428436c97f82a58e371c5ca022b0a9624f894e2dc48a305b31b603cd52db\"}]",
      "kind": "awai.fin-draft/1",
      "domain": ":banking",
      "sent": false,
      "validation": "[{\":level\":\":l1\",\":rule\":\"kotoba.swift.iso20022/validate-iso20022\",\":result\":\":pass\"},{\":level\":\":l1\",\":rule\":\"parse-xml(xml->str doc) = doc\",\":result\":\":pass\"},{\":level\":\":l1\",\":rule\":\"validate-iso20022 of the parsed wire\",\":result\":\":pass\"}]",
      "producedBy": "{\":profile\":\"awai-banking-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.swift\"],\":sha\":\"2e3b9ef25f06ef98924daa450c36da1b7c712189\"}}",
      "message": "{\":standard\":\"iso20022\",\":id\":\"pacs.008.001.08\",\":body-sha256\":\"7acf1e9d92c1f9115b9cc40b4f7c68c1ba2c84f7bceef90bc6f2d0e271a7bf48\"}"
    }
  },
  {
    "objectApiName": "ExpectedPacs008UsdTwoDraftSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:sources[0]",
      "requestSha256": "55e5428436c97f82a58e371c5ca022b0a9624f894e2dc48a305b31b603cd52db"
    }
  },
  {
    "objectApiName": "ExpectedPacs008UsdTwoDraftValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:validation[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:validation[0]",
      "level": ":l1",
      "rule": "kotoba.swift.iso20022/validate-iso20022",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPacs008UsdTwoDraftValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:validation[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:validation[1]",
      "level": ":l1",
      "rule": "parse-xml(xml->str doc) = doc",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPacs008UsdTwoDraftValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:validation[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/pacs008-usd-two.draft.edn#:validation[2]",
      "level": ":l1",
      "rule": "validate-iso20022 of the parsed wire",
      "result": ":pass"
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
          "name": "open-points"
        },
        {
          "$edn": "vec",
          "items": [
            "L2 (usage guidelines such as CBPR+) not checked: ADR 0042 O3 is pending.",
            "L3 (acceptance by the holder's bank) not checked: ADR 0042 O5 is pending.",
            "Not sent. The account holder reviews the draft and sends it through their own bank."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "pacs008-usd-two"
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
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
                    "name": "request-sha256"
                  },
                  "55e5428436c97f82a58e371c5ca022b0a9624f894e2dc48a305b31b603cd52db"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        "awai.fin-draft/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "name": "banking"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sent?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "name": "validation"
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
                    "name": "level"
                  },
                  {
                    "$edn": "kw",
                    "name": "l1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rule"
                  },
                  "kotoba.swift.iso20022/validate-iso20022"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "pass"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "level"
                  },
                  {
                    "$edn": "kw",
                    "name": "l1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rule"
                  },
                  "parse-xml(xml->str doc) = doc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "pass"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "level"
                  },
                  {
                    "$edn": "kw",
                    "name": "l1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rule"
                  },
                  "validate-iso20022 of the parsed wire"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "pass"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "produced-by"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "profile"
              },
              "awai-banking-ops"
            ],
            [
              {
                "$edn": "kw",
                "name": "library"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "repo"
                    },
                    "kotoba-lang/kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "paths"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "lib/kotoba.swift"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha"
                    },
                    "2e3b9ef25f06ef98924daa450c36da1b7c712189"
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "message"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "standard"
              },
              "iso20022"
            ],
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              "pacs.008.001.08"
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "7acf1e9d92c1f9115b9cc40b4f7c68c1ba2c84f7bceef90bc6f2d0e271a7bf48"
            ]
          ]
        }
      ]
    ]
  }
] as const;
