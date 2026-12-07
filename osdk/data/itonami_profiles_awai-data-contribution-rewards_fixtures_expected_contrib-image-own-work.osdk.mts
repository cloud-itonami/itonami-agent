// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-image-own-work.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-image-own-work.edn",
  "sourceSha256": "c2f948ea5cacd7b514e3deb22ebfa8444cd8faadb8a011033c86099146dc004d",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedContribImageOwnWorkRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":allocations",
    "keyKind": "keyword",
    "localName": "allocations",
    "osdkProperty": "allocations",
    "occurrences": 1
  },
  {
    "ednKey": ":calculator",
    "keyKind": "keyword",
    "localName": "calculator",
    "osdkProperty": "calculator",
    "occurrences": 1
  },
  {
    "ednKey": ":contribution/id",
    "keyKind": "keyword",
    "namespace": "contribution",
    "localName": "id",
    "osdkProperty": "contributionId",
    "occurrences": 1
  },
  {
    "ednKey": ":distributed-units",
    "keyKind": "keyword",
    "localName": "distributed-units",
    "osdkProperty": "distributedUnits",
    "occurrences": 1
  },
  {
    "ednKey": ":epoch/id",
    "keyKind": "keyword",
    "namespace": "epoch",
    "localName": "id",
    "osdkProperty": "epochId",
    "occurrences": 2
  },
  {
    "ednKey": ":epoch/pool-units",
    "keyKind": "keyword",
    "namespace": "epoch",
    "localName": "pool-units",
    "osdkProperty": "epochPoolUnits",
    "occurrences": 1
  },
  {
    "ednKey": ":error",
    "keyKind": "keyword",
    "localName": "error",
    "osdkProperty": "error",
    "occurrences": 1
  },
  {
    "ednKey": ":fn",
    "keyKind": "keyword",
    "localName": "fn",
    "osdkProperty": "fn",
    "occurrences": 1
  },
  {
    "ednKey": ":ok?",
    "keyKind": "keyword",
    "localName": "ok?",
    "osdkProperty": "ok",
    "occurrences": 3
  },
  {
    "ednKey": ":open-points",
    "keyKind": "keyword",
    "localName": "open-points",
    "osdkProperty": "openPoints",
    "occurrences": 2
  },
  {
    "ednKey": ":outcome",
    "keyKind": "keyword",
    "localName": "outcome",
    "osdkProperty": "outcome",
    "occurrences": 1
  },
  {
    "ednKey": ":payout?",
    "keyKind": "keyword",
    "localName": "payout?",
    "osdkProperty": "payout",
    "occurrences": 2
  },
  {
    "ednKey": ":pool-units",
    "keyKind": "keyword",
    "localName": "pool-units",
    "osdkProperty": "poolUnits",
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
    "ednKey": ":request",
    "keyKind": "keyword",
    "localName": "request",
    "osdkProperty": "request",
    "occurrences": 1
  },
  {
    "ednKey": ":request/id",
    "keyKind": "keyword",
    "namespace": "request",
    "localName": "id",
    "osdkProperty": "requestId",
    "occurrences": 2
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 1
  },
  {
    "ednKey": ":reviews",
    "keyKind": "keyword",
    "localName": "reviews",
    "osdkProperty": "reviews",
    "occurrences": 1
  },
  {
    "ednKey": ":rights",
    "keyKind": "keyword",
    "localName": "rights",
    "osdkProperty": "rights",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 2
  },
  {
    "ednKey": ":sha",
    "keyKind": "keyword",
    "localName": "sha",
    "osdkProperty": "sha",
    "occurrences": 1
  },
  {
    "ednKey": ":stage",
    "keyKind": "keyword",
    "localName": "stage",
    "osdkProperty": "stage",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 2
  },
  {
    "ednKey": ":training/asset-did",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "asset-did",
    "osdkProperty": "trainingAssetDid",
    "occurrences": 2
  },
  {
    "ednKey": ":training/asset-type",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "asset-type",
    "osdkProperty": "trainingAssetType",
    "occurrences": 2
  },
  {
    "ednKey": ":training/contribution-id",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "contribution-id",
    "osdkProperty": "trainingContributionId",
    "occurrences": 4
  },
  {
    "ednKey": ":training/contributor-did",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "contributor-did",
    "osdkProperty": "trainingContributorDid",
    "occurrences": 4
  },
  {
    "ednKey": ":training/epoch-id",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "epoch-id",
    "osdkProperty": "trainingEpochId",
    "occurrences": 2
  },
  {
    "ednKey": ":training/human-id",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "human-id",
    "osdkProperty": "trainingHumanId",
    "occurrences": 4
  },
  {
    "ednKey": ":training/quality-bps",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "quality-bps",
    "osdkProperty": "trainingQualityBps",
    "occurrences": 2
  },
  {
    "ednKey": ":training/share-bps",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "share-bps",
    "osdkProperty": "trainingShareBps",
    "occurrences": 4
  },
  {
    "ednKey": ":training/unique-tokens",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "unique-tokens",
    "osdkProperty": "trainingUniqueTokens",
    "occurrences": 2
  },
  {
    "ednKey": ":training/usage-bps",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "usage-bps",
    "osdkProperty": "trainingUsageBps",
    "occurrences": 2
  },
  {
    "ednKey": ":training/yata-units",
    "keyKind": "keyword",
    "namespace": "training",
    "localName": "yata-units",
    "osdkProperty": "trainingYataUnits",
    "occurrences": 2
  },
  {
    "ednKey": ":unallocated-units",
    "keyKind": "keyword",
    "localName": "unallocated-units",
    "osdkProperty": "unallocatedUnits",
    "occurrences": 1
  },
  {
    "ednKey": ":use",
    "keyKind": "keyword",
    "localName": "use",
    "osdkProperty": "use",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedContribImageOwnWorkRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-image-own-work.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-image-own-work.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-image-own-work.edn#root",
      "outcome": ":requested",
      "rights": "{\":ok?\":true,\":status\":\":rights-recorded\"}",
      "use": "{\":ok?\":true,\":status\":\":training-use-verified\"}",
      "request": "{\":open-points\":[\"Test stage only: the calculation is the pinned contract run on this host. cloud-murakumo-api has no training-reward route in production.\",\"No payout: production payout stays disabled (ADR-261016).\",\"Legal questions in ADR-261118 are open; this result does not establish that a reward may be paid.\"],\":schema\":\"awai.training-reward-request/1\",\":contribution/id\":\"contrib-image-own-work\",\":request/id\":\"contrib-image-own-work\",\":payout?\":false,\":epoch/id\":\"test-epoch-1\",\":reviews\":[{\":training/epoch-id\":\"test-epoch-1\",\":training/asset-type\":\"dataset\",\":training/contribution-id\":\"contrib-image-own-work\",\":training/unique-tokens\":1200,\":training/asset-did\":null,\":training/contributor-did\":\"did:web:contributor-1.example\",\":training/quality-bps\":8000,\":training/usage-bps\":5000,\":training/human-id\":\"test-human-1\",\":training/share-bps\":7500},{\":training/epoch-id\":\"test-epoch-1\",\":training/asset-type\":\"dataset\",\":training/contribution-id\":\"contrib-image-own-work\",\":training/unique-tokens\":1200,\":training/asset-did\":null,\":training/contributor-did\":\"did:web:contributor-2.example\",\":training/quality-bps\":8000,\":training/usage-bps\":5000,\":training/human-id\":\"test-human-2\",\":training/share-bps\":2500}],\":epoch/pool-units\":\"1000000\",\":calculator\":{\":repo\":\"network-awai/cloud-murakumo-api\",\":sha\":\"62715161e9b2a42a311df0551c0ca6807519240b\",\":stage\":\":test\",\":fn\":\"local-murakumo.training-economy/allocate-pool\"}}",
      "result": "{\":ok?\":true,\":open-points\":[\"Test stage only: the calculation is the pinned contract run on this host. cloud-murakumo-api has no training-reward route in production.\",\"No payout: production payout stays disabled (ADR-261016).\",\"Legal questions in ADR-261118 are open; this result does not establish that a reward may be paid.\"],\":schema\":\"awai.training-reward-result/1\",\":request/id\":\"contrib-image-own-work\",\":payout?\":false,\":epoch/id\":\"test-epoch-1\",\":distributed-units\":\"1000000\",\":pool-units\":\"1000000\",\":unallocated-units\":\"0\",\":allocations\":[{\":training/human-id\":\"test-human-1\",\":training/contributor-did\":\"did:web:contributor-1.example\",\":training/contribution-id\":\"contrib-image-own-work\",\":training/share-bps\":7500,\":training/yata-units\":\"750000\"},{\":training/human-id\":\"test-human-2\",\":training/contributor-did\":\"did:web:contributor-2.example\",\":training/contribution-id\":\"contrib-image-own-work\",\":training/share-bps\":2500,\":training/yata-units\":\"250000\"}],\":error\":null}"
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
          "name": "outcome"
        },
        {
          "$edn": "kw",
          "name": "requested"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "rights"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "ok?"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "rights-recorded"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "use"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "ok?"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "training-use-verified"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "request"
        },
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
                  "Test stage only: the calculation is the pinned contract run on this host. cloud-murakumo-api has no training-reward route in production.",
                  "No payout: production payout stays disabled (ADR-261016).",
                  "Legal questions in ADR-261118 are open; this result does not establish that a reward may be paid."
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "schema"
              },
              "awai.training-reward-request/1"
            ],
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "id"
              },
              "contrib-image-own-work"
            ],
            [
              {
                "$edn": "kw",
                "ns": "request",
                "name": "id"
              },
              "contrib-image-own-work"
            ],
            [
              {
                "$edn": "kw",
                "name": "payout?"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "ns": "epoch",
                "name": "id"
              },
              "test-epoch-1"
            ],
            [
              {
                "$edn": "kw",
                "name": "reviews"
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
                          "name": "epoch-id",
                          "ns": "training"
                        },
                        "test-epoch-1"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "asset-type",
                          "ns": "training"
                        },
                        "dataset"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contribution-id",
                          "ns": "training"
                        },
                        "contrib-image-own-work"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unique-tokens",
                          "ns": "training"
                        },
                        1200
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "asset-did",
                          "ns": "training"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contributor-did",
                          "ns": "training"
                        },
                        "did:web:contributor-1.example"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "quality-bps",
                          "ns": "training"
                        },
                        8000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "usage-bps",
                          "ns": "training"
                        },
                        5000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "human-id",
                          "ns": "training"
                        },
                        "test-human-1"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "share-bps",
                          "ns": "training"
                        },
                        7500
                      ]
                    ],
                    "defaultNs": "training"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "epoch-id",
                          "ns": "training"
                        },
                        "test-epoch-1"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "asset-type",
                          "ns": "training"
                        },
                        "dataset"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contribution-id",
                          "ns": "training"
                        },
                        "contrib-image-own-work"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unique-tokens",
                          "ns": "training"
                        },
                        1200
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "asset-did",
                          "ns": "training"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contributor-did",
                          "ns": "training"
                        },
                        "did:web:contributor-2.example"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "quality-bps",
                          "ns": "training"
                        },
                        8000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "usage-bps",
                          "ns": "training"
                        },
                        5000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "human-id",
                          "ns": "training"
                        },
                        "test-human-2"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "share-bps",
                          "ns": "training"
                        },
                        2500
                      ]
                    ],
                    "defaultNs": "training"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "epoch",
                "name": "pool-units"
              },
              "1000000"
            ],
            [
              {
                "$edn": "kw",
                "name": "calculator"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "repo"
                    },
                    "network-awai/cloud-murakumo-api"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha"
                    },
                    "62715161e9b2a42a311df0551c0ca6807519240b"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "stage"
                    },
                    {
                      "$edn": "kw",
                      "name": "test"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fn"
                    },
                    "local-murakumo.training-economy/allocate-pool"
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
          "name": "result"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "ok?"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "open-points"
              },
              {
                "$edn": "vec",
                "items": [
                  "Test stage only: the calculation is the pinned contract run on this host. cloud-murakumo-api has no training-reward route in production.",
                  "No payout: production payout stays disabled (ADR-261016).",
                  "Legal questions in ADR-261118 are open; this result does not establish that a reward may be paid."
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "schema"
              },
              "awai.training-reward-result/1"
            ],
            [
              {
                "$edn": "kw",
                "ns": "request",
                "name": "id"
              },
              "contrib-image-own-work"
            ],
            [
              {
                "$edn": "kw",
                "name": "payout?"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "ns": "epoch",
                "name": "id"
              },
              "test-epoch-1"
            ],
            [
              {
                "$edn": "kw",
                "name": "distributed-units"
              },
              "1000000"
            ],
            [
              {
                "$edn": "kw",
                "name": "pool-units"
              },
              "1000000"
            ],
            [
              {
                "$edn": "kw",
                "name": "unallocated-units"
              },
              "0"
            ],
            [
              {
                "$edn": "kw",
                "name": "allocations"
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
                          "name": "human-id",
                          "ns": "training"
                        },
                        "test-human-1"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contributor-did",
                          "ns": "training"
                        },
                        "did:web:contributor-1.example"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contribution-id",
                          "ns": "training"
                        },
                        "contrib-image-own-work"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "share-bps",
                          "ns": "training"
                        },
                        7500
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "yata-units",
                          "ns": "training"
                        },
                        "750000"
                      ]
                    ],
                    "defaultNs": "training"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "human-id",
                          "ns": "training"
                        },
                        "test-human-2"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contributor-did",
                          "ns": "training"
                        },
                        "did:web:contributor-2.example"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "contribution-id",
                          "ns": "training"
                        },
                        "contrib-image-own-work"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "share-bps",
                          "ns": "training"
                        },
                        2500
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "yata-units",
                          "ns": "training"
                        },
                        "250000"
                      ]
                    ],
                    "defaultNs": "training"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "error"
              },
              null
            ]
          ]
        }
      ]
    ]
  }
] as const;
