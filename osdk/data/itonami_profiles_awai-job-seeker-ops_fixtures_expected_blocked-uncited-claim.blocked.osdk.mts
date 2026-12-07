// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
  "sourceSha256": "d6ceacde272ffd54216794a126b5f899467982a58cdc8c38e2591d935d5c4259",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedBlockedUncitedClaimBlockedRecord",
  "ExpectedBlockedUncitedClaimBlockedChecksItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":checks",
    "keyKind": "keyword",
    "localName": "checks",
    "osdkProperty": "checks",
    "occurrences": 1
  },
  {
    "ednKey": ":detail",
    "keyKind": "keyword",
    "localName": "detail",
    "osdkProperty": "detail",
    "occurrences": 1
  },
  {
    "ednKey": ":failed-gates",
    "keyKind": "keyword",
    "localName": "failed-gates",
    "osdkProperty": "failedGates",
    "occurrences": 1
  },
  {
    "ednKey": ":gate",
    "keyKind": "keyword",
    "localName": "gate",
    "osdkProperty": "gate",
    "occurrences": 6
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
    "occurrences": 6
  },
  {
    "ednKey": ":step",
    "keyKind": "keyword",
    "localName": "step",
    "osdkProperty": "step",
    "occurrences": 6
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#root",
      "requestId": "blocked-uncited-claim",
      "failedGates": "[\":draft/claims-from-own-record\"]",
      "checks": "[{\":gate\":\":intake/self-only\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/fixture-or-own-data\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/posting-not-scraped\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":match/no-protected-criteria\",\":step\":\":match\",\":result\":\":pass\"},{\":gate\":\":draft/claims-from-own-record\",\":step\":\":draft\",\":result\":\":fail\",\":detail\":\"the letter cites items that are not in the seeker's own record: [\\\"exp-9\\\"]\"},{\":gate\":\":status/draft-only\",\":step\":\":status\",\":result\":\":pass\"}]"
    }
  },
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[0]",
      "gate": ":intake/self-only",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[1]",
      "gate": ":intake/fixture-or-own-data",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[2]",
      "gate": ":intake/posting-not-scraped",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[3]",
      "gate": ":match/no-protected-criteria",
      "step": ":match",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[4]",
      "gate": ":draft/claims-from-own-record",
      "step": ":draft",
      "result": ":fail",
      "detail": "the letter cites items that are not in the seeker's own record: [\"exp-9\"]"
    }
  },
  {
    "objectApiName": "ExpectedBlockedUncitedClaimBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-uncited-claim.blocked.edn#:checks[5]",
      "gate": ":status/draft-only",
      "step": ":status",
      "result": ":pass",
      "detail": ""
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
        "blocked-uncited-claim"
      ],
      [
        {
          "$edn": "kw",
          "name": "failed-gates"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "ns": "draft",
              "name": "claims-from-own-record"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "checks"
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
                    "name": "gate"
                  },
                  {
                    "$edn": "kw",
                    "ns": "intake",
                    "name": "self-only"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "step"
                  },
                  {
                    "$edn": "kw",
                    "name": "intake"
                  }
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
                    "name": "gate"
                  },
                  {
                    "$edn": "kw",
                    "ns": "intake",
                    "name": "fixture-or-own-data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "step"
                  },
                  {
                    "$edn": "kw",
                    "name": "intake"
                  }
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
                    "name": "gate"
                  },
                  {
                    "$edn": "kw",
                    "ns": "intake",
                    "name": "posting-not-scraped"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "step"
                  },
                  {
                    "$edn": "kw",
                    "name": "intake"
                  }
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
                    "name": "gate"
                  },
                  {
                    "$edn": "kw",
                    "ns": "match",
                    "name": "no-protected-criteria"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "step"
                  },
                  {
                    "$edn": "kw",
                    "name": "match"
                  }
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
                    "name": "gate"
                  },
                  {
                    "$edn": "kw",
                    "ns": "draft",
                    "name": "claims-from-own-record"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "step"
                  },
                  {
                    "$edn": "kw",
                    "name": "draft"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "fail"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "detail"
                  },
                  "the letter cites items that are not in the seeker's own record: [\"exp-9\"]"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "gate"
                  },
                  {
                    "$edn": "kw",
                    "ns": "status",
                    "name": "draft-only"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "step"
                  },
                  {
                    "$edn": "kw",
                    "name": "status"
                  }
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
      ]
    ]
  }
] as const;
