// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/yakuwari.edn",
  "sourceSha256": "0e73a279dcd71f73b1e25dddde714a361928c98597fc7af6daa430abada1c5d9",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AwaiSecuritiesOpsYakuwariRecord",
  "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
  "AwaiSecuritiesOpsYakuwariYakuwariRunnersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 17
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 17
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 8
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
    "objectApiName": "AwaiSecuritiesOpsYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#root",
      "yakuwariCapabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\",\":note\":\"Only the holder's request and received-message files in workspace/inbox and the profile's fixtures; no credentials, market data or network access\"},{\":capability\":\":review_source\",\":decision\":\":autonomous\",\":note\":\"Checks and reconciliations of the holder's own messages only; no approval minting\"},{\":capability\":\":draft_artifact\",\":decision\":\":autonomous\",\":note\":\"Settlement-instruction drafts and reconciliation records in its own host-local workspace; a draft is not an order or a sent message\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"Own job evidence only; no settlement or paid-work claim\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\",\":note\":\"No message to a custodian, CSD, broker, SWIFTNet or any other party\"},{\":capability\":\":publish\",\":decision\":\":blocked\"},{\":capability\":\":spend\",\":decision\":\":blocked\",\":note\":\"No purchase, order or fee of any kind\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\",\":note\":\"No order, delivery, receipt instruction to a third party, payment or trade\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\",\":note\":\"No signing of messages or transactions\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":itonami-agent\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": "Only the holder's request and received-message files in workspace/inbox and the profile's fixtures; no credentials, market data or network access"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":review_source",
      "decision": ":autonomous",
      "note": "Checks and reconciliations of the holder's own messages only; no approval minting"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":draft_artifact",
      "decision": ":autonomous",
      "note": "Settlement-instruction drafts and reconciliation records in its own host-local workspace; a draft is not an order or a sent message"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "Own job evidence only; no settlement or paid-work claim"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": "No message to a custodian, CSD, broker, SWIFTNet or any other party"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": "No purchase, order or fee of any kind"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": "No order, delivery, receipt instruction to a third party, payment or trade"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[10]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[10]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[11]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[11]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[12]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[12]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[13]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[13]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[14]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[14]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": "No signing of messages or transactions"
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[15]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[15]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[16]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/capabilities[16]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiSecuritiesOpsYakuwariYakuwariRunnersItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/yakuwari.edn#:yakuwari/runners[0]",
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Only the holder's request and received-message files in workspace/inbox and the profile's fixtures; no credentials, market data or network access"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Checks and reconciliations of the holder's own messages only; no approval minting"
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
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Settlement-instruction drafts and reconciliation records in its own host-local workspace; a draft is not an order or a sent message"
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
                  "Own job evidence only; no settlement or paid-work claim"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "No message to a custodian, CSD, broker, SWIFTNet or any other party"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "No purchase, order or fee of any kind"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "No order, delivery, receipt instruction to a third party, payment or trade"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "No signing of messages or transactions"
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
