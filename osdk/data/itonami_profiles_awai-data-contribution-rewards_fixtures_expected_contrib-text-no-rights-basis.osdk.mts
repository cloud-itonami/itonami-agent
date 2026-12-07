// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-text-no-rights-basis.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-text-no-rights-basis.edn",
  "sourceSha256": "c3d2d671792a41f82e70ae145055204c61d57d3f9072c5d1ca95799e8e9bcef0",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedContribTextNoRightsBasisRecord"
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
    "objectApiName": "ExpectedContribTextNoRightsBasisRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-text-no-rights-basis.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-text-no-rights-basis.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-data-contribution-rewards/fixtures/expected/contrib-text-no-rights-basis.edn#root",
      "outcome": ":refused",
      "stage": ":rights",
      "error": ":unsupported-rights-basis"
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
          "name": "unsupported-rights-basis"
        }
      ]
    ]
  }
] as const;
