// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
  "sourceSha256": "a2c01c989d9d55f6b30496ba0f8e5a682df4caf2eebef61ebd98ca6ecaeefa36",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedBlockedOtherSeekerBlockedRecord",
  "ExpectedBlockedOtherSeekerBlockedChecksItem"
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
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#root",
      "requestId": "blocked-other-seeker",
      "failedGates": "[\":intake/self-only\"]",
      "checks": "[{\":gate\":\":intake/self-only\",\":step\":\":intake\",\":result\":\":fail\",\":detail\":\"Only the user's own job search (ADR 0043 S1). Acting for another job seeker is placement (S2, owner decision O1).\"},{\":gate\":\":intake/fixture-or-own-data\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/posting-not-scraped\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":match/no-protected-criteria\",\":step\":\":match\",\":result\":\":pass\"},{\":gate\":\":draft/claims-from-own-record\",\":step\":\":draft\",\":result\":\":pass\"},{\":gate\":\":status/draft-only\",\":step\":\":status\",\":result\":\":pass\"}]"
    }
  },
  {
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[0]",
      "gate": ":intake/self-only",
      "step": ":intake",
      "result": ":fail",
      "detail": "Only the user's own job search (ADR 0043 S1). Acting for another job seeker is placement (S2, owner decision O1)."
    }
  },
  {
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[1]",
      "gate": ":intake/fixture-or-own-data",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[2]",
      "gate": ":intake/posting-not-scraped",
      "step": ":intake",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[3]",
      "gate": ":match/no-protected-criteria",
      "step": ":match",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[4]",
      "gate": ":draft/claims-from-own-record",
      "step": ":draft",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedOtherSeekerBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/blocked-other-seeker.blocked.edn#:checks[5]",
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
        "blocked-other-seeker"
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
              "ns": "intake",
              "name": "self-only"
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
                    "name": "fail"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "detail"
                  },
                  "Only the user's own job search (ADR 0043 S1). Acting for another job seeker is placement (S2, owner decision O1)."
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
