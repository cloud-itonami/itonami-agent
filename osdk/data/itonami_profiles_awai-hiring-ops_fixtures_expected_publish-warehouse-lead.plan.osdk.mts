// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
  "sourceSha256": "7809ba7d2965cda692f1a1073b7ea2eaecc78b3f9a83a02336ba65169061daa6",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedPublishWarehouseLeadPlanRecord",
  "ExpectedPublishWarehouseLeadPlanSourcesItem",
  "ExpectedPublishWarehouseLeadPlanChecksItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":$type",
    "keyKind": "keyword",
    "localName": "$type",
    "osdkProperty": "type",
    "occurrences": 1
  },
  {
    "ednKey": ":actor",
    "keyKind": "keyword",
    "localName": "actor",
    "osdkProperty": "actor",
    "occurrences": 1
  },
  {
    "ednKey": ":actorBoundary",
    "keyKind": "keyword",
    "localName": "actorBoundary",
    "osdkProperty": "actorboundary",
    "occurrences": 1
  },
  {
    "ednKey": ":actorDid",
    "keyKind": "keyword",
    "localName": "actorDid",
    "osdkProperty": "actordid",
    "occurrences": 1
  },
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
    "ednKey": ":collection",
    "keyKind": "keyword",
    "localName": "collection",
    "osdkProperty": "collection",
    "occurrences": 1
  },
  {
    "ednKey": ":computedAt",
    "keyKind": "keyword",
    "localName": "computedAt",
    "osdkProperty": "computedat",
    "occurrences": 1
  },
  {
    "ednKey": ":constitutionalStatus",
    "keyKind": "keyword",
    "localName": "constitutionalStatus",
    "osdkProperty": "constitutionalstatus",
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
    "ednKey": ":displayedMonthlyMinor",
    "keyKind": "keyword",
    "localName": "displayedMonthlyMinor",
    "osdkProperty": "displayedmonthlyminor",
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
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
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
    "ednKey": ":employerDid",
    "keyKind": "keyword",
    "localName": "employerDid",
    "osdkProperty": "employerdid",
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
    "ednKey": ":gates",
    "keyKind": "keyword",
    "localName": "gates",
    "osdkProperty": "gates",
    "occurrences": 1
  },
  {
    "ednKey": ":index-target",
    "keyKind": "keyword",
    "localName": "index-target",
    "osdkProperty": "indexTarget",
    "occurrences": 1
  },
  {
    "ednKey": ":isic-6399",
    "keyKind": "keyword",
    "localName": "isic-6399",
    "osdkProperty": "isic6399",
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
    "ednKey": ":legacyCell",
    "keyKind": "keyword",
    "localName": "legacyCell",
    "osdkProperty": "legacycell",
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
    "ednKey": ":location",
    "keyKind": "keyword",
    "localName": "location",
    "osdkProperty": "location",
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
    "ednKey": ":occupationIsco",
    "keyKind": "keyword",
    "localName": "occupationIsco",
    "osdkProperty": "occupationisco",
    "occurrences": 1
  },
  {
    "ednKey": ":op",
    "keyKind": "keyword",
    "localName": "op",
    "osdkProperty": "op",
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
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 2
  },
  {
    "ednKey": ":paths",
    "keyKind": "keyword",
    "localName": "paths",
    "osdkProperty": "paths",
    "occurrences": 1
  },
  {
    "ednKey": ":phase",
    "keyKind": "keyword",
    "localName": "phase",
    "osdkProperty": "phase",
    "occurrences": 1
  },
  {
    "ednKey": ":postingId",
    "keyKind": "keyword",
    "localName": "postingId",
    "osdkProperty": "postingid",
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
    "ednKey": ":record",
    "keyKind": "keyword",
    "localName": "record",
    "osdkProperty": "record",
    "occurrences": 1
  },
  {
    "ednKey": ":recruit",
    "keyKind": "keyword",
    "localName": "recruit",
    "osdkProperty": "recruit",
    "occurrences": 2
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 3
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
    "ednKey": ":requestId",
    "keyKind": "keyword",
    "localName": "requestId",
    "osdkProperty": "requestid",
    "occurrences": 1
  },
  {
    "ednKey": ":required-gates",
    "keyKind": "keyword",
    "localName": "required-gates",
    "osdkProperty": "requiredGates",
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
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 7
  },
  {
    "ednKey": ":rkey",
    "keyKind": "keyword",
    "localName": "rkey",
    "osdkProperty": "rkey",
    "occurrences": 2
  },
  {
    "ednKey": ":scaffold",
    "keyKind": "keyword",
    "localName": "scaffold",
    "osdkProperty": "scaffold",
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
    "occurrences": 3
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 7
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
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
    "objectApiName": "ExpectedPublishWarehouseLeadPlanRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#root",
      "openPoints": "[\"Published to the host-local posting index only. Not posted to LinkedIn, Indeed or any job board; the user posts the announcement themselves (ADR 0043 D2, D3).\",\"recruit attestations are the operator's statements; this profile records them and does not verify them.\",\"Only the user's own company's hiring (ADR 0043 S1). Publishing for other employers is 特定募集情報等提供 (S3) and waits on owner decision O1.\"]",
      "requestId": "publish-warehouse-lead",
      "sources": "[{\":request-sha256\":\"ee1207454f0fba6f8ae4e6421e466eb4558f2bb13c85548b0f8be63d6e936a91\"}]",
      "indexTarget": ":local-index",
      "checks": "[{\":check\":\":hiring/own-company\",\":source\":\":s1\",\":result\":\":pass\"},{\":check\":\":hiring/fixture-or-own-data\",\":source\":\":s1\",\":result\":\":pass\"},{\":check\":\":hiring/local-index-only\",\":source\":\":s1\",\":result\":\":pass\"},{\":check\":\":isic-6399/stale-vacancy\",\":source\":\":isic-6399\",\":result\":\":pass\"},{\":check\":\":isic-6399/ad-content-discriminatory\",\":source\":\":isic-6399\",\":result\":\":pass\"},{\":check\":\":isic-6399/displayed-compensation-mismatch\",\":source\":\":isic-6399\",\":result\":\":pass\"},{\":check\":\":isic-6399/source-consent-unverified\",\":source\":\":isic-6399\",\":result\":\":pass\"}]",
      "kind": "awai.hiring-draft/1",
      "recruit": "{\":status\":\":ready\",\":required-gates\":[\":council-charter-attestation\",\":no-platform-held-key-baseline\",\":no-probing-baseline\",\":murakumo-only-inference-baseline\",\":did-primary-baseline\",\":append-only-gate-baseline\",\":kotoba-only-substrate-baseline\"],\":missing-gates\":[],\":effects\":[{\":op\":\":mst/put-record\",\":actor\":\"did:web:recruit.etzhayyim.com\",\":collection\":\"com.etzhayyim.recruit.jobposting\",\":rkey\":\"posting-002\",\":record\":{\":$type\":\"com.etzhayyim.recruit.jobposting\",\":requirements\":{\":experience-years\":2,\":work-hours\":\"shift\"},\":employer\":\"Example Logistics KK\",\":employerDid\":\"did:web:example-logistics.example\",\":rkey\":\"posting-002\",\":actorBoundary\":\"cljc-migration-scaffold\",\":legacyCell\":\"com-etzhayyim-apps-recruit-jobPosting\",\":phase\":\":event\",\":computedAt\":\"2026-11-18T10:00:00+09:00\",\":title\":\"Warehouse Shift Lead\",\":currency\":\"JPY\",\":requestId\":\"publish-warehouse-lead\",\":constitutionalStatus\":\"attested-plan\",\":actorDid\":\"did:web:recruit.etzhayyim.com\",\":displayedMonthlyMinor\":255000,\":occupationIsco\":\"4321\",\":scaffold\":true,\":location\":\"Osaka\",\":postingId\":\"posting-002\"}}]}",
      "artifact": "{\":type\":\":job-announcement\",\":body-sha256\":\"a804e8995af3247e72801d45c6df1d38a2c6449f3b59139493975ba5e8aaa1d4\"}",
      "domain": ":hiring",
      "sent": false,
      "producedBy": "{\":profile\":\"awai-hiring-ops\",\":gates\":{\":recruit\":{\":repo\":\"cloud-itonami/recruit\",\":path\":\"src/recruit/murakumo.kotoba\",\":sha\":\"cacff0c10f05215e67e886c8e9cb91a3ba9fbd01\"},\":isic-6399\":{\":repo\":\"network-awai/app-itonami-cloud-itonami-isic-6399\",\":path\":\"src/jobsearchops/governor.cljk\",\":sha\":\"6f076c10456a1f34d10d96b8609e317abcdf7554\"},\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.bytes\"],\":sha\":\"2e3b9ef25f06ef98924daa450c36da1b7c712189\"}}}"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:sources[0]",
      "requestSha256": "ee1207454f0fba6f8ae4e6421e466eb4558f2bb13c85548b0f8be63d6e936a91"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[0]",
      "check": ":hiring/own-company",
      "source": ":s1",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[1]",
      "check": ":hiring/fixture-or-own-data",
      "source": ":s1",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[2]",
      "check": ":hiring/local-index-only",
      "source": ":s1",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[3]",
      "check": ":isic-6399/stale-vacancy",
      "source": ":isic-6399",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[4]",
      "check": ":isic-6399/ad-content-discriminatory",
      "source": ":isic-6399",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[5]",
      "check": ":isic-6399/displayed-compensation-mismatch",
      "source": ":isic-6399",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedPublishWarehouseLeadPlanChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/publish-warehouse-lead.plan.edn#:checks[6]",
      "check": ":isic-6399/source-consent-unverified",
      "source": ":isic-6399",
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
            "Published to the host-local posting index only. Not posted to LinkedIn, Indeed or any job board; the user posts the announcement themselves (ADR 0043 D2, D3).",
            "recruit attestations are the operator's statements; this profile records them and does not verify them.",
            "Only the user's own company's hiring (ADR 0043 S1). Publishing for other employers is 特定募集情報等提供 (S3) and waits on owner decision O1."
          ]
        }
      ],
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
                  "ee1207454f0fba6f8ae4e6421e466eb4558f2bb13c85548b0f8be63d6e936a91"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "index-target"
        },
        {
          "$edn": "kw",
          "name": "local-index"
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
                "name": "required-gates"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "council-charter-attestation"
                  },
                  {
                    "$edn": "kw",
                    "name": "no-platform-held-key-baseline"
                  },
                  {
                    "$edn": "kw",
                    "name": "no-probing-baseline"
                  },
                  {
                    "$edn": "kw",
                    "name": "murakumo-only-inference-baseline"
                  },
                  {
                    "$edn": "kw",
                    "name": "did-primary-baseline"
                  },
                  {
                    "$edn": "kw",
                    "name": "append-only-gate-baseline"
                  },
                  {
                    "$edn": "kw",
                    "name": "kotoba-only-substrate-baseline"
                  }
                ]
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
            ],
            [
              {
                "$edn": "kw",
                "name": "effects"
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
                          "name": "op"
                        },
                        {
                          "$edn": "kw",
                          "ns": "mst",
                          "name": "put-record"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "actor"
                        },
                        "did:web:recruit.etzhayyim.com"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "collection"
                        },
                        "com.etzhayyim.recruit.jobposting"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "rkey"
                        },
                        "posting-002"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "record"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "$type"
                              },
                              "com.etzhayyim.recruit.jobposting"
                            ],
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
                                "name": "employerDid"
                              },
                              "did:web:example-logistics.example"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "rkey"
                              },
                              "posting-002"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "actorBoundary"
                              },
                              "cljc-migration-scaffold"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "legacyCell"
                              },
                              "com-etzhayyim-apps-recruit-jobPosting"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "phase"
                              },
                              {
                                "$edn": "kw",
                                "name": "event"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "computedAt"
                              },
                              "2026-11-18T10:00:00+09:00"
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
                                "name": "currency"
                              },
                              "JPY"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "requestId"
                              },
                              "publish-warehouse-lead"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "constitutionalStatus"
                              },
                              "attested-plan"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "actorDid"
                              },
                              "did:web:recruit.etzhayyim.com"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "displayedMonthlyMinor"
                              },
                              255000
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "occupationIsco"
                              },
                              "4321"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "scaffold"
                              },
                              true
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "location"
                              },
                              "Osaka"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "postingId"
                              },
                              "posting-002"
                            ]
                          ]
                        }
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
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
                "name": "job-announcement"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "a804e8995af3247e72801d45c6df1d38a2c6449f3b59139493975ba5e8aaa1d4"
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
          "name": "hiring"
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
              "awai-hiring-ops"
            ],
            [
              {
                "$edn": "kw",
                "name": "gates"
              },
              {
                "$edn": "map",
                "entries": [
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
                            "name": "repo"
                          },
                          "cloud-itonami/recruit"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "path"
                          },
                          "src/recruit/murakumo.kotoba"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "sha"
                          },
                          "cacff0c10f05215e67e886c8e9cb91a3ba9fbd01"
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "isic-6399"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "repo"
                          },
                          "network-awai/app-itonami-cloud-itonami-isic-6399"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "path"
                          },
                          "src/jobsearchops/governor.cljk"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "sha"
                          },
                          "6f076c10456a1f34d10d96b8609e317abcdf7554"
                        ]
                      ]
                    }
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
            ]
          ]
        }
      ]
    ]
  }
] as const;
