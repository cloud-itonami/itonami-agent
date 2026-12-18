// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-post-withdrawn.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-post-withdrawn.edn",
  "sourceSha256": "c7e21f8641868320c3c8acbcc1be70c66d5cd9322e7d3bb7caf77b441297e013",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedContribPostWithdrawnRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":error",
    "keyKind": "keyword",
    "localName": "error",
    "osdkProperty": "error",
    "occurrences": 1
  },
  {
    "ednKey": ":outcome",
    "keyKind": "keyword",
    "localName": "outcome",
    "osdkProperty": "outcome",
    "occurrences": 1
  },
  {
    "ednKey": ":stage",
    "keyKind": "keyword",
    "localName": "stage",
    "osdkProperty": "stage",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedContribPostWithdrawnRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-post-withdrawn.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-post-withdrawn.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-post-withdrawn.edn#root",
      "outcome": ":refused",
      "stage": ":training-use",
      "error": ":withdrawn-before-epoch"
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
          "name": "outcome"
        },
        {
          "$edn": "kw",
          "name": "refused"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "stage"
        },
        {
          "$edn": "kw",
          "name": "training-use"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "error"
        },
        {
          "$edn": "kw",
          "name": "withdrawn-before-epoch"
        }
      ]
    ]
  }
] as const;
