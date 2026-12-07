// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/requests/pain001-eur-single.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/requests/pain001-eur-single.edn",
  "sourceSha256": "8249a345961625a40d877422b3e653752f8431a8e90a89a221a545f9a2ef81fd",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsPain001EurSingleRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":amount-minor",
    "keyKind": "keyword",
    "localName": "amount-minor",
    "osdkProperty": "amountMinor",
    "occurrences": 1
  },
  {
    "ednKey": ":charge-bearer",
    "keyKind": "keyword",
    "localName": "charge-bearer",
    "osdkProperty": "chargeBearer",
    "occurrences": 1
  },
  {
    "ednKey": ":creation-date-time",
    "keyKind": "keyword",
    "localName": "creation-date-time",
    "osdkProperty": "creationDateTime",
    "occurrences": 1
  },
  {
    "ednKey": ":creditor-bic",
    "keyKind": "keyword",
    "localName": "creditor-bic",
    "osdkProperty": "creditorBic",
    "occurrences": 1
  },
  {
    "ednKey": ":creditor-iban",
    "keyKind": "keyword",
    "localName": "creditor-iban",
    "osdkProperty": "creditorIban",
    "occurrences": 1
  },
  {
    "ednKey": ":creditor-name",
    "keyKind": "keyword",
    "localName": "creditor-name",
    "osdkProperty": "creditorName",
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
    "ednKey": ":debtor-bic",
    "keyKind": "keyword",
    "localName": "debtor-bic",
    "osdkProperty": "debtorBic",
    "occurrences": 1
  },
  {
    "ednKey": ":debtor-iban",
    "keyKind": "keyword",
    "localName": "debtor-iban",
    "osdkProperty": "debtorIban",
    "occurrences": 1
  },
  {
    "ednKey": ":debtor-name",
    "keyKind": "keyword",
    "localName": "debtor-name",
    "osdkProperty": "debtorName",
    "occurrences": 1
  },
  {
    "ednKey": ":end-to-end-id",
    "keyKind": "keyword",
    "localName": "end-to-end-id",
    "osdkProperty": "endToEndId",
    "occurrences": 1
  },
  {
    "ednKey": ":initiating-party-name",
    "keyKind": "keyword",
    "localName": "initiating-party-name",
    "osdkProperty": "initiatingPartyName",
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
    "ednKey": ":payment-info-id",
    "keyKind": "keyword",
    "localName": "payment-info-id",
    "osdkProperty": "paymentInfoId",
    "occurrences": 1
  },
  {
    "ednKey": ":remittance-information",
    "keyKind": "keyword",
    "localName": "remittance-information",
    "osdkProperty": "remittanceInformation",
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
    "ednKey": ":requested-execution-date",
    "keyKind": "keyword",
    "localName": "requested-execution-date",
    "osdkProperty": "requestedExecutionDate",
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
    "objectApiName": "RequestsPain001EurSingleRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/pain001-eur-single.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/pain001-eur-single.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/pain001-eur-single.edn#root",
      "requestId": "pain001-eur-single",
      "kind": ":pain001",
      "params": "{\":msg-id\":\"AWAI-PAIN-0001\",\":creation-date-time\":\"2026-11-18T09:00:00Z\",\":initiating-party-name\":\"Example Holder\",\":payment-info-id\":\"PMT-0001\",\":requested-execution-date\":\"2026-11-19\",\":charge-bearer\":\"SLEV\",\":debtor-name\":\"Example Holder\",\":debtor-iban\":\"DE89370400440532013000\",\":debtor-bic\":\"COBADEFFXXX\",\":transactions\":[{\":end-to-end-id\":\"E2E-0001\",\":uetr\":\"eb6305c4-3e7a-4b29-9a1f-8d2ce5a71b30\",\":amount-minor\":125000,\":currency\":\"EUR\",\":creditor-name\":\"Example Supplier SARL\",\":creditor-iban\":\"FR1420041010050500013M02606\",\":creditor-bic\":\"BNPAFRPPXXX\",\":remittance-information\":\"Invoice 2026-118\"}]}"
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
        "pain001-eur-single"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "pain001"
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
              "AWAI-PAIN-0001"
            ],
            [
              {
                "$edn": "kw",
                "name": "creation-date-time"
              },
              "2026-11-18T09:00:00Z"
            ],
            [
              {
                "$edn": "kw",
                "name": "initiating-party-name"
              },
              "Example Holder"
            ],
            [
              {
                "$edn": "kw",
                "name": "payment-info-id"
              },
              "PMT-0001"
            ],
            [
              {
                "$edn": "kw",
                "name": "requested-execution-date"
              },
              "2026-11-19"
            ],
            [
              {
                "$edn": "kw",
                "name": "charge-bearer"
              },
              "SLEV"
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
                        "E2E-0001"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "uetr"
                        },
                        "eb6305c4-3e7a-4b29-9a1f-8d2ce5a71b30"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "amount-minor"
                        },
                        125000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "currency"
                        },
                        "EUR"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-name"
                        },
                        "Example Supplier SARL"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-iban"
                        },
                        "FR1420041010050500013M02606"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "creditor-bic"
                        },
                        "BNPAFRPPXXX"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remittance-information"
                        },
                        "Invoice 2026-118"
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
