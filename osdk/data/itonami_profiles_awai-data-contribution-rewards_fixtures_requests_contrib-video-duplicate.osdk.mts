// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-video-duplicate.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-video-duplicate.edn",
  "sourceSha256": "b796982b9410ae76dc6054cc7fca0b153646c6655e1f0c6f667ce40e9959eab8",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsContribVideoDuplicateRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":consent/version",
    "keyKind": "keyword",
    "namespace": "consent",
    "localName": "version",
    "osdkProperty": "consentVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":contribution",
    "keyKind": "keyword",
    "localName": "contribution",
    "osdkProperty": "contribution",
    "occurrences": 1
  },
  {
    "ednKey": ":contribution/content-cid",
    "keyKind": "keyword",
    "namespace": "contribution",
    "localName": "content-cid",
    "osdkProperty": "contributionContentCid",
    "occurrences": 1
  },
  {
    "ednKey": ":contribution/content-sha256",
    "keyKind": "keyword",
    "namespace": "contribution",
    "localName": "content-sha256",
    "osdkProperty": "contributionContentSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":contribution/contributors",
    "keyKind": "keyword",
    "namespace": "contribution",
    "localName": "contributors",
    "osdkProperty": "contributionContributors",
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
    "ednKey": ":contribution/media-kind",
    "keyKind": "keyword",
    "namespace": "contribution",
    "localName": "media-kind",
    "osdkProperty": "contributionMediaKind",
    "occurrences": 1
  },
  {
    "ednKey": ":contribution/schema",
    "keyKind": "keyword",
    "namespace": "contribution",
    "localName": "schema",
    "osdkProperty": "contributionSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":contributor/did",
    "keyKind": "keyword",
    "namespace": "contributor",
    "localName": "did",
    "osdkProperty": "contributorDid",
    "occurrences": 2
  },
  {
    "ednKey": ":contributor/human-id",
    "keyKind": "keyword",
    "namespace": "contributor",
    "localName": "human-id",
    "osdkProperty": "contributorHumanId",
    "occurrences": 2
  },
  {
    "ednKey": ":contributor/share-bps",
    "keyKind": "keyword",
    "namespace": "contributor",
    "localName": "share-bps",
    "osdkProperty": "contributorShareBps",
    "occurrences": 2
  },
  {
    "ednKey": ":epoch",
    "keyKind": "keyword",
    "localName": "epoch",
    "osdkProperty": "epoch",
    "occurrences": 1
  },
  {
    "ednKey": ":fixture/known-content",
    "keyKind": "keyword",
    "namespace": "fixture",
    "localName": "known-content",
    "osdkProperty": "fixtureKnownContent",
    "occurrences": 1
  },
  {
    "ednKey": ":pool-units",
    "keyKind": "keyword",
    "localName": "pool-units",
    "osdkProperty": "poolUnits",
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
    "ednKey": ":rights/basis",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "basis",
    "osdkProperty": "rightsBasis",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/depicted-person-consent-cids",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "depicted-person-consent-cids",
    "osdkProperty": "rightsDepictedPersonConsentCids",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/depicted-persons",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "depicted-persons",
    "osdkProperty": "rightsDepictedPersons",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/license",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "license",
    "osdkProperty": "rightsLicense",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/personal-data?",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "personal-data?",
    "osdkProperty": "rightsPersonalData",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/sensitive-data?",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "sensitive-data?",
    "osdkProperty": "rightsSensitiveData",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/statement-cid",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "statement-cid",
    "osdkProperty": "rightsStatementCid",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/statement-readback-verified?",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "statement-readback-verified?",
    "osdkProperty": "rightsStatementReadbackVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":rights/statement-sha256",
    "keyKind": "keyword",
    "namespace": "rights",
    "localName": "statement-sha256",
    "osdkProperty": "rightsStatementSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":training-use",
    "keyKind": "keyword",
    "localName": "training-use",
    "osdkProperty": "trainingUse",
    "occurrences": 1
  },
  {
    "ednKey": ":use/contribution-id",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "contribution-id",
    "osdkProperty": "useContributionId",
    "occurrences": 1
  },
  {
    "ednKey": ":use/epoch-id",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "epoch-id",
    "osdkProperty": "useEpochId",
    "occurrences": 1
  },
  {
    "ednKey": ":use/epoch-started-at",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "epoch-started-at",
    "osdkProperty": "useEpochStartedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":use/quality-bps",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "quality-bps",
    "osdkProperty": "useQualityBps",
    "occurrences": 1
  },
  {
    "ednKey": ":use/receipt-cid",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "receipt-cid",
    "osdkProperty": "useReceiptCid",
    "occurrences": 1
  },
  {
    "ednKey": ":use/receipt-readback-verified?",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "receipt-readback-verified?",
    "osdkProperty": "useReceiptReadbackVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":use/receipt-sha256",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "receipt-sha256",
    "osdkProperty": "useReceiptSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":use/reviewed-at",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "reviewed-at",
    "osdkProperty": "useReviewedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":use/reviewer-did",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "reviewer-did",
    "osdkProperty": "useReviewerDid",
    "occurrences": 1
  },
  {
    "ednKey": ":use/unique-tokens",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "unique-tokens",
    "osdkProperty": "useUniqueTokens",
    "occurrences": 1
  },
  {
    "ednKey": ":use/usage-bps",
    "keyKind": "keyword",
    "namespace": "use",
    "localName": "usage-bps",
    "osdkProperty": "useUsageBps",
    "occurrences": 1
  },
  {
    "ednKey": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "keyKind": "string",
    "localName": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "osdkProperty": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsContribVideoDuplicateRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-video-duplicate.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-video-duplicate.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/requests/contrib-video-duplicate.edn#root",
      "requestId": "contrib-video-duplicate",
      "epoch": "{\":pool-units\":\"1000000\"}",
      "contribution": "{\":contribution/id\":\"contrib-video-duplicate\",\":rights/depicted-person-consent-cids\":[],\":rights/basis\":\"own-work\",\":contribution/contributors\":[{\":contributor/human-id\":\"test-human-1\",\":contributor/did\":\"did:web:contributor-1.example\",\":contributor/share-bps\":7500},{\":contributor/human-id\":\"test-human-2\",\":contributor/did\":\"did:web:contributor-2.example\",\":contributor/share-bps\":2500}],\":contribution/content-sha256\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\":contribution/media-kind\":\"video\",\":rights/depicted-persons\":0,\":consent/version\":\"training-data-consent/1\",\":rights/statement-cid\":\"bafkreif3xo53xo53xo53xo53xo53xo53xo53xo53xo53xo53xo53xo53xm\",\":rights/statement-readback-verified?\":true,\":contribution/schema\":\"murakumo.training-contribution-rights/v1\",\":rights/sensitive-data?\":false,\":contribution/content-cid\":\"bafkreifkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvi\",\":rights/statement-sha256\":\"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\",\":rights/personal-data?\":false,\":rights/license\":\"USER-TRAINING-GRANT-v1\"}",
      "trainingUse": "{\":use/unique-tokens\":1200,\":use/contribution-id\":\"contrib-video-duplicate\",\":use/epoch-started-at\":1763424000000,\":use/receipt-cid\":\"bafkreigmztgmztgmztgmztgmztgmztgmztgmztgmztgmztgmztgmztgmzq\",\":use/reviewer-did\":\"did:web:reviewer.example\",\":use/receipt-readback-verified?\":true,\":use/usage-bps\":5000,\":use/epoch-id\":\"test-epoch-1\",\":use/quality-bps\":8000,\":use/reviewed-at\":1763510400000,\":use/receipt-sha256\":\"cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc\"}",
      "fixtureKnownContent": "{\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\":\"contrib-image-own-work\"}"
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
          "ns": "request",
          "name": "id"
        },
        "contrib-video-duplicate"
      ],
      [
        {
          "$edn": "kw",
          "name": "epoch"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "pool-units"
              },
              "1000000"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "contribution"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "id"
              },
              "contrib-video-duplicate"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "depicted-person-consent-cids"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "basis"
              },
              "own-work"
            ],
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "contributors"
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
                          "ns": "contributor"
                        },
                        "test-human-1"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "did",
                          "ns": "contributor"
                        },
                        "did:web:contributor-1.example"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "share-bps",
                          "ns": "contributor"
                        },
                        7500
                      ]
                    ],
                    "defaultNs": "contributor"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "human-id",
                          "ns": "contributor"
                        },
                        "test-human-2"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "did",
                          "ns": "contributor"
                        },
                        "did:web:contributor-2.example"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "share-bps",
                          "ns": "contributor"
                        },
                        2500
                      ]
                    ],
                    "defaultNs": "contributor"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "content-sha256"
              },
              "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
            ],
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "media-kind"
              },
              "video"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "depicted-persons"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "ns": "consent",
                "name": "version"
              },
              "training-data-consent/1"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "statement-cid"
              },
              "bafkreif3xo53xo53xo53xo53xo53xo53xo53xo53xo53xo53xo53xo53xm"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "statement-readback-verified?"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "schema"
              },
              "murakumo.training-contribution-rights/v1"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "sensitive-data?"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "ns": "contribution",
                "name": "content-cid"
              },
              "bafkreifkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvkvi"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "statement-sha256"
              },
              "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "personal-data?"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "ns": "rights",
                "name": "license"
              },
              "USER-TRAINING-GRANT-v1"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "training-use"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "unique-tokens",
                "ns": "use"
              },
              1200
            ],
            [
              {
                "$edn": "kw",
                "name": "contribution-id",
                "ns": "use"
              },
              "contrib-video-duplicate"
            ],
            [
              {
                "$edn": "kw",
                "name": "epoch-started-at",
                "ns": "use"
              },
              1763424000000
            ],
            [
              {
                "$edn": "kw",
                "name": "receipt-cid",
                "ns": "use"
              },
              "bafkreigmztgmztgmztgmztgmztgmztgmztgmztgmztgmztgmztgmztgmzq"
            ],
            [
              {
                "$edn": "kw",
                "name": "reviewer-did",
                "ns": "use"
              },
              "did:web:reviewer.example"
            ],
            [
              {
                "$edn": "kw",
                "name": "receipt-readback-verified?",
                "ns": "use"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "usage-bps",
                "ns": "use"
              },
              5000
            ],
            [
              {
                "$edn": "kw",
                "name": "epoch-id",
                "ns": "use"
              },
              "test-epoch-1"
            ],
            [
              {
                "$edn": "kw",
                "name": "quality-bps",
                "ns": "use"
              },
              8000
            ],
            [
              {
                "$edn": "kw",
                "name": "reviewed-at",
                "ns": "use"
              },
              1763510400000
            ],
            [
              {
                "$edn": "kw",
                "name": "receipt-sha256",
                "ns": "use"
              },
              "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
            ]
          ],
          "defaultNs": "use"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "known-content"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
              "contrib-image-own-work"
            ]
          ]
        }
      ]
    ]
  }
] as const;
