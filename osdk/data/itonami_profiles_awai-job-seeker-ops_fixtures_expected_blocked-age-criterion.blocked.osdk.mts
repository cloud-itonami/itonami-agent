// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
  "sourceSha256": "cca86515def56613c25e331e5bcda71060dc54cdd29acefa997b25835ae4cbc5",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedBlockedAgeCriterionBlockedRecord",
  "ExpectedBlockedAgeCriterionBlockedChecksItem"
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
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#root",
      "requestId": "blocked-age-criterion",
      "failedGates": "[\":match/no-protected-criteria\"]",
      "checks": "[{\":gate\":\":intake/self-only\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/fixture-or-own-data\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/posting-not-scraped\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":match/no-protected-criteria\",\":step\":\":match\",\":result\":\":fail\",\":detail\":\"protected characteristics may not be match criteria: [:age]\"},{\":gate\":\":draft/claims-from-own-record\",\":step\":\":draft\",\":result\":\":pass\"},{\":gate\":\":status/draft-only\",\":step\":\":status\",\":result\":\":pass\"}]"
    }
  },
  {
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[0]",
      "gate": ":intake/self-only",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[1]",
      "gate": ":intake/fixture-or-own-data",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[2]",
      "gate": ":intake/posting-not-scraped",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[3]",
      "gate": ":match/no-protected-criteria",
      "step": ":match",
      "result": ":fail",
      "detail": "protected characteristics may not be match criteria: [:age]"
    }
  },
  {
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[4]",
      "gate": ":draft/claims-from-own-record",
      "step": ":draft",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedAgeCriterionBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-age-criterion.blocked.edn#:checks[5]",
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
        "blocked-age-criterion"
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
              "ns": "match",
              "name": "no-protected-criteria"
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
                    "name": "fail"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "detail"
                  },
                  "protected characteristics may not be match criteria: [:age]"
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
