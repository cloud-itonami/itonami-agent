// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn",
  "sourceSha256": "b09b91665ac014ef8b8b3e98faf81b66799a880860e49ee438223962a60a1e60",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedMt103UsdDraftRecord",
  "ExpectedMt103UsdDraftSourcesItem",
  "ExpectedMt103UsdDraftValidationItem"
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
    "occurrences": 2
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
    "occurrences": 2
  },
  {
    "ednKey": ":rule",
    "keyKind": "keyword",
    "localName": "rule",
    "osdkProperty": "rule",
    "occurrences": 2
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
    "objectApiName": "ExpectedMt103UsdDraftRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#root",
      "openPoints": "[\"L2 (usage guidelines such as CBPR+) not checked: ADR 0042 O3 is pending.\",\"L3 (acceptance by the holder's bank) not checked: ADR 0042 O5 is pending.\",\"Not sent. The account holder reviews the draft and sends it through their own bank.\",\"MT103 is drafted for reading and for comparison with pacs.008 only; do not send a new cross-border MT103 (ADR 0042 D1).\"]",
      "requestId": "mt103-usd",
      "sources": "[{\":request-sha256\":\"9b21f0cb96ff116c0272e9ba3669abd39dc34139a0f04ed70db0da3a3b95a331\"}]",
      "kind": "awai.fin-draft/1",
      "domain": ":banking",
      "sent": false,
      "validation": "[{\":level\":\":l1\",\":rule\":\"kotoba.swift/validate-mt\",\":result\":\":pass\"},{\":level\":\":l1\",\":rule\":\"validate-mt of the parsed wire\",\":result\":\":pass\"}]",
      "producedBy": "{\":profile\":\"awai-banking-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.swift\"],\":sha\":\"2e3b9ef25f06ef98924daa450c36da1b7c712189\"}}",
      "message": "{\":standard\":\"swift-mt\",\":id\":\"MT103\",\":body-sha256\":\"c742c5fa638944a1b01d7e6470d0e07cac80f4112e5464558eda96a0a221ea10\"}"
    }
  },
  {
    "objectApiName": "ExpectedMt103UsdDraftSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#:sources[0]",
      "requestSha256": "9b21f0cb96ff116c0272e9ba3669abd39dc34139a0f04ed70db0da3a3b95a331"
    }
  },
  {
    "objectApiName": "ExpectedMt103UsdDraftValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#:validation[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#:validation[0]",
      "level": ":l1",
      "rule": "kotoba.swift/validate-mt",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedMt103UsdDraftValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#:validation[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/expected/mt103-usd.draft.edn#:validation[1]",
      "level": ":l1",
      "rule": "validate-mt of the parsed wire",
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
            "Not sent. The account holder reviews the draft and sends it through their own bank.",
            "MT103 is drafted for reading and for comparison with pacs.008 only; do not send a new cross-border MT103 (ADR 0042 D1)."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "mt103-usd"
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
                  "9b21f0cb96ff116c0272e9ba3669abd39dc34139a0f04ed70db0da3a3b95a331"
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
                  "kotoba.swift/validate-mt"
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
                  "validate-mt of the parsed wire"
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
              "swift-mt"
            ],
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              "MT103"
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "c742c5fa638944a1b01d7e6470d0e07cac80f4112e5464558eda96a0a221ea10"
            ]
          ]
        }
      ]
    ]
  }
] as const;
