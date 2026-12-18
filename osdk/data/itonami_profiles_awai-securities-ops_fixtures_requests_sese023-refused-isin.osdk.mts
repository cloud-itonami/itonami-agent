// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/requests/sese023-refused-isin.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/requests/sese023-refused-isin.edn",
  "sourceSha256": "1b720085e929ac6c6bb9f6a46a320db751319198baf3805e5794e72d04793e67",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsSese023RefusedIsinRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agent",
    "keyKind": "keyword",
    "localName": "agent",
    "osdkProperty": "agent",
    "occurrences": 1
  },
  {
    "ednKey": ":direction",
    "keyKind": "keyword",
    "localName": "direction",
    "osdkProperty": "direction",
    "occurrences": 1
  },
  {
    "ednKey": ":isin",
    "keyKind": "keyword",
    "localName": "isin",
    "osdkProperty": "isin",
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
    "ednKey": ":params",
    "keyKind": "keyword",
    "localName": "params",
    "osdkProperty": "params",
    "occurrences": 1
  },
  {
    "ednKey": ":payment-type",
    "keyKind": "keyword",
    "localName": "payment-type",
    "osdkProperty": "paymentType",
    "occurrences": 1
  },
  {
    "ednKey": ":place-of-settlement",
    "keyKind": "keyword",
    "localName": "place-of-settlement",
    "osdkProperty": "placeOfSettlement",
    "occurrences": 1
  },
  {
    "ednKey": ":quantity",
    "keyKind": "keyword",
    "localName": "quantity",
    "osdkProperty": "quantity",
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
    "ednKey": ":safekeeping-account",
    "keyKind": "keyword",
    "localName": "safekeeping-account",
    "osdkProperty": "safekeepingAccount",
    "occurrences": 1
  },
  {
    "ednKey": ":settlement-date",
    "keyKind": "keyword",
    "localName": "settlement-date",
    "osdkProperty": "settlementDate",
    "occurrences": 1
  },
  {
    "ednKey": ":transaction-type",
    "keyKind": "keyword",
    "localName": "transaction-type",
    "osdkProperty": "transactionType",
    "occurrences": 1
  },
  {
    "ednKey": ":tx-id",
    "keyKind": "keyword",
    "localName": "tx-id",
    "osdkProperty": "txId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsSese023RefusedIsinRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/sese023-refused-isin.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/sese023-refused-isin.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/sese023-refused-isin.edn#root",
      "requestId": "sese023-refused-isin",
      "kind": ":sese023",
      "params": "{\":tx-id\":\"AWAI-SEC-0002\",\":direction\":\":receive\",\":payment-type\":\":free\",\":settlement-date\":\"2026-11-20\",\":isin\":\"US0378331006\",\":quantity\":\"100\",\":safekeeping-account\":\"SAFE-0001\",\":transaction-type\":\"TRAD\",\":place-of-settlement\":\"DTCYUS33XXX\",\":agent\":\"CHASUS33XXX\"}"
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
        "sese023-refused-isin"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "sese023"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "params"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "tx-id"
              },
              "AWAI-SEC-0002"
            ],
            [
              {
                "$edn": "kw",
                "name": "direction"
              },
              {
                "$edn": "kw",
                "name": "receive"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "payment-type"
              },
              {
                "$edn": "kw",
                "name": "free"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "settlement-date"
              },
              "2026-11-20"
            ],
            [
              {
                "$edn": "kw",
                "name": "isin"
              },
              "US0378331006"
            ],
            [
              {
                "$edn": "kw",
                "name": "quantity"
              },
              "100"
            ],
            [
              {
                "$edn": "kw",
                "name": "safekeeping-account"
              },
              "SAFE-0001"
            ],
            [
              {
                "$edn": "kw",
                "name": "transaction-type"
              },
              "TRAD"
            ],
            [
              {
                "$edn": "kw",
                "name": "place-of-settlement"
              },
              "DTCYUS33XXX"
            ],
            [
              {
                "$edn": "kw",
                "name": "agent"
              },
              "CHASUS33XXX"
            ]
          ]
        }
      ]
    ]
  }
] as const;
