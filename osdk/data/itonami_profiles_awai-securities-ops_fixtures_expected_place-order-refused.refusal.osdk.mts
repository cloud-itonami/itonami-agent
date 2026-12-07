// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/expected/place-order-refused.refusal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/expected/place-order-refused.refusal.edn",
  "sourceSha256": "34d8469f3a378b595829dcbbcd0f6c15e613a6f85994b2a8e7dad5d5cee2b474",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedPlaceOrderRefusedRefusalRecord"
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
    "objectApiName": "ExpectedPlaceOrderRefusedRefusalRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/place-order-refused.refusal.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/place-order-refused.refusal.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/place-order-refused.refusal.edn#root",
      "reason": ":unsupported-kind",
      "detail": "supported kinds: :sese023 :reconcile-settlement :reconcile-holdings",
      "requestId": "place-order-refused",
      "kind": ":place-order"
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
        "supported kinds: :sese023 :reconcile-settlement :reconcile-holdings"
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "place-order-refused"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "place-order"
        }
      ]
    ]
  }
] as const;
