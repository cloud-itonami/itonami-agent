// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: otehon/test/fixtures/itonami-ok/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "otehon/test/fixtures/itonami-ok/yakuwari.edn",
  "sourceSha256": "410c090a236835f80866c25dbe62ff4e844d22d865ae6ed56f6327d4b42dfc02",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItonamiOkYakuwariRecord",
  "ItonamiOkYakuwariYakuwariCapabilitiesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 6
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 6
  },
  {
    "ednKey": ":yakuwari/capabilities",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "capabilities",
    "osdkProperty": "yakuwariCapabilities",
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
    "objectApiName": "ItonamiOkYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#root",
      "yakuwariId": ":itonami-ok",
      "yakuwariCapabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\"},{\":capability\":\":write_workspace\",\":decision\":\":autonomous\"},{\":capability\":\":publish_external\",\":decision\":\":approval-required\"},{\":capability\":\":draft_reply\",\":decision\":\":propose\"},{\":capability\":\":post_voice\",\":decision\":\":voice-required\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"}]"
    }
  },
  {
    "objectApiName": "ItonamiOkYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "ItonamiOkYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":write_workspace",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "ItonamiOkYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":publish_external",
      "decision": ":approval-required"
    }
  },
  {
    "objectApiName": "ItonamiOkYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":draft_reply",
      "decision": ":propose"
    }
  },
  {
    "objectApiName": "ItonamiOkYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":post_voice",
      "decision": ":voice-required"
    }
  },
  {
    "objectApiName": "ItonamiOkYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::otehon/test/fixtures/itonami-ok/yakuwari.edn#:yakuwari/capabilities[5]",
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
          "ns": "yakuwari",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "itonami-ok"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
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
      ]
    ]
  }
] as const;
