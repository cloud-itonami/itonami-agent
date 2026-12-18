// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: otehon/test/fixtures/itonami-ok/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "otehon/test/fixtures/itonami-ok/itonami.edn",
  "sourceSha256": "3802807db79416ff3d0f82f4699433bdc550b994d6e0136661b959e154e65d9f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItonamiOkItonamiRecord",
  "ItonamiOkItonamiCapabilitiesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agent/kind",
    "keyKind": "keyword",
    "namespace": "agent",
    "localName": "kind",
    "osdkProperty": "agentKind",
    "occurrences": 1
  },
  {
    "ednKey": ":authorities",
    "keyKind": "keyword",
    "localName": "authorities",
    "osdkProperty": "authorities",
    "occurrences": 1
  },
  {
    "ednKey": ":authority",
    "keyKind": "keyword",
    "localName": "authority",
    "osdkProperty": "authority",
    "occurrences": 1
  },
  {
    "ednKey": ":bundle",
    "keyKind": "keyword",
    "localName": "bundle",
    "osdkProperty": "bundle",
    "occurrences": 1
  },
  {
    "ednKey": ":capabilities",
    "keyKind": "keyword",
    "localName": "capabilities",
    "osdkProperty": "capabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 6
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 1
  },
  {
    "ednKey": ":cron?",
    "keyKind": "keyword",
    "localName": "cron?",
    "osdkProperty": "cron",
    "occurrences": 1
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 6
  },
  {
    "ednKey": ":default-decision",
    "keyKind": "keyword",
    "localName": "default-decision",
    "osdkProperty": "defaultDecision",
    "occurrences": 1
  },
  {
    "ednKey": ":deny-hosts",
    "keyKind": "keyword",
    "localName": "deny-hosts",
    "osdkProperty": "denyHosts",
    "occurrences": 1
  },
  {
    "ednKey": ":engine",
    "keyKind": "keyword",
    "localName": "engine",
    "osdkProperty": "engine",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":ids",
    "keyKind": "keyword",
    "localName": "ids",
    "osdkProperty": "ids",
    "occurrences": 1
  },
  {
    "ednKey": ":inference",
    "keyKind": "keyword",
    "localName": "inference",
    "osdkProperty": "inference",
    "occurrences": 1
  },
  {
    "ednKey": ":inference-rail",
    "keyKind": "keyword",
    "localName": "inference-rail",
    "osdkProperty": "inferenceRail",
    "occurrences": 1
  },
  {
    "ednKey": ":invocation",
    "keyKind": "keyword",
    "localName": "invocation",
    "osdkProperty": "invocation",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami/schema",
    "keyKind": "keyword",
    "namespace": "itonami",
    "localName": "schema",
    "osdkProperty": "itonamiSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":mode",
    "keyKind": "keyword",
    "localName": "mode",
    "osdkProperty": "mode",
    "occurrences": 1
  },
  {
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 1
  },
  {
    "ednKey": ":org/path",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "path",
    "osdkProperty": "orgPath",
    "occurrences": 1
  },
  {
    "ednKey": ":org/world",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "world",
    "osdkProperty": "orgWorld",
    "occurrences": 1
  },
  {
    "ednKey": ":placement",
    "keyKind": "keyword",
    "localName": "placement",
    "osdkProperty": "placement",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/description",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "description",
    "osdkProperty": "profileDescription",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":rails",
    "keyKind": "keyword",
    "localName": "rails",
    "osdkProperty": "rails",
    "occurrences": 1
  },
  {
    "ednKey": ":ref",
    "keyKind": "keyword",
    "localName": "ref",
    "osdkProperty": "ref",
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
    "ednKey": ":results",
    "keyKind": "keyword",
    "localName": "results",
    "osdkProperty": "results",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":scheduler",
    "keyKind": "keyword",
    "localName": "scheduler",
    "osdkProperty": "scheduler",
    "occurrences": 1
  },
  {
    "ednKey": ":secrets",
    "keyKind": "keyword",
    "localName": "secrets",
    "osdkProperty": "secrets",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 1
  },
  {
    "ednKey": ":workspace",
    "keyKind": "keyword",
    "localName": "workspace",
    "osdkProperty": "workspace",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/id",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "id",
    "osdkProperty": "yakuwariId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ItonamiOkItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#root",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "profileId": "itonami-ok",
      "profileDescription": "Otehon fixture: digest worker",
      "agentKind": ":worker",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "placement": "{\":mode\":\":local\",\":order\":[\":local\"],\":inference-rail\":\":murakumo\"}",
      "inference": "{\":rails\":[\":murakumo\"],\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"]}",
      "state": "{\":workspace\":\":host-local\",\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\"}",
      "bundle": "{\":cid\":\"bafkreigffdu5573by7t5l2l7m3edo5tcqdfen4jco6pg7xsrce2rdofpxy\",\":files\":6}",
      "ids": "{\":repo\":\"kotoba-lang/itonami-agent\",\":yakuwari/id\":\"itonami-ok\"}",
      "authority": "{\":default-decision\":\":approval-required\",\":source\":\":yakuwari\",\":ref\":\"yakuwari.edn\"}",
      "capabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\"},{\":capability\":\":write_workspace\",\":decision\":\":autonomous\"},{\":capability\":\":publish_external\",\":decision\":\":approval-required\"},{\":capability\":\":draft_reply\",\":decision\":\":propose\"},{\":capability\":\":post_voice\",\":decision\":\":voice-required\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"}]",
      "orgWorld": ":awai",
      "orgPath": "[\":etzhayyim\",\":awai\",\":cloud-itonami\"]",
      "invocation": ":resident",
      "cron": true
    }
  },
  {
    "objectApiName": "ItonamiOkItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[0]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "ItonamiOkItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[1]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[1]",
      "capability": ":write_workspace",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "ItonamiOkItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[2]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[2]",
      "capability": ":publish_external",
      "decision": ":approval-required"
    }
  },
  {
    "objectApiName": "ItonamiOkItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[3]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[3]",
      "capability": ":draft_reply",
      "decision": ":propose"
    }
  },
  {
    "objectApiName": "ItonamiOkItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[4]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[4]",
      "capability": ":post_voice",
      "decision": ":voice-required"
    }
  },
  {
    "objectApiName": "ItonamiOkItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[5]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/itonami.edn#:capabilities[5]",
      "capability": ":git_push",
      "decision": ":blocked"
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
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "itonami-ok"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "description"
        },
        "Otehon fixture: digest worker"
      ],
      [
        {
          "$edn": "kw",
          "ns": "agent",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "worker"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              {
                "$edn": "kw",
                "name": "itonami-agent"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "scheduler"
              },
              {
                "$edn": "kw",
                "name": "itonami"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "placement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "order"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "local"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "inference-rail"
              },
              {
                "$edn": "kw",
                "name": "murakumo"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "inference"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "rails"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "murakumo"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "authorities"
              },
              {
                "$edn": "vec",
                "items": [
                  "api.murakumo.cloud"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "deny-hosts"
              },
              {
                "$edn": "vec",
                "items": [
                  "openrouter.ai"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "state"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              {
                "$edn": "kw",
                "name": "host-local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "results"
              },
              {
                "$edn": "kw",
                "name": "cid-receipts"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "secrets"
              },
              {
                "$edn": "kw",
                "name": "never-leave-host"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "bundle"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cid"
              },
              "bafkreigffdu5573by7t5l2l7m3edo5tcqdfen4jco6pg7xsrce2rdofpxy"
            ],
            [
              {
                "$edn": "kw",
                "name": "files"
              },
              6
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "ids"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "kotoba-lang/itonami-agent"
            ],
            [
              {
                "$edn": "kw",
                "ns": "yakuwari",
                "name": "id"
              },
              "itonami-ok"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "authority"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "default-decision"
              },
              {
                "$edn": "kw",
                "name": "approval-required"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "source"
              },
              {
                "$edn": "kw",
                "name": "yakuwari"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "ref"
              },
              "yakuwari.edn"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "capabilities"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "read_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "write_workspace"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "publish_external"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "approval-required"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "draft_reply"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "propose"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "post_voice"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "voice-required"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "git_push"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
          "ns": "org",
          "name": "world"
        },
        {
          "$edn": "kw",
          "name": "awai"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "path"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "etzhayyim"
            },
            {
              "$edn": "kw",
              "name": "awai"
            },
            {
              "$edn": "kw",
              "name": "cloud-itonami"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "invocation"
        },
        {
          "$edn": "kw",
          "name": "resident"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        true
      ]
    ]
  }
] as const;
