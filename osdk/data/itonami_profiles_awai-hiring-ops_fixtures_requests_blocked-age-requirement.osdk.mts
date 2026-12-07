// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-age-requirement.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-age-requirement.edn",
  "sourceSha256": "8e19828fe7446c20553999ab30c9e437b6600afd245b9f13fc35681a6939be52",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsBlockedAgeRequirementRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":age",
    "keyKind": "keyword",
    "localName": "age",
    "osdkProperty": "age",
    "occurrences": 1
  },
  {
    "ednKey": ":announcement",
    "keyKind": "keyword",
    "localName": "announcement",
    "osdkProperty": "announcement",
    "occurrences": 1
  },
  {
    "ednKey": ":append-only-gate-baseline",
    "keyKind": "keyword",
    "localName": "append-only-gate-baseline",
    "osdkProperty": "appendOnlyGateBaseline",
    "occurrences": 1
  },
  {
    "ednKey": ":attestations",
    "keyKind": "keyword",
    "localName": "attestations",
    "osdkProperty": "attestations",
    "occurrences": 1
  },
  {
    "ednKey": ":call-to-action",
    "keyKind": "keyword",
    "localName": "call-to-action",
    "osdkProperty": "callToAction",
    "occurrences": 1
  },
  {
    "ednKey": ":computed-at",
    "keyKind": "keyword",
    "localName": "computed-at",
    "osdkProperty": "computedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":council-charter-attestation",
    "keyKind": "keyword",
    "localName": "council-charter-attestation",
    "osdkProperty": "councilCharterAttestation",
    "occurrences": 1
  },
  {
    "ednKey": ":currency",
    "keyKind": "keyword",
    "localName": "currency",
    "osdkProperty": "currency",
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
    "ednKey": ":did-primary-baseline",
    "keyKind": "keyword",
    "localName": "did-primary-baseline",
    "osdkProperty": "didPrimaryBaseline",
    "occurrences": 1
  },
  {
    "ednKey": ":displayed-monthly-minor",
    "keyKind": "keyword",
    "localName": "displayed-monthly-minor",
    "osdkProperty": "displayedMonthlyMinor",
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
    "ednKey": ":employer-did",
    "keyKind": "keyword",
    "localName": "employer-did",
    "osdkProperty": "employerDid",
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
    "ednKey": ":hourly-wage-minor",
    "keyKind": "keyword",
    "localName": "hourly-wage-minor",
    "osdkProperty": "hourlyWageMinor",
    "occurrences": 1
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
    "ednKey": ":kotoba-only-substrate-baseline",
    "keyKind": "keyword",
    "localName": "kotoba-only-substrate-baseline",
    "osdkProperty": "kotobaOnlySubstrateBaseline",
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
    "ednKey": ":location",
    "keyKind": "keyword",
    "localName": "location",
    "osdkProperty": "location",
    "occurrences": 1
  },
  {
    "ednKey": ":max",
    "keyKind": "keyword",
    "localName": "max",
    "osdkProperty": "max",
    "occurrences": 1
  },
  {
    "ednKey": ":monthly-hours",
    "keyKind": "keyword",
    "localName": "monthly-hours",
    "osdkProperty": "monthlyHours",
    "occurrences": 1
  },
  {
    "ednKey": ":murakumo-only-inference-baseline",
    "keyKind": "keyword",
    "localName": "murakumo-only-inference-baseline",
    "osdkProperty": "murakumoOnlyInferenceBaseline",
    "occurrences": 1
  },
  {
    "ednKey": ":no-platform-held-key-baseline",
    "keyKind": "keyword",
    "localName": "no-platform-held-key-baseline",
    "osdkProperty": "noPlatformHeldKeyBaseline",
    "occurrences": 1
  },
  {
    "ednKey": ":no-probing-baseline",
    "keyKind": "keyword",
    "localName": "no-probing-baseline",
    "osdkProperty": "noProbingBaseline",
    "occurrences": 1
  },
  {
    "ednKey": ":occupation-isco",
    "keyKind": "keyword",
    "localName": "occupation-isco",
    "osdkProperty": "occupationIsco",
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
    "ednKey": ":pay",
    "keyKind": "keyword",
    "localName": "pay",
    "osdkProperty": "pay",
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
    "ednKey": ":requester-org-did",
    "keyKind": "keyword",
    "localName": "requester-org-did",
    "osdkProperty": "requesterOrgDid",
    "occurrences": 1
  },
  {
    "ednKey": ":requirements",
    "keyKind": "keyword",
    "localName": "requirements",
    "osdkProperty": "requirements",
    "occurrences": 1
  },
  {
    "ednKey": ":requires-source-consent?",
    "keyKind": "keyword",
    "localName": "requires-source-consent?",
    "osdkProperty": "requiresSourceConsent",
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
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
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
    "ednKey": ":vacancy-closed?",
    "keyKind": "keyword",
    "localName": "vacancy-closed?",
    "osdkProperty": "vacancyClosed",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsBlockedAgeRequirementRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-age-requirement.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-age-requirement.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/blocked-age-requirement.edn#root",
      "requestId": "blocked-age-requirement",
      "announcement": "{\":call-to-action\":\"Apply through our careers page.\"}",
      "attestations": "{\":council-charter-attestation\":true,\":no-platform-held-key-baseline\":true,\":no-probing-baseline\":true,\":murakumo-only-inference-baseline\":true,\":did-primary-baseline\":true,\":append-only-gate-baseline\":true,\":kotoba-only-substrate-baseline\":true}",
      "dataOrigin": ":fixture",
      "onBehalfOf": ":own-company",
      "computedAt": "2026-11-18T10:00:00+09:00",
      "requesterOrgDid": "did:web:example-logistics.example",
      "kind": ":publish",
      "target": ":local-index",
      "posting": "{\":requirements\":{\":skills\":[\"Clojure\",\"PostgreSQL\"],\":experience-years\":3,\":languages\":[\"ja\"],\":age\":{\":max\":35}},\":employer\":\"Example Logistics KK\",\":occupation-isco\":\"2512\",\":vacancy-closed?\":false,\":requires-source-consent?\":false,\":title\":\"Backend Engineer\",\":id\":\"posting-001\",\":pay\":{\":hourly-wage-minor\":3000,\":monthly-hours\":160,\":displayed-monthly-minor\":480000,\":currency\":\"JPY\"},\":employer-did\":\"did:web:example-logistics.example\",\":location\":\"Tokyo\"}"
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
        "blocked-age-requirement"
      ],
      [
        {
          "$edn": "kw",
          "name": "announcement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "call-to-action"
              },
              "Apply through our careers page."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "attestations"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "council-charter-attestation"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "no-platform-held-key-baseline"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "no-probing-baseline"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "murakumo-only-inference-baseline"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "did-primary-baseline"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "append-only-gate-baseline"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "kotoba-only-substrate-baseline"
              },
              true
            ]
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
          "name": "fixture"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "on-behalf-of"
        },
        {
          "$edn": "kw",
          "name": "own-company"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "computed-at"
        },
        "2026-11-18T10:00:00+09:00"
      ],
      [
        {
          "$edn": "kw",
          "name": "requester-org-did"
        },
        "did:web:example-logistics.example"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "publish"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "target"
        },
        {
          "$edn": "kw",
          "name": "local-index"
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
                "name": "requirements"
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
                      "name": "experience-years"
                    },
                    3
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "languages"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "ja"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "age"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "max"
                          },
                          35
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
                "name": "employer"
              },
              "Example Logistics KK"
            ],
            [
              {
                "$edn": "kw",
                "name": "occupation-isco"
              },
              "2512"
            ],
            [
              {
                "$edn": "kw",
                "name": "vacancy-closed?"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "name": "requires-source-consent?"
              },
              false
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
                "name": "id"
              },
              "posting-001"
            ],
            [
              {
                "$edn": "kw",
                "name": "pay"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "hourly-wage-minor"
                    },
                    3000
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "monthly-hours"
                    },
                    160
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "displayed-monthly-minor"
                    },
                    480000
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "currency"
                    },
                    "JPY"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "employer-did"
              },
              "did:web:example-logistics.example"
            ],
            [
              {
                "$edn": "kw",
                "name": "location"
              },
              "Tokyo"
            ]
          ]
        }
      ]
    ]
  }
] as const;
