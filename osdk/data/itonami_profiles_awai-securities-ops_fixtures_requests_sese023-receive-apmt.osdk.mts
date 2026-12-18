// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/requests/sese023-receive-apmt.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/requests/sese023-receive-apmt.edn",
  "sourceSha256": "b83502ca41fa5a322e24bed0757ae0a9d817a4521db4dd941946f6a9a5b6245a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsSese023ReceiveApmtRecord"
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
    "ednKey": ":amount",
    "keyKind": "keyword",
    "localName": "amount",
    "osdkProperty": "amount",
    "occurrences": 1
  },
  {
    "ednKey": ":currency",
    "keyKind": "keyword",
    "localName": "currency",
    "osdkProperty": "currency",
    "occurrences": 1
  },
  {
    "ednKey": ":description",
    "keyKind": "keyword",
    "localName": "description",
    "osdkProperty": "description",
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
    "ednKey": ":mt",
    "keyKind": "keyword",
    "localName": "mt",
    "osdkProperty": "mt",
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
    "ednKey": ":receiver-bic",
    "keyKind": "keyword",
    "localName": "receiver-bic",
    "osdkProperty": "receiverBic",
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
    "ednKey": ":sender-bic",
    "keyKind": "keyword",
    "localName": "sender-bic",
    "osdkProperty": "senderBic",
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
  },
  {
    "ednKey": ":value",
    "keyKind": "keyword",
    "localName": "value",
    "osdkProperty": "value",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsSese023ReceiveApmtRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/sese023-receive-apmt.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/sese023-receive-apmt.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/sese023-receive-apmt.edn#root",
      "requestId": "sese023-receive-apmt",
      "kind": ":sese023",
      "params": "{\":tx-id\":\"AWAI-SEC-0001\",\":direction\":\":receive\",\":payment-type\":\":against-payment\",\":settlement-date\":\"2026-11-20\",\":isin\":\"US0378331005\",\":description\":\"Example equity\",\":quantity\":\"100\",\":safekeeping-account\":\"SAFE-0001\",\":transaction-type\":\"TRAD\",\":place-of-settlement\":\"DTCYUS33XXX\",\":agent\":\"CHASUS33XXX\",\":amount\":{\":currency\":\"USD\",\":value\":\"18950.00\"}}",
      "mt": "{\":sender-bic\":\"COBADEFFXXX\",\":receiver-bic\":\"CHASUS33XXX\"}"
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
        "sese023-receive-apmt"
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
              "AWAI-SEC-0001"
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
                "name": "against-payment"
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
              "US0378331005"
            ],
            [
              {
                "$edn": "kw",
                "name": "description"
              },
              "Example equity"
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
            ],
            [
              {
                "$edn": "kw",
                "name": "amount"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "currency"
                    },
                    "USD"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    "18950.00"
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "mt"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "sender-bic"
              },
              "COBADEFFXXX"
            ],
            [
              {
                "$edn": "kw",
                "name": "receiver-bic"
              },
              "CHASUS33XXX"
            ]
          ]
        }
      ]
    ]
  }
] as const;
