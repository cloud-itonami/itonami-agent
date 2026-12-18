// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
  "sourceSha256": "51c610b1cb94a724cfda8e676d3146c6360a6b6477c4b220b48a6be49e572a2e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedReconcileSettlementMtDiffResultRecord",
  "ExpectedReconcileSettlementMtDiffResultSourcesItem",
  "ExpectedReconcileSettlementMtDiffResultConfirmationsItem",
  "ExpectedReconcileSettlementMtDiffResultMessagesItem",
  "ExpectedReconcileSettlementMtDiffResultStatusItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":body-sha256",
    "keyKind": "keyword",
    "localName": "body-sha256",
    "osdkProperty": "bodySha256",
    "occurrences": 2
  },
  {
    "ednKey": ":confirmations",
    "keyKind": "keyword",
    "localName": "confirmations",
    "osdkProperty": "confirmations",
    "occurrences": 1
  },
  {
    "ednKey": ":confirmed",
    "keyKind": "keyword",
    "localName": "confirmed",
    "osdkProperty": "confirmed",
    "occurrences": 1
  },
  {
    "ednKey": ":differences",
    "keyKind": "keyword",
    "localName": "differences",
    "osdkProperty": "differences",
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
    "ednKey": ":effective-settlement-date",
    "keyKind": "keyword",
    "localName": "effective-settlement-date",
    "osdkProperty": "effectiveSettlementDate",
    "occurrences": 1
  },
  {
    "ednKey": ":field",
    "keyKind": "keyword",
    "localName": "field",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": ":instructed",
    "keyKind": "keyword",
    "localName": "instructed",
    "osdkProperty": "instructed",
    "occurrences": 1
  },
  {
    "ednKey": ":instruction-tx-id",
    "keyKind": "keyword",
    "localName": "instruction-tx-id",
    "osdkProperty": "instructionTxId",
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
    "ednKey": ":library",
    "keyKind": "keyword",
    "localName": "library",
    "osdkProperty": "library",
    "occurrences": 1
  },
  {
    "ednKey": ":matching",
    "keyKind": "keyword",
    "localName": "matching",
    "osdkProperty": "matching",
    "occurrences": 1
  },
  {
    "ednKey": ":message",
    "keyKind": "keyword",
    "localName": "message",
    "osdkProperty": "message",
    "occurrences": 4
  },
  {
    "ednKey": ":messages",
    "keyKind": "keyword",
    "localName": "messages",
    "osdkProperty": "messages",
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
    "ednKey": ":refers-to-instruction?",
    "keyKind": "keyword",
    "localName": "refers-to-instruction?",
    "osdkProperty": "refersToInstruction",
    "occurrences": 2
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
    "ednKey": ":sent?",
    "keyKind": "keyword",
    "localName": "sent?",
    "osdkProperty": "sent",
    "occurrences": 1
  },
  {
    "ednKey": ":settled?",
    "keyKind": "keyword",
    "localName": "settled?",
    "osdkProperty": "settled",
    "occurrences": 1
  },
  {
    "ednKey": ":settlement",
    "keyKind": "keyword",
    "localName": "settlement",
    "osdkProperty": "settlement",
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
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedReconcileSettlementMtDiffResultRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#root",
      "openPoints": "[\"L2 (market practice such as SMPG or a CSD's rules) not checked: ADR 0042 O3 is pending.\",\"L3 (acceptance by the holder's custodian or CSD) not checked: ADR 0042 O5 is pending.\",\"Not sent. The account holder reviews the draft and sends it through their own custodian.\"]",
      "settled": false,
      "instructionTxId": "AWAI-SEC-0001",
      "requestId": "reconcile-settlement-mt-diff",
      "sources": "[{\":request-sha256\":\"46fa105f6058ba9d0bfb1f67b0a96b59d88f9fd6281da8fa184560fc79deee16\"}]",
      "confirmations": "[{\":message\":\"MT545\",\":effective-settlement-date\":\"2026-11-20\",\":differences\":[{\":field\":\":quantity\",\":instructed\":\"100\",\":confirmed\":\"90\"}]}]",
      "messages": "[{\":message\":\"MT545\",\":body-sha256\":\"c146adfccbc8897a5f3c3fd45bb993583b86a0b9696a42e0c85fbf8a4d910a2f\",\":refers-to-instruction?\":true},{\":message\":\"MT548\",\":body-sha256\":\"a5478aa8ff1e0735e4236172ee3995d4ae3645eeab60a2a8caea436cf1d96874\",\":refers-to-instruction?\":true}]",
      "status": "[{\":message\":\"MT548\",\":status\":{\":matching\":\":matched\",\":settlement\":\":pending\"}}]",
      "kind": "awai.fin-reconciliation/1",
      "domain": ":securities",
      "sent": false,
      "producedBy": "{\":profile\":\"awai-securities-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.swift\",\"lib/kotoba.securities\"],\":sha\":\"4e7fc2b8e2d46944ea6bb0047c5897a312b64ac0\"}}"
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementMtDiffResultSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:sources[0]",
      "requestSha256": "46fa105f6058ba9d0bfb1f67b0a96b59d88f9fd6281da8fa184560fc79deee16"
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementMtDiffResultConfirmationsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:confirmations[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:confirmations[0]",
      "message": "MT545",
      "effectiveSettlementDate": "2026-11-20",
      "differences": "[{\":field\":\":quantity\",\":instructed\":\"100\",\":confirmed\":\"90\"}]"
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementMtDiffResultMessagesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:messages[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:messages[0]",
      "message": "MT545",
      "bodySha256": "c146adfccbc8897a5f3c3fd45bb993583b86a0b9696a42e0c85fbf8a4d910a2f",
      "refersToInstruction": true
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementMtDiffResultMessagesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:messages[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:messages[1]",
      "message": "MT548",
      "bodySha256": "a5478aa8ff1e0735e4236172ee3995d4ae3645eeab60a2a8caea436cf1d96874",
      "refersToInstruction": true
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementMtDiffResultStatusItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:status[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-mt-diff.result.edn#:status[0]",
      "message": "MT548",
      "status": "{\":matching\":\":matched\",\":settlement\":\":pending\"}"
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
            "L2 (market practice such as SMPG or a CSD's rules) not checked: ADR 0042 O3 is pending.",
            "L3 (acceptance by the holder's custodian or CSD) not checked: ADR 0042 O5 is pending.",
            "Not sent. The account holder reviews the draft and sends it through their own custodian."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "settled?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "name": "instruction-tx-id"
        },
        "AWAI-SEC-0001"
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "reconcile-settlement-mt-diff"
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
                  "46fa105f6058ba9d0bfb1f67b0a96b59d88f9fd6281da8fa184560fc79deee16"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "confirmations"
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
                    "name": "message"
                  },
                  "MT545"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effective-settlement-date"
                  },
                  "2026-11-20"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "differences"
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
                              "name": "field"
                            },
                            {
                              "$edn": "kw",
                              "name": "quantity"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "instructed"
                            },
                            "100"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "confirmed"
                            },
                            "90"
                          ]
                        ]
                      }
                    ]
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
          "name": "messages"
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
                    "name": "message"
                  },
                  "MT545"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body-sha256"
                  },
                  "c146adfccbc8897a5f3c3fd45bb993583b86a0b9696a42e0c85fbf8a4d910a2f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "refers-to-instruction?"
                  },
                  true
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "message"
                  },
                  "MT548"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body-sha256"
                  },
                  "a5478aa8ff1e0735e4236172ee3995d4ae3645eeab60a2a8caea436cf1d96874"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "refers-to-instruction?"
                  },
                  true
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "status"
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
                    "name": "message"
                  },
                  "MT548"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "matching"
                        },
                        {
                          "$edn": "kw",
                          "name": "matched"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "settlement"
                        },
                        {
                          "$edn": "kw",
                          "name": "pending"
                        }
                      ]
                    ]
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
          "name": "kind"
        },
        "awai.fin-reconciliation/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "name": "securities"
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
              "awai-securities-ops"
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
                        "lib/kotoba.swift",
                        "lib/kotoba.securities"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha"
                    },
                    "4e7fc2b8e2d46944ea6bb0047c5897a312b64ac0"
                  ]
                ]
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
