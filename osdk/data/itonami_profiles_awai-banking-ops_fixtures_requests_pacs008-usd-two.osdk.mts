// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/requests/pacs008-usd-two.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/requests/pacs008-usd-two.edn",
  "sourceSha256": "843dc1e4086d4b50795c9b9732984dedf26a29f0799f025606e24534d4df8153",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsPacs008UsdTwoRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":amount-minor",
    "keyKind": "keyword",
    "localName": "amount-minor",
    "osdkProperty": "amountMinor",
    "occurrences": 2
  },
  {
    "ednKey": ":charge-bearer",
    "keyKind": "keyword",
    "localName": "charge-bearer",
    "osdkProperty": "chargeBearer",
    "occurrences": 2
  },
  {
    "ednKey": ":creation-date-time",
    "keyKind": "keyword",
    "localName": "creation-date-time",
    "osdkProperty": "creationDateTime",
    "occurrences": 1
  },
  {
    "ednKey": ":creditor-agent-bic",
    "keyKind": "keyword",
    "localName": "creditor-agent-bic",
    "osdkProperty": "creditorAgentBic",
    "occurrences": 2
  },
  {
    "ednKey": ":creditor-iban",
    "keyKind": "keyword",
    "localName": "creditor-iban",
    "osdkProperty": "creditorIban",
    "occurrences": 2
  },
  {
    "ednKey": ":creditor-name",
    "keyKind": "keyword",
    "localName": "creditor-name",
    "osdkProperty": "creditorName",
    "occurrences": 2
  },
  {
    "ednKey": ":currency",
    "keyKind": "keyword",
    "localName": "currency",
    "osdkProperty": "currency",
    "occurrences": 2
  },
  {
    "ednKey": ":debtor-bic",
    "keyKind": "keyword",
    "localName": "debtor-bic",
    "osdkProperty": "debtorBic",
    "occurrences": 2
  },
  {
    "ednKey": ":debtor-iban",
    "keyKind": "keyword",
    "localName": "debtor-iban",
    "osdkProperty": "debtorIban",
    "occurrences": 2
  },
  {
    "ednKey": ":debtor-name",
    "keyKind": "keyword",
    "localName": "debtor-name",
    "osdkProperty": "debtorName",
    "occurrences": 2
  },
  {
    "ednKey": ":end-to-end-id",
    "keyKind": "keyword",
    "localName": "end-to-end-id",
    "osdkProperty": "endToEndId",
    "occurrences": 2
  },
  {
    "ednKey": ":instruction-id",
    "keyKind": "keyword",
    "localName": "instruction-id",
    "osdkProperty": "instructionId",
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
    "ednKey": ":msg-id",
    "keyKind": "keyword",
    "localName": "msg-id",
    "osdkProperty": "msgId",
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
    "ednKey": ":request/id",
    "keyKind": "keyword",
    "namespace": "request",
    "localName": "id",
    "osdkProperty": "requestId",
    "occurrences": 1
  },
  {
    "ednKey": ":settlement-method",
    "keyKind": "keyword",
    "localName": "settlement-method",
    "osdkProperty": "settlementMethod",
    "occurrences": 1
  },
  {
    "ednKey": ":transactions",
    "keyKind": "keyword",
    "localName": "transactions",
    "osdkProperty": "transactions",
    "occurrences": 1
  },
  {
    "ednKey": ":uetr",
    "keyKind": "keyword",
    "localName": "uetr",
    "osdkProperty": "uetr",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsPacs008UsdTwoRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/pacs008-usd-two.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/pacs008-usd-two.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/pacs008-usd-two.edn#root",
      "requestId": "pacs008-usd-two",
      "kind": ":pacs008",
      "params": "{\":msg-id\":\"AWAI-PACS-0001\",\":creation-date-time\":\"2026-11-18T09:05:00Z\",\":settlement-method\":\"INDA\",\":transactions\":[{\":end-to-end-id\":\"E2E-0101\",\":instruction-id\":\"INSTR-0101\",\":uetr\":\"6f1c2a3b-4d5e-4f60-8a7b-9c0d1e2f3a4b\",\":amount-minor\":7500000,\":currency\":\"USD\",\":charge-bearer\":\"SHAR\",\":debtor-name\":\"Example Holder\",\":debtor-iban\":\"DE89370400440532013000\",\":debtor-bic\":\"COBADEFFXXX\",\":creditor-agent-bic\":\"CHASUS33XXX\",\":creditor-name\":\"Example Importer Inc\",\":creditor-iban\":\"GB82WEST12345698765432\"},{\":end-to-end-id\":\"E2E-0102\",\":amount-minor\":1999,\":currency\":\"USD\",\":charge-bearer\":\"DEBT\",\":debtor-name\":\"Example Holder\",\":debtor-iban\":\"DE89370400440532013000\",\":debtor-bic\":\"COBADEFFXXX\",\":creditor-agent-bic\":\"CHASUS33XXX\",\":creditor-name\":\"Example Importer Inc\",\":creditor-iban\":\"GB82WEST12345698765432\"}]}"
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
        "pacs008-usd-two"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "pacs008"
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
                "name": "msg-id"
              },
              "AWAI-PACS-0001"
            ],
            [
              {
                "$edn": "kw",
                "name": "creation-date-time"
              },
              "2026-11-18T09:05:00Z"
            ],
            [
              {
                "$edn": "kw",
                "name": "settlement-method"
              },
              "INDA"
            ],
            [
              {
                "$edn": "kw",
                "name": "transactions"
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
                          "name": "end-to-end-id"
                        },
                        "E2E-0101"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "instruction-id"
                        },
                        "INSTR-0101"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "uetr"
                        },
                        "6f1c2a3b-4d5e-4f60-8a7b-9c0d1e2f3a4b"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "amount-minor"
                        },
                        7500000
                      ],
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
                          "name": "charge-bearer"
                        },
                        "SHAR"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "debtor-name"
                        },
                        "Example Holder"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "debtor-iban"
                        },
                        "DE89370400440532013000"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "debtor-bic"
                        },
                        "COBADEFFXXX"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-agent-bic"
                        },
                        "CHASUS33XXX"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-name"
                        },
                        "Example Importer Inc"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-iban"
                        },
                        "GB82WEST12345698765432"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "end-to-end-id"
                        },
                        "E2E-0102"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "amount-minor"
                        },
                        1999
                      ],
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
                          "name": "charge-bearer"
                        },
                        "DEBT"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "debtor-name"
                        },
                        "Example Holder"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "debtor-iban"
                        },
                        "DE89370400440532013000"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "debtor-bic"
                        },
                        "COBADEFFXXX"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-agent-bic"
                        },
                        "CHASUS33XXX"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-name"
                        },
                        "Example Importer Inc"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-iban"
                        },
                        "GB82WEST12345698765432"
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
