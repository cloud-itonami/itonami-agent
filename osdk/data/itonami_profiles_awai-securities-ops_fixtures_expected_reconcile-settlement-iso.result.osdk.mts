// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
  "sourceSha256": "f65c5545db87ece3a87d9b34e5fd165b6d743cd2d7c6f2a28b666c429117830c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedReconcileSettlementIsoResultRecord",
  "ExpectedReconcileSettlementIsoResultSourcesItem",
  "ExpectedReconcileSettlementIsoResultConfirmationsItem",
  "ExpectedReconcileSettlementIsoResultMessagesItem",
  "ExpectedReconcileSettlementIsoResultStatusItem"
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
    "ednKey": ":processing",
    "keyKind": "keyword",
    "localName": "processing",
    "osdkProperty": "processing",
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
    "objectApiName": "ExpectedReconcileSettlementIsoResultRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#root",
      "openPoints": "[\"L2 (market practice such as SMPG or a CSD's rules) not checked: ADR 0042 O3 is pending.\",\"L3 (acceptance by the holder's custodian or CSD) not checked: ADR 0042 O5 is pending.\",\"Not sent. The account holder reviews the draft and sends it through their own custodian.\"]",
      "settled": true,
      "instructionTxId": "AWAI-SEC-0001",
      "requestId": "reconcile-settlement-iso",
      "sources": "[{\":request-sha256\":\"58b8179e03e4fad1a48739b553dbcab731d9f8994202105713e0437e7983b3c2\"}]",
      "confirmations": "[{\":message\":\"sese.025.001.09\",\":effective-settlement-date\":\"2026-11-20\",\":differences\":[]}]",
      "messages": "[{\":message\":\"sese.025.001.09\",\":body-sha256\":\"6284a9c1000cd24646f1d1add8d595f5a6f6d1348fe5f7d0907897ca49ee1d5c\",\":refers-to-instruction?\":true},{\":message\":\"sese.024.001.10\",\":body-sha256\":\"e3945ceb3aca0ffb448ffbd923ebcabc0a88df835b786d03522345025bfaeb83\",\":refers-to-instruction?\":true}]",
      "status": "[{\":message\":\"sese.024.001.10\",\":status\":{\":processing\":\":acknowledged\",\":matching\":\":matched\"}}]",
      "kind": "awai.fin-reconciliation/1",
      "domain": ":securities",
      "sent": false,
      "producedBy": "{\":profile\":\"awai-securities-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.swift\",\"lib/kotoba.securities\"],\":sha\":\"4e7fc2b8e2d46944ea6bb0047c5897a312b64ac0\"}}"
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementIsoResultSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:sources[0]",
      "requestSha256": "58b8179e03e4fad1a48739b553dbcab731d9f8994202105713e0437e7983b3c2"
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementIsoResultConfirmationsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:confirmations[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:confirmations[0]",
      "message": "sese.025.001.09",
      "effectiveSettlementDate": "2026-11-20",
      "differences": "[]"
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementIsoResultMessagesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:messages[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:messages[0]",
      "message": "sese.025.001.09",
      "bodySha256": "6284a9c1000cd24646f1d1add8d595f5a6f6d1348fe5f7d0907897ca49ee1d5c",
      "refersToInstruction": true
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementIsoResultMessagesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:messages[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:messages[1]",
      "message": "sese.024.001.10",
      "bodySha256": "e3945ceb3aca0ffb448ffbd923ebcabc0a88df835b786d03522345025bfaeb83",
      "refersToInstruction": true
    }
  },
  {
    "objectApiName": "ExpectedReconcileSettlementIsoResultStatusItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:status[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-settlement-iso.result.edn#:status[0]",
      "message": "sese.024.001.10",
      "status": "{\":processing\":\":acknowledged\",\":matching\":\":matched\"}"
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
        true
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
        "reconcile-settlement-iso"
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
                  "58b8179e03e4fad1a48739b553dbcab731d9f8994202105713e0437e7983b3c2"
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
                  "sese.025.001.09"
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
                    "items": []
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
                  "sese.025.001.09"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body-sha256"
                  },
                  "6284a9c1000cd24646f1d1add8d595f5a6f6d1348fe5f7d0907897ca49ee1d5c"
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
                  "sese.024.001.10"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body-sha256"
                  },
                  "e3945ceb3aca0ffb448ffbd923ebcabc0a88df835b786d03522345025bfaeb83"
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
                  "sese.024.001.10"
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
                          "name": "processing"
                        },
                        {
                          "$edn": "kw",
                          "name": "acknowledged"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "matching"
                        },
                        {
                          "$edn": "kw",
                          "name": "matched"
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
