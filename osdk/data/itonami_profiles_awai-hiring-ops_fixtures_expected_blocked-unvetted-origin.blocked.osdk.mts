// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
  "sourceSha256": "e701d8673c734c39283354621b3e59c7510f6828ee593d89dc464d54b3f9d2b2",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedBlockedUnvettedOriginBlockedRecord",
  "ExpectedBlockedUnvettedOriginBlockedChecksItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":check",
    "keyKind": "keyword",
    "localName": "check",
    "osdkProperty": "check",
    "occurrences": 7
  },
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
    "ednKey": ":failed-checks",
    "keyKind": "keyword",
    "localName": "failed-checks",
    "osdkProperty": "failedChecks",
    "occurrences": 1
  },
  {
    "ednKey": ":missing-gates",
    "keyKind": "keyword",
    "localName": "missing-gates",
    "osdkProperty": "missingGates",
    "occurrences": 1
  },
  {
    "ednKey": ":recruit",
    "keyKind": "keyword",
    "localName": "recruit",
    "osdkProperty": "recruit",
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
    "occurrences": 7
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 7
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#root",
      "requestId": "blocked-unvetted-origin",
      "failedChecks": "[\":hiring/fixture-or-own-data\"]",
      "recruit": "{\":status\":\":ready\",\":missing-gates\":[]}",
      "checks": "[{\":check\":\":hiring/own-company\",\":source\":\":s1\",\":result\":\":pass\"},{\":check\":\":hiring/fixture-or-own-data\",\":source\":\":s1\",\":result\":\":fail\",\":detail\":\"data origin must be one of (:fixture :user-supplied); got :purchased-list\"},{\":check\":\":hiring/local-index-only\",\":source\":\":s1\",\":result\":\":pass\"},{\":check\":\":isic-6399/stale-vacancy\",\":source\":\":isic-6399\",\":result\":\":pass\"},{\":check\":\":isic-6399/ad-content-discriminatory\",\":source\":\":isic-6399\",\":result\":\":pass\"},{\":check\":\":isic-6399/displayed-compensation-mismatch\",\":source\":\":isic-6399\",\":result\":\":pass\"},{\":check\":\":isic-6399/source-consent-unverified\",\":source\":\":isic-6399\",\":result\":\":pass\"}]"
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[0]",
      "check": ":hiring/own-company",
      "source": ":s1",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[1]",
      "check": ":hiring/fixture-or-own-data",
      "source": ":s1",
      "result": ":fail",
      "detail": "data origin must be one of (:fixture :user-supplied); got :purchased-list"
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[2]",
      "check": ":hiring/local-index-only",
      "source": ":s1",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[3]",
      "check": ":isic-6399/stale-vacancy",
      "source": ":isic-6399",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[4]",
      "check": ":isic-6399/ad-content-discriminatory",
      "source": ":isic-6399",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[5]",
      "check": ":isic-6399/displayed-compensation-mismatch",
      "source": ":isic-6399",
      "result": ":pass",
      "detail": ""
    }
  },
  {
    "objectApiName": "ExpectedBlockedUnvettedOriginBlockedChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/blocked-unvetted-origin.blocked.edn#:checks[6]",
      "check": ":isic-6399/source-consent-unverified",
      "source": ":isic-6399",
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
        "blocked-unvetted-origin"
      ],
      [
        {
          "$edn": "kw",
          "name": "failed-checks"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "ns": "hiring",
              "name": "fixture-or-own-data"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "recruit"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "ready"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "missing-gates"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ]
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
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "hiring",
                    "name": "own-company"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "s1"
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
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "hiring",
                    "name": "fixture-or-own-data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "s1"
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
                  "data origin must be one of (:fixture :user-supplied); got :purchased-list"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "hiring",
                    "name": "local-index-only"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "s1"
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
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "isic-6399",
                    "name": "stale-vacancy"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "isic-6399"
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
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "isic-6399",
                    "name": "ad-content-discriminatory"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "isic-6399"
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
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "isic-6399",
                    "name": "displayed-compensation-mismatch"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "isic-6399"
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
                    "name": "check"
                  },
                  {
                    "$edn": "kw",
                    "ns": "isic-6399",
                    "name": "source-consent-unverified"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "isic-6399"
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
