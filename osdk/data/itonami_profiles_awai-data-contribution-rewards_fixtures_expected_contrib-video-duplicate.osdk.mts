// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-video-duplicate.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-video-duplicate.edn",
  "sourceSha256": "659ac1b3af16e87c157009f080181c5654b3d56dc64723e1cc1d64a16ed24971",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedContribVideoDuplicateRecord"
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
    "objectApiName": "ExpectedContribVideoDuplicateRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-video-duplicate.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-video-duplicate.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-video-duplicate.edn#root",
      "outcome": ":refused",
      "stage": ":rights",
      "error": ":duplicate-content"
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
          "name": "rights"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "error"
        },
        {
          "$edn": "kw",
          "name": "duplicate-content"
        }
      ]
    ]
  }
] as const;
