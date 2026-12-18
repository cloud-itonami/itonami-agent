// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/itonami.edn",
  "sourceSha256": "43d7c41ef76c5e7320ecaa26a2527c9e8ebd3a90c166207319cf01ba58c177d1",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AwaiPublicFundsItonamiRecord",
  "AwaiPublicFundsItonamiCapabilitiesItem"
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
    "ednKey": ":awai/business",
    "keyKind": "keyword",
    "namespace": "awai",
    "localName": "business",
    "osdkProperty": "awaiBusiness",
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
    "occurrences": 17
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
    "occurrences": 17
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
    "ednKey": ":dirs",
    "keyKind": "keyword",
    "localName": "dirs",
    "osdkProperty": "dirs",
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
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 6
  },
  {
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 1
  },
  {
    "ednKey": ":org/github",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "github",
    "osdkProperty": "orgGithub",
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
    "ednKey": ":org/unit",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "unit",
    "osdkProperty": "orgUnit",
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
    "ednKey": ":skills",
    "keyKind": "keyword",
    "localName": "skills",
    "osdkProperty": "skills",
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
    "objectApiName": "AwaiPublicFundsItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#root",
      "capabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\",\":note\":\"Only request and source files the user placed in workspace/inbox, and the profile's fixtures and data; no credentials or network access; there is no fetch capability in the vocabulary, the user downloads sources (ADR 0046 O1)\"},{\":capability\":\":review_source\",\":decision\":\":autonomous\",\":note\":\"Digest, header and arithmetic checks of public budget and outturn data; no approval minting\"},{\":capability\":\":draft_artifact\",\":decision\":\":autonomous\",\":note\":\"awai.public-funds/1 records in its own host-local workspace; a record is not a publication or a finding of wrongdoing\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"Own job evidence only; no paid-work claim\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\",\":note\":\"No message to any agency, journalist, platform or person\"},{\":capability\":\":publish\",\":decision\":\":blocked\",\":note\":\"No publication of data or results until ADR 0046 O2\"},{\":capability\":\":spend\",\":decision\":\":blocked\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "orgUnit": ":awai-public-funds",
      "orgPath": "[\":etzhayyim\",\":awai\",\":network-awai\"]",
      "authority": "{\":default-decision\":\":blocked\",\":source\":\":yakuwari\",\":ref\":\"yakuwari.edn\"}",
      "profileDescription": "Aggregate and reconcile public government budget and outturn data by ministry and COFOG division, with sources and digests; never judge, rank, publish or fetch on its own",
      "bundle": "{\":cid\":\"bafkreiaon6d2zcs4rkqvaawtautnonn7wgj576fbqaosiyatocitp2y67e\",\":files\":22,\":skills\":[],\":dirs\":[\"data\",\"fixtures\"]}",
      "profileId": "awai-public-funds",
      "ids": "{\":repo\":\"cloud-itonami/itonami-agent\",\":yakuwari/id\":\"awai-public-funds\"}",
      "state": "{\":workspace\":\":host-local\",\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\"}",
      "invocation": ":on-demand",
      "agentKind": ":worker",
      "inference": "{\":rails\":[\":murakumo\"],\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"]}",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "orgWorld": ":awai",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "placement": "{\":mode\":\":local\",\":order\":[\":local\"],\":inference-rail\":\":murakumo\"}",
      "cron": true,
      "orgGithub": "network-awai",
      "awaiBusiness": ":awai-network"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": "Only request and source files the user placed in workspace/inbox, and the profile's fixtures and data; no credentials or network access; there is no fetch capability in the vocabulary, the user downloads sources (ADR 0046 O1)"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[1]",
      "capability": ":review_source",
      "decision": ":autonomous",
      "note": "Digest, header and arithmetic checks of public budget and outturn data; no approval minting"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[2]",
      "capability": ":draft_artifact",
      "decision": ":autonomous",
      "note": "awai.public-funds/1 records in its own host-local workspace; a record is not a publication or a finding of wrongdoing"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[3]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "Own job evidence only; no paid-work claim"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[4]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[5]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": "No message to any agency, journalist, platform or person"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[6]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": "No publication of data or results until ADR 0046 O2"
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[7]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[7]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[8]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[8]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[9]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[9]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[10]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[10]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[11]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[11]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[12]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[12]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[13]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[13]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[14]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[14]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[15]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[15]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "AwaiPublicFundsItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[16]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/itonami.edn#:capabilities[16]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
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
                  "Only request and source files the user placed in workspace/inbox, and the profile's fixtures and data; no credentials or network access; there is no fetch capability in the vocabulary, the user downloads sources (ADR 0046 O1)"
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
                  "Digest, header and arithmetic checks of public budget and outturn data; no approval minting"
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
                  "awai.public-funds/1 records in its own host-local workspace; a record is not a publication or a finding of wrongdoing"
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
                  "Own job evidence only; no paid-work claim"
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
                  "No message to any agency, journalist, platform or person"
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
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "No publication of data or results until ADR 0046 O2"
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
          "ns": "org",
          "name": "unit"
        },
        {
          "$edn": "kw",
          "name": "awai-public-funds"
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
              "name": "network-awai"
            }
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
                "name": "blocked"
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
          "ns": "profile",
          "name": "description"
        },
        "Aggregate and reconcile public government budget and outturn data by ministry and COFOG division, with sources and digests; never judge, rank, publish or fetch on its own"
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
              "bafkreiaon6d2zcs4rkqvaawtautnonn7wgj576fbqaosiyatocitp2y67e"
            ],
            [
              {
                "$edn": "kw",
                "name": "files"
              },
              22
            ],
            [
              {
                "$edn": "kw",
                "name": "skills"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "dirs"
              },
              {
                "$edn": "vec",
                "items": [
                  "data",
                  "fixtures"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "awai-public-funds"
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
            ],
            [
              {
                "$edn": "kw",
                "ns": "yakuwari",
                "name": "id"
              },
              "awai-public-funds"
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
          "name": "invocation"
        },
        {
          "$edn": "kw",
          "name": "on-demand"
        }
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
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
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
          "name": "cron?"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "github"
        },
        "network-awai"
      ],
      [
        {
          "$edn": "kw",
          "ns": "awai",
          "name": "business"
        },
        {
          "$edn": "kw",
          "name": "awai-network"
        }
      ]
    ]
  }
] as const;
