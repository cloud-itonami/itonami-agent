// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn",
  "sourceSha256": "98307cab0e6c18e09e549d938fa2f59a6654ed4a5e71bcd37dbeffbd2ab0b955",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsReconcileHoldingsRecord",
  "RequestsReconcileHoldingsPositionsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":isin",
    "keyKind": "keyword",
    "localName": "isin",
    "osdkProperty": "isin",
    "occurrences": 3
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":messages",
    "keyKind": "keyword",
    "localName": "messages",
    "osdkProperty": "messages",
    "occurrences": 1
  },
  {
    "ednKey": ":positions",
    "keyKind": "keyword",
    "localName": "positions",
    "osdkProperty": "positions",
    "occurrences": 1
  },
  {
    "ednKey": ":quantity",
    "keyKind": "keyword",
    "localName": "quantity",
    "osdkProperty": "quantity",
    "occurrences": 3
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
    "ednKey": ":short?",
    "keyKind": "keyword",
    "localName": "short?",
    "osdkProperty": "short",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsReconcileHoldingsRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#root",
      "requestId": "reconcile-holdings",
      "kind": ":reconcile-holdings",
      "positions": "[{\":isin\":\"US0378331005\",\":quantity\":\"100.00\"},{\":isin\":\"JP3633400001\",\":quantity\":\"3\",\":short?\":true},{\":isin\":\"DE0007164600\",\":quantity\":\"10\"}]",
      "messages": "[\"messages/semt002-statement.xml\"]"
    }
  },
  {
    "objectApiName": "RequestsReconcileHoldingsPositionsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#:positions[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#:positions[0]",
      "isin": "US0378331005",
      "quantity": "100.00",
      "short": false
    }
  },
  {
    "objectApiName": "RequestsReconcileHoldingsPositionsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#:positions[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#:positions[1]",
      "isin": "JP3633400001",
      "quantity": "3",
      "short": true
    }
  },
  {
    "objectApiName": "RequestsReconcileHoldingsPositionsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#:positions[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/requests/reconcile-holdings.edn#:positions[2]",
      "isin": "DE0007164600",
      "quantity": "10",
      "short": false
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
        "reconcile-holdings"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "reconcile-holdings"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "positions"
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
                    "name": "isin"
                  },
                  "US0378331005"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  "100.00"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "isin"
                  },
                  "JP3633400001"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  "3"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "short?"
                  },
                  true
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "isin"
                  },
                  "DE0007164600"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  "10"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "messages"
        },
        {
          "$edn": "vec",
          "items": [
            "messages/semt002-statement.xml"
          ]
        }
      ]
    ]
  }
] as const;
