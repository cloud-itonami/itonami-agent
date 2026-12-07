// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-hiring-ops/fixtures/expected/refused-candidate-match.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-hiring-ops/fixtures/expected/refused-candidate-match.refusal.edn",
  "sourceSha256": "62d37f378da6c131a2f6480bc4fe289b4de291a4ee661c7a886ba1fd67c9b635",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedRefusedCandidateMatchRefusalRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":detail",
    "keyKind": "keyword",
    "localName": "detail",
    "osdkProperty": "detail",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":reason",
    "keyKind": "keyword",
    "localName": "reason",
    "osdkProperty": "reason",
    "occurrences": 1
  },
  {
    "ednKey": ":request/id",
    "keyKind": "keyword",
    "namespace": "request",
    "localName": "id",
    "osdkProperty": "requestId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedRefusedCandidateMatchRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/refused-candidate-match.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/refused-candidate-match.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-hiring-ops/fixtures/expected/refused-candidate-match.refusal.edn#root",
      "requestId": "refused-candidate-match",
      "kind": ":match-candidates",
      "reason": ":unsupported-kind",
      "detail": "supported kinds: :publish :search"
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
          "ns": "request",
          "name": "id"
        },
        "refused-candidate-match"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "match-candidates"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "reason"
        },
        {
          "$edn": "kw",
          "name": "unsupported-kind"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "detail"
        },
        "supported kinds: :publish :search"
      ]
    ]
  }
] as const;
