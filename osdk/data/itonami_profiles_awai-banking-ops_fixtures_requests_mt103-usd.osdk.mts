// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-banking-ops/fixtures/requests/mt103-usd.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-banking-ops/fixtures/requests/mt103-usd.edn",
  "sourceSha256": "a32ffec251ab317bdc290bf6106521ba3c7511f44eb6e700e5f3c0255f67200f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsMt103UsdRecord"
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
    "ednKey": ":bank-operation-code",
    "keyKind": "keyword",
    "localName": "bank-operation-code",
    "osdkProperty": "bankOperationCode",
    "occurrences": 1
  },
  {
    "ednKey": ":beneficiary-account",
    "keyKind": "keyword",
    "localName": "beneficiary-account",
    "osdkProperty": "beneficiaryAccount",
    "occurrences": 1
  },
  {
    "ednKey": ":beneficiary-name-address",
    "keyKind": "keyword",
    "localName": "beneficiary-name-address",
    "osdkProperty": "beneficiaryNameAddress",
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
    "ednKey": ":details-of-charges",
    "keyKind": "keyword",
    "localName": "details-of-charges",
    "osdkProperty": "detailsOfCharges",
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
    "ednKey": ":ordering-customer-account",
    "keyKind": "keyword",
    "localName": "ordering-customer-account",
    "osdkProperty": "orderingCustomerAccount",
    "occurrences": 1
  },
  {
    "ednKey": ":ordering-customer-name-address",
    "keyKind": "keyword",
    "localName": "ordering-customer-name-address",
    "osdkProperty": "orderingCustomerNameAddress",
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
    "ednKey": ":receiver-bic",
    "keyKind": "keyword",
    "localName": "receiver-bic",
    "osdkProperty": "receiverBic",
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
    "ednKey": ":sender-bic",
    "keyKind": "keyword",
    "localName": "sender-bic",
    "osdkProperty": "senderBic",
    "occurrences": 1
  },
  {
    "ednKey": ":transaction-reference",
    "keyKind": "keyword",
    "localName": "transaction-reference",
    "osdkProperty": "transactionReference",
    "occurrences": 1
  },
  {
    "ednKey": ":value-date",
    "keyKind": "keyword",
    "localName": "value-date",
    "osdkProperty": "valueDate",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsMt103UsdRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/mt103-usd.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/mt103-usd.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-banking-ops/fixtures/requests/mt103-usd.edn#root",
      "requestId": "mt103-usd",
      "kind": ":mt103",
      "params": "{\":sender-bic\":\"COBADEFFXXX\",\":receiver-bic\":\"CHASUS33XXX\",\":transaction-reference\":\"AWAIMT1030001\",\":bank-operation-code\":\"CRED\",\":value-date\":\"261119\",\":currency\":\"USD\",\":amount-minor\":7500000,\":ordering-customer-account\":\"DE89370400440532013000\",\":ordering-customer-name-address\":\"Example Holder\\nExamplestrasse 1\\nBerlin\",\":beneficiary-account\":\"GB82WEST12345698765432\",\":beneficiary-name-address\":\"Example Importer Inc\\n1 Example Street\\nNew York\",\":remittance-information\":\"Invoice 2026-118\",\":details-of-charges\":\"SHA\"}"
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
        "mt103-usd"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "mt103"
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
            ],
            [
              {
                "$edn": "kw",
                "name": "transaction-reference"
              },
              "AWAIMT1030001"
            ],
            [
              {
                "$edn": "kw",
                "name": "bank-operation-code"
              },
              "CRED"
            ],
            [
              {
                "$edn": "kw",
                "name": "value-date"
              },
              "261119"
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
                "name": "amount-minor"
              },
              7500000
            ],
            [
              {
                "$edn": "kw",
                "name": "ordering-customer-account"
              },
              "DE89370400440532013000"
            ],
            [
              {
                "$edn": "kw",
                "name": "ordering-customer-name-address"
              },
              "Example Holder\nExamplestrasse 1\nBerlin"
            ],
            [
              {
                "$edn": "kw",
                "name": "beneficiary-account"
              },
              "GB82WEST12345698765432"
            ],
            [
              {
                "$edn": "kw",
                "name": "beneficiary-name-address"
              },
              "Example Importer Inc\n1 Example Street\nNew York"
            ],
            [
              {
                "$edn": "kw",
                "name": "remittance-information"
              },
              "Invoice 2026-118"
            ],
            [
              {
                "$edn": "kw",
                "name": "details-of-charges"
              },
              "SHA"
            ]
          ]
        }
      ]
    ]
  }
] as const;
