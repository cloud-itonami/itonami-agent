// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/requests/publish-warehouse-lead.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/requests/publish-warehouse-lead.edn",
  "sourceSha256": "ae75255c8090e6863e93440af201c297ee33308518aa2e163674c6ef3dc295fd",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsPublishWarehouseLeadRecord"
] as const;

export const EDN_KEY_MAPPING = [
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
    "ednKey": ":location",
    "keyKind": "keyword",
    "localName": "location",
    "osdkProperty": "location",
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
  },
  {
    "ednKey": ":work-hours",
    "keyKind": "keyword",
    "localName": "work-hours",
    "osdkProperty": "workHours",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsPublishWarehouseLeadRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/publish-warehouse-lead.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/publish-warehouse-lead.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/requests/publish-warehouse-lead.edn#root",
      "requestId": "publish-warehouse-lead",
      "announcement": "{\":call-to-action\":\"Apply through our careers page.\"}",
      "attestations": "{\":council-charter-attestation\":true,\":no-platform-held-key-baseline\":true,\":no-probing-baseline\":true,\":murakumo-only-inference-baseline\":true,\":did-primary-baseline\":true,\":append-only-gate-baseline\":true,\":kotoba-only-substrate-baseline\":true}",
      "dataOrigin": ":fixture",
      "onBehalfOf": ":own-company",
      "computedAt": "2026-11-18T10:00:00+09:00",
      "requesterOrgDid": "did:web:example-logistics.example",
      "kind": ":publish",
      "target": ":local-index",
      "posting": "{\":requirements\":{\":experience-years\":2,\":work-hours\":\"shift\"},\":employer\":\"Example Logistics KK\",\":occupation-isco\":\"4321\",\":vacancy-closed?\":false,\":requires-source-consent?\":false,\":title\":\"Warehouse Shift Lead\",\":id\":\"posting-002\",\":pay\":{\":hourly-wage-minor\":1500,\":monthly-hours\":170,\":displayed-monthly-minor\":255000,\":currency\":\"JPY\"},\":employer-did\":\"did:web:example-logistics.example\",\":location\":\"Osaka\"}"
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
        "publish-warehouse-lead"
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
                      "name": "experience-years"
                    },
                    2
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "work-hours"
                    },
                    "shift"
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
              "4321"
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
              "Warehouse Shift Lead"
            ],
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              "posting-002"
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
                    1500
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "monthly-hours"
                    },
                    170
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "displayed-monthly-minor"
                    },
                    255000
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
              "Osaka"
            ]
          ]
        }
      ]
    ]
  }
] as const;
