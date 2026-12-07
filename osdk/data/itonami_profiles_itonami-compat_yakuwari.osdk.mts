// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/itonami-compat/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/itonami-compat/yakuwari.edn",
  "sourceSha256": "436590f83217d722d9c2a85d4e5b51796233c2cc633d4af20355c81238ca27cc",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItonamiCompatYakuwariRecord",
  "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
  "ItonamiCompatYakuwariYakuwariRunnersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 10
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 10
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 3
  },
  {
    "ednKey": ":runner",
    "keyKind": "keyword",
    "localName": "runner",
    "osdkProperty": "runner",
    "occurrences": 1
  },
  {
    "ednKey": ":weight",
    "keyKind": "keyword",
    "localName": "weight",
    "osdkProperty": "weight",
    "occurrences": 1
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
    "ednKey": ":yakuwari/runners",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "runners",
    "osdkProperty": "yakuwariRunners",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ItonamiCompatYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#root",
      "yakuwariCapabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\"},{\":capability\":\":review_source\",\":decision\":\":autonomous\"},{\":capability\":\":run_local_verification\",\":decision\":\":autonomous\"},{\":capability\":\":build_unsigned\",\":decision\":\":autonomous\"},{\":capability\":\":modify_source\",\":decision\":\":autonomous\",\":note\":\"one topic branch per tick; tests must be green before the PR\"},{\":capability\":\":git_push\",\":decision\":\":autonomous\",\":note\":\"topic branch only; never main\"},{\":capability\":\":git_merge\",\":decision\":\":autonomous\",\":note\":\"only its own PR, only when run-tests is green\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":hermes\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":review_source",
      "decision": ":autonomous",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":run_local_verification",
      "decision": ":autonomous",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":build_unsigned",
      "decision": ":autonomous",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":modify_source",
      "decision": ":autonomous",
      "note": "one topic branch per tick; tests must be green before the PR"
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":git_push",
      "decision": ":autonomous",
      "note": "topic branch only; never main"
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":git_merge",
      "decision": ":autonomous",
      "note": "only its own PR, only when run-tests is green"
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiCompatYakuwariYakuwariRunnersItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/itonami-compat/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":hermes",
      "weight": 1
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
                    "name": "review_source"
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
                    "name": "run_local_verification"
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
                    "name": "build_unsigned"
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
                    "name": "modify_source"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "one topic branch per tick; tests must be green before the PR"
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
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "topic branch only; never main"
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
                    "name": "git_merge"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "only its own PR, only when run-tests is green"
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
                    "name": "use_signing_identity"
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
                    "name": "export_private_keys"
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
                    "name": "enable_cron"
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
          "ns": "yakuwari",
          "name": "runners"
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
                    "name": "runner"
                  },
                  {
                    "$edn": "kw",
                    "name": "hermes"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "weight"
                  },
                  1
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
