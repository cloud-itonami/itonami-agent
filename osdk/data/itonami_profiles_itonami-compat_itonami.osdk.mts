// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/itonami-compat/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/itonami-compat/itonami.edn",
  "sourceSha256": "24507323ec41da2d0fe2e062bee15637865f3acb4ee2986c21b088a0c94ec2d6",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItonamiCompatItonamiRecord"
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ItonamiCompatItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/itonami.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/itonami.edn#root",
      "agentKind": ":worker",
      "authority": "{\":default-decision\":\":approval-required\",\":ref\":\"yakuwari.edn\",\":source\":\":yakuwari\"}",
      "bundle": "{\":cid\":\"bafkreict6dkooxq2uhp3zbe6ojms3qs2xibx22ove5hagg6mvviyvxjmvm\",\":files\":6}",
      "capabilities": "[]",
      "cron": true,
      "ids": "{\":repo\":\"cloud-itonami/itonami-agent\"}",
      "inference": "{\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"],\":rails\":[\":murakumo\"]}",
      "invocation": ":resident",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "orgWorld": ":host",
      "placement": "{\":inference-rail\":\":murakumo\",\":mode\":\":local\"}",
      "profileDescription": "Hermes-compatibility implementer for itonami-agent (1 tick = 1 gap item = at most 1 PR)",
      "profileId": "itonami-compat",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":hermes\"}",
      "state": "{\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\",\":workspace\":\":host-local\"}"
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
                "name": "ref"
              },
              "yakuwari.edn"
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
              "bafkreict6dkooxq2uhp3zbe6ojms3qs2xibx22ove5hagg6mvviyvxjmvm"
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
          "name": "capabilities"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        true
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
              "cloud-itonami/itonami-agent"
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
            ],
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
            ]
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
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "world"
        },
        {
          "$edn": "kw",
          "name": "host"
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
                "name": "inference-rail"
              },
              {
                "$edn": "kw",
                "name": "murakumo"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "local"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "description"
        },
        "Hermes-compatibility implementer for itonami-agent (1 tick = 1 gap item = at most 1 PR)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "itonami-compat"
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
                "name": "hermes"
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
            ],
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              {
                "$edn": "kw",
                "name": "host-local"
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
