// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
  "sourceSha256": "9384b6aeb721942d9a2517a613ffba3c7a156fbf973ea46f49b6d96d85a5bfb9",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedApplyBackendEngineerDraftRecord",
  "ExpectedApplyBackendEngineerDraftSourcesItem",
  "ExpectedApplyBackendEngineerDraftChecksItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":artifact",
    "keyKind": "keyword",
    "localName": "artifact",
    "osdkProperty": "artifact",
    "occurrences": 1
  },
  {
    "ednKey": ":body-sha256",
    "keyKind": "keyword",
    "localName": "body-sha256",
    "osdkProperty": "bodySha256",
    "occurrences": 1
  },
  {
    "ednKey": ":checks",
    "keyKind": "keyword",
    "localName": "checks",
    "osdkProperty": "checks",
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
    "ednKey": ":employer",
    "keyKind": "keyword",
    "localName": "employer",
    "osdkProperty": "employer",
    "occurrences": 1
  },
  {
    "ednKey": ":experience-years",
    "keyKind": "keyword",
    "localName": "experience-years",
    "osdkProperty": "experienceYears",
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
    "ednKey": ":library",
    "keyKind": "keyword",
    "localName": "library",
    "osdkProperty": "library",
    "occurrences": 1
  },
  {
    "ednKey": ":match",
    "keyKind": "keyword",
    "localName": "match",
    "osdkProperty": "match",
    "occurrences": 1
  },
  {
    "ednKey": ":meets?",
    "keyKind": "keyword",
    "localName": "meets?",
    "osdkProperty": "meets",
    "occurrences": 1
  },
  {
    "ednKey": ":next",
    "keyKind": "keyword",
    "localName": "next",
    "osdkProperty": "next",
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
    "ednKey": ":optional-met",
    "keyKind": "keyword",
    "localName": "optional-met",
    "osdkProperty": "optionalMet",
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
    "ednKey": ":posting",
    "keyKind": "keyword",
    "localName": "posting",
    "osdkProperty": "posting",
    "occurrences": 1
  },
  {
    "ednKey": ":posting-minimum",
    "keyKind": "keyword",
    "localName": "posting-minimum",
    "osdkProperty": "postingMinimum",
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
    "ednKey": ":required-met",
    "keyKind": "keyword",
    "localName": "required-met",
    "osdkProperty": "requiredMet",
    "occurrences": 1
  },
  {
    "ednKey": ":required-missing",
    "keyKind": "keyword",
    "localName": "required-missing",
    "osdkProperty": "requiredMissing",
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
    "ednKey": ":seeker",
    "keyKind": "keyword",
    "localName": "seeker",
    "osdkProperty": "seeker",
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
    "ednKey": ":skills",
    "keyKind": "keyword",
    "localName": "skills",
    "osdkProperty": "skills",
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
    "occurrences": 1
  },
  {
    "ednKey": ":step",
    "keyKind": "keyword",
    "localName": "step",
    "osdkProperty": "step",
    "occurrences": 6
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  },
  {
    "ednKey": ":type",
    "keyKind": "keyword",
    "localName": "type",
    "osdkProperty": "type",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#root",
      "openPoints": "[\"Not sent. The seeker reviews the letter and applies through the employer's own channel themselves (ADR 0043 D2, D3).\",\"The posting was not verified: whether the employer and the job are real is the seeker's own check.\",\"Only the seeker's own job search (ADR 0043 S1). Matching other people's candidates is placement (S2) and waits on owner decision O1.\"]",
      "requestId": "apply-backend-engineer",
      "sources": "[{\":request-sha256\":\"9847cbc6158615728f7a77070fa1e9cf157b128fdc68a0ba1ad9b73911fa9b1e\"}]",
      "checks": "[{\":gate\":\":intake/self-only\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/fixture-or-own-data\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":intake/posting-not-scraped\",\":step\":\":intake\",\":result\":\":pass\"},{\":gate\":\":match/no-protected-criteria\",\":step\":\":match\",\":result\":\":pass\"},{\":gate\":\":draft/claims-from-own-record\",\":step\":\":draft\",\":result\":\":pass\"},{\":gate\":\":status/draft-only\",\":step\":\":status\",\":result\":\":pass\"}]",
      "status": "{\":stage\":\":drafted\",\":next\":\"The seeker reviews the letter, then applies through the employer's own channel and records the result.\"}",
      "kind": "awai.hiring-draft/1",
      "artifact": "{\":type\":\":application-letter\",\":body-sha256\":\"784218ab86fe3c79d7b3618e8f01d54cfd6330f2c0427359ab2642b8e3d4c3a8\"}",
      "domain": ":job-seeker",
      "sent": false,
      "producedBy": "{\":profile\":\"awai-job-seeker-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.bytes\"],\":sha\":\"2e3b9ef25f06ef98924daa450c36da1b7c712189\"}}",
      "match": "{\":skills\":{\":required-met\":[\"Clojure\",\"PostgreSQL\"],\":required-missing\":[],\":optional-met\":[\"Kubernetes\"]},\":experience-years\":{\":seeker\":6,\":posting-minimum\":3,\":meets?\":true}}",
      "posting": "{\":id\":\"posting-001\",\":title\":\"Backend Engineer\",\":employer\":\"Example Logistics KK\"}"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:sources[0]",
      "requestSha256": "9847cbc6158615728f7a77070fa1e9cf157b128fdc68a0ba1ad9b73911fa9b1e"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[0]",
      "gate": ":intake/self-only",
      "step": ":intake",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[1]",
      "gate": ":intake/fixture-or-own-data",
      "step": ":intake",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[2]",
      "gate": ":intake/posting-not-scraped",
      "step": ":intake",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[3]",
      "gate": ":match/no-protected-criteria",
      "step": ":match",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[4]",
      "gate": ":draft/claims-from-own-record",
      "step": ":draft",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedApplyBackendEngineerDraftChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/expected/apply-backend-engineer.draft.edn#:checks[5]",
      "gate": ":status/draft-only",
      "step": ":status",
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
            "Not sent. The seeker reviews the letter and applies through the employer's own channel themselves (ADR 0043 D2, D3).",
            "The posting was not verified: whether the employer and the job are real is the seeker's own check.",
            "Only the seeker's own job search (ADR 0043 S1). Matching other people's candidates is placement (S2) and waits on owner decision O1."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "apply-backend-engineer"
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
                  "9847cbc6158615728f7a77070fa1e9cf157b128fdc68a0ba1ad9b73911fa9b1e"
                ]
              ]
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
                "name": "stage"
              },
              {
                "$edn": "kw",
                "name": "drafted"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "next"
              },
              "The seeker reviews the letter, then applies through the employer's own channel and records the result."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        "awai.hiring-draft/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "artifact"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "type"
              },
              {
                "$edn": "kw",
                "name": "application-letter"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "784218ab86fe3c79d7b3618e8f01d54cfd6330f2c0427359ab2642b8e3d4c3a8"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "name": "job-seeker"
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
              "awai-job-seeker-ops"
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
                        "lib/kotoba.bytes"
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
          "name": "match"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "skills"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "required-met"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "Clojure",
                        "PostgreSQL"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "required-missing"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "optional-met"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "Kubernetes"
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "experience-years"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "seeker"
                    },
                    6
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "posting-minimum"
                    },
                    3
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "meets?"
                    },
                    true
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
          "name": "posting"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              "posting-001"
            ],
            [
              {
                "$edn": "kw",
                "name": "title"
              },
              "Backend Engineer"
            ],
            [
              {
                "$edn": "kw",
                "name": "employer"
              },
              "Example Logistics KK"
            ]
          ]
        }
      ]
    ]
  }
] as const;
