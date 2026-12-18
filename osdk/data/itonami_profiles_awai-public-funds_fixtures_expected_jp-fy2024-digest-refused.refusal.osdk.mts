// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-digest-refused.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-digest-refused.refusal.edn",
  "sourceSha256": "624b5b7ac6828dd24f97b293c055ecbe00de628d91567a34f3efa3ae3171ed8a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedJpFy2024DigestRefusedRefusalRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":actual",
    "keyKind": "keyword",
    "localName": "actual",
    "osdkProperty": "actual",
    "occurrences": 1
  },
  {
    "ednKey": ":declared",
    "keyKind": "keyword",
    "localName": "declared",
    "osdkProperty": "declared",
    "occurrences": 1
  },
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
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedJpFy2024DigestRefusedRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-digest-refused.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-digest-refused.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-digest-refused.refusal.edn#root",
      "requestId": "jp-fy2024-digest-refused",
      "kind": ":budget-vs-outturn",
      "reason": ":digest-mismatch",
      "detail": "a source file differs from its declared sha256",
      "source": "{\":role\":\":outturn\",\":declared\":\"0000000000000000000000000000000000000000000000000000000000000000\",\":actual\":\"3e1932534a94be40cf4af47d6cd8c6312497f1d552d210ec42e6e3a8a444e959\"}"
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
        "jp-fy2024-digest-refused"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "budget-vs-outturn"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "reason"
        },
        {
          "$edn": "kw",
          "name": "digest-mismatch"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "detail"
        },
        "a source file differs from its declared sha256"
      ],
      [
        {
          "$edn": "kw",
          "name": "source"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "role"
              },
              {
                "$edn": "kw",
                "name": "outturn"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "declared"
              },
              "0000000000000000000000000000000000000000000000000000000000000000"
            ],
            [
              {
                "$edn": "kw",
                "name": "actual"
              },
              "3e1932534a94be40cf4af47d6cd8c6312497f1d552d210ec42e6e3a8a444e959"
            ]
          ]
        }
      ]
    ]
  }
] as const;
