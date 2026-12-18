// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-op-approver/policy/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-op-approver/policy/yakuwari.edn",
  "sourceSha256": "ba2b5bd9404a50fcdab07d075fbd99781ccc10e6c4c133443a65b053d46819e8",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PolicyYakuwariRecord3",
  "PolicyYakuwariYakuwariCapabilitiesItem3",
  "PolicyYakuwariYakuwariRunnersItem3"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 18
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 18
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
    "objectApiName": "PolicyYakuwariRecord3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#root",
      "yakuwariCapabilities": "[{\":capability\":\":review_source\",\":decision\":\":autonomous\",\":note\":\"Only the request and evidence the broker supplies; no credentials or network access\"},{\":capability\":\":judge_operation\",\":decision\":\":autonomous\",\":note\":\"Returns one allow or deny verdict for one operation; a verdict is not authority and cannot widen delegated scope; deny when the requester is this profile\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"Own verdict evidence only\"},{\":capability\":\":read_source\",\":decision\":\":blocked\"},{\":capability\":\":draft_artifact\",\":decision\":\":blocked\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\"},{\":capability\":\":publish\",\":decision\":\":blocked\"},{\":capability\":\":spend\",\":decision\":\":blocked\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":itonami-agent\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":review_source",
      "decision": ":autonomous",
      "note": "Only the request and evidence the broker supplies; no credentials or network access"
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":judge_operation",
      "decision": ":autonomous",
      "note": "Returns one allow or deny verdict for one operation; a verdict is not authority and cannot widen delegated scope; deny when the requester is this profile"
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "Own verdict evidence only"
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":read_source",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":draft_artifact",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[10]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[10]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[11]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[11]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[12]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[12]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[13]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[13]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[14]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[14]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[15]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[15]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[16]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[16]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariCapabilitiesItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[17]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/capabilities[17]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "PolicyYakuwariYakuwariRunnersItem3",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-op-approver/policy/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":itonami-agent",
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Only the request and evidence the broker supplies; no credentials or network access"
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
                    "name": "judge_operation"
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
                  "Returns one allow or deny verdict for one operation; a verdict is not authority and cannot widen delegated scope; deny when the requester is this profile"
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
                    "name": "record_local_receipt"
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
                  "Own verdict evidence only"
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
                    "name": "draft_artifact"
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
                    "name": "delegate_task"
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
                    "name": "external_messaging"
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
                    "name": "publish"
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
                    "name": "spend"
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
                    "name": "transfer_funds"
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
                    "name": "storage_upload"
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
                    "name": "delete_data"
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
                    "name": "manage_services"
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
                    "name": "itonami-agent"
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
