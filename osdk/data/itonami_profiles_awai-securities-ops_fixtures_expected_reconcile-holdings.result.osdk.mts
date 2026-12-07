// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
  "sourceSha256": "7f22e76de05843fe0f59a6357d20ea00530e4cbf7fc0291266ee5e8f4c70aff6",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedReconcileHoldingsResultRecord",
  "ExpectedReconcileHoldingsResultSourcesItem",
  "ExpectedReconcileHoldingsResultLinesItem"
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
    "ednKey": ":holder",
    "keyKind": "keyword",
    "localName": "holder",
    "osdkProperty": "holder",
    "occurrences": 4
  },
  {
    "ednKey": ":isin",
    "keyKind": "keyword",
    "localName": "isin",
    "osdkProperty": "isin",
    "occurrences": 4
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
    "ednKey": ":lines",
    "keyKind": "keyword",
    "localName": "lines",
    "osdkProperty": "lines",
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
    "occurrences": 4
  },
  {
    "ednKey": ":safekeeping-account",
    "keyKind": "keyword",
    "localName": "safekeeping-account",
    "osdkProperty": "safekeepingAccount",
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
    "ednKey": ":statement",
    "keyKind": "keyword",
    "localName": "statement",
    "osdkProperty": "statement",
    "occurrences": 5
  },
  {
    "ednKey": ":statement-date",
    "keyKind": "keyword",
    "localName": "statement-date",
    "osdkProperty": "statementDate",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedReconcileHoldingsResultRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#root",
      "openPoints": "[\"L2 (market practice such as SMPG or a CSD's rules) not checked: ADR 0042 O3 is pending.\",\"L3 (acceptance by the holder's custodian or CSD) not checked: ADR 0042 O5 is pending.\",\"Not sent. The account holder reviews the draft and sends it through their own custodian.\"]",
      "statement": "{\":message\":\"semt.002.001.10\",\":body-sha256\":\"0c0bbf35ed04099b293ad45b7a48d10d02165e2c2aed3ad24ebd4bd3472f17d1\",\":statement-date\":\"2026-11-20\",\":safekeeping-account\":\"SAFE-0001\"}",
      "requestId": "reconcile-holdings",
      "sources": "[{\":request-sha256\":\"24d4d9f496428962d9af3ea29b1c1df6b916675d4fad4d3dc5eccd36557c853b\"}]",
      "lines": "[{\":isin\":\"DE0007164600\",\":statement\":null,\":holder\":\"10\",\":result\":\":missing-in-statement\"},{\":isin\":\"GB0002634946\",\":statement\":\"50\",\":holder\":null,\":result\":\":missing-in-positions\"},{\":isin\":\"JP3633400001\",\":statement\":\"-2.5\",\":holder\":\"-3\",\":result\":\":quantity-differs\"},{\":isin\":\"US0378331005\",\":statement\":\"100\",\":holder\":\"100\",\":result\":\":match\"}]",
      "kind": "awai.fin-reconciliation/1",
      "domain": ":securities",
      "sent": false,
      "producedBy": "{\":profile\":\"awai-securities-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.swift\",\"lib/kotoba.securities\"],\":sha\":\"4e7fc2b8e2d46944ea6bb0047c5897a312b64ac0\"}}"
    }
  },
  {
    "objectApiName": "ExpectedReconcileHoldingsResultSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:sources[0]",
      "requestSha256": "24d4d9f496428962d9af3ea29b1c1df6b916675d4fad4d3dc5eccd36557c853b"
    }
  },
  {
    "objectApiName": "ExpectedReconcileHoldingsResultLinesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[0]",
      "isin": "DE0007164600",
      "statement": "",
      "holder": "10",
      "result": ":missing-in-statement"
    }
  },
  {
    "objectApiName": "ExpectedReconcileHoldingsResultLinesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[1]",
      "isin": "GB0002634946",
      "statement": "50",
      "holder": "",
      "result": ":missing-in-positions"
    }
  },
  {
    "objectApiName": "ExpectedReconcileHoldingsResultLinesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[2]",
      "isin": "JP3633400001",
      "statement": "-2.5",
      "holder": "-3",
      "result": ":quantity-differs"
    }
  },
  {
    "objectApiName": "ExpectedReconcileHoldingsResultLinesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/reconcile-holdings.result.edn#:lines[3]",
      "isin": "US0378331005",
      "statement": "100",
      "holder": "100",
      "result": ":match"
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
          "name": "statement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "message"
              },
              "semt.002.001.10"
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "0c0bbf35ed04099b293ad45b7a48d10d02165e2c2aed3ad24ebd4bd3472f17d1"
            ],
            [
              {
                "$edn": "kw",
                "name": "statement-date"
              },
              "2026-11-20"
            ],
            [
              {
                "$edn": "kw",
                "name": "safekeeping-account"
              },
              "SAFE-0001"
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
        "reconcile-holdings"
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
                  "24d4d9f496428962d9af3ea29b1c1df6b916675d4fad4d3dc5eccd36557c853b"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "lines"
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
                    "name": "isin"
                  },
                  "DE0007164600"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "statement"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "holder"
                  },
                  "10"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "missing-in-statement"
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
                    "name": "isin"
                  },
                  "GB0002634946"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "statement"
                  },
                  "50"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "holder"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "missing-in-positions"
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
                    "name": "isin"
                  },
                  "JP3633400001"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "statement"
                  },
                  "-2.5"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "holder"
                  },
                  "-3"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "quantity-differs"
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
                    "name": "isin"
                  },
                  "US0378331005"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "statement"
                  },
                  "100"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "holder"
                  },
                  "100"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "match"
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
