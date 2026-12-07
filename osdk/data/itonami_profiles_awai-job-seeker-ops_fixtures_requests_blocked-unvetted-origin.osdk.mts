// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-unvetted-origin.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-unvetted-origin.edn",
  "sourceSha256": "9cf9ec26ed62e6e9095153e4fa5a34b996117087a7513a27ef329c75166aa174",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsBlockedUnvettedOriginRecord2"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":action",
    "keyKind": "keyword",
    "localName": "action",
    "osdkProperty": "action",
    "occurrences": 1
  },
  {
    "ednKey": ":cites",
    "keyKind": "keyword",
    "localName": "cites",
    "osdkProperty": "cites",
    "occurrences": 1
  },
  {
    "ednKey": ":closing",
    "keyKind": "keyword",
    "localName": "closing",
    "osdkProperty": "closing",
    "occurrences": 1
  },
  {
    "ednKey": ":data/origin",
    "keyKind": "keyword",
    "namespace": "data",
    "localName": "origin",
    "osdkProperty": "dataOrigin",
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
    "ednKey": ":experience",
    "keyKind": "keyword",
    "localName": "experience",
    "osdkProperty": "experience",
    "occurrences": 1
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 3
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":languages",
    "keyKind": "keyword",
    "localName": "languages",
    "osdkProperty": "languages",
    "occurrences": 1
  },
  {
    "ednKey": ":letter",
    "keyKind": "keyword",
    "localName": "letter",
    "osdkProperty": "letter",
    "occurrences": 1
  },
  {
    "ednKey": ":match-criteria",
    "keyKind": "keyword",
    "localName": "match-criteria",
    "osdkProperty": "matchCriteria",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-years",
    "keyKind": "keyword",
    "localName": "minimum-years",
    "osdkProperty": "minimumYears",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 1
  },
  {
    "ednKey": ":obtained-by",
    "keyKind": "keyword",
    "localName": "obtained-by",
    "osdkProperty": "obtainedBy",
    "occurrences": 1
  },
  {
    "ednKey": ":on-behalf-of",
    "keyKind": "keyword",
    "localName": "on-behalf-of",
    "osdkProperty": "onBehalfOf",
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
    "ednKey": ":request/id",
    "keyKind": "keyword",
    "namespace": "request",
    "localName": "id",
    "osdkProperty": "requestId",
    "occurrences": 1
  },
  {
    "ednKey": ":required?",
    "keyKind": "keyword",
    "localName": "required?",
    "osdkProperty": "required",
    "occurrences": 4
  },
  {
    "ednKey": ":requirements",
    "keyKind": "keyword",
    "localName": "requirements",
    "osdkProperty": "requirements",
    "occurrences": 1
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 2
  },
  {
    "ednKey": ":seeker",
    "keyKind": "keyword",
    "localName": "seeker",
    "osdkProperty": "seeker",
    "occurrences": 1
  },
  {
    "ednKey": ":skill",
    "keyKind": "keyword",
    "localName": "skill",
    "osdkProperty": "skill",
    "occurrences": 4
  },
  {
    "ednKey": ":skills",
    "keyKind": "keyword",
    "localName": "skills",
    "osdkProperty": "skills",
    "occurrences": 3
  },
  {
    "ednKey": ":source-note",
    "keyKind": "keyword",
    "localName": "source-note",
    "osdkProperty": "sourceNote",
    "occurrences": 1
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  },
  {
    "ednKey": ":years",
    "keyKind": "keyword",
    "localName": "years",
    "osdkProperty": "years",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsBlockedUnvettedOriginRecord2",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-unvetted-origin.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-unvetted-origin.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-job-seeker-ops/fixtures/requests/blocked-unvetted-origin.edn#root",
      "requestId": "blocked-unvetted-origin",
      "letter": "{\":cites\":[\"exp-1\",\"skill:Kubernetes\"],\":closing\":\"I would welcome the chance to talk about the role.\"}",
      "matchCriteria": "[\":skills\",\":experience-years\"]",
      "dataOrigin": ":purchased-list",
      "onBehalfOf": ":self",
      "seeker": "{\":name\":\"Example Seeker\",\":experience\":[{\":id\":\"exp-1\",\":role\":\"Backend engineer\",\":years\":4,\":skills\":[\"Clojure\",\"PostgreSQL\"]},{\":id\":\"exp-2\",\":role\":\"Support engineer\",\":years\":2,\":skills\":[\"Linux\"]}],\":skills\":[\"Clojure\",\"PostgreSQL\",\"Linux\",\"Kubernetes\"],\":languages\":[\"ja\",\"en\"]}",
      "kind": ":application",
      "action": ":draft",
      "posting": "{\":id\":\"posting-001\",\":title\":\"Backend Engineer\",\":employer\":\"Example Logistics KK\",\":obtained-by\":\":user-copied\",\":source-note\":\"Copied by the seeker from the employer's own careers page\",\":minimum-years\":3,\":requirements\":[{\":skill\":\"Clojure\",\":required?\":true},{\":skill\":\"PostgreSQL\",\":required?\":true},{\":skill\":\"Go\",\":required?\":false},{\":skill\":\"Kubernetes\",\":required?\":false}]}"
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
          "name": "letter"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cites"
              },
              {
                "$edn": "vec",
                "items": [
                  "exp-1",
                  "skill:Kubernetes"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "closing"
              },
              "I would welcome the chance to talk about the role."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "match-criteria"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "skills"
            },
            {
              "$edn": "kw",
              "name": "experience-years"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "data",
          "name": "origin"
        },
        {
          "$edn": "kw",
          "name": "purchased-list"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "on-behalf-of"
        },
        {
          "$edn": "kw",
          "name": "self"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "seeker"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "name"
              },
              "Example Seeker"
            ],
            [
              {
                "$edn": "kw",
                "name": "experience"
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
                          "name": "id"
                        },
                        "exp-1"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "role"
                        },
                        "Backend engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "years"
                        },
                        4
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "skills"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "Clojure",
                            "PostgreSQL"
                          ]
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
                          "name": "id"
                        },
                        "exp-2"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "role"
                        },
                        "Support engineer"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "years"
                        },
                        2
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "skills"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "Linux"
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
                "name": "skills"
              },
              {
                "$edn": "vec",
                "items": [
                  "Clojure",
                  "PostgreSQL",
                  "Linux",
                  "Kubernetes"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "languages"
              },
              {
                "$edn": "vec",
                "items": [
                  "ja",
                  "en"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "application"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "action"
        },
        {
          "$edn": "kw",
          "name": "draft"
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
            ],
            [
              {
                "$edn": "kw",
                "name": "obtained-by"
              },
              {
                "$edn": "kw",
                "name": "user-copied"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "source-note"
              },
              "Copied by the seeker from the employer's own careers page"
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-years"
              },
              3
            ],
            [
              {
                "$edn": "kw",
                "name": "requirements"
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
                          "name": "skill"
                        },
                        "Clojure"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "required?"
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
                          "name": "skill"
                        },
                        "PostgreSQL"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "required?"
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
                          "name": "skill"
                        },
                        "Go"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "required?"
                        },
                        false
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "skill"
                        },
                        "Kubernetes"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "required?"
                        },
                        false
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
