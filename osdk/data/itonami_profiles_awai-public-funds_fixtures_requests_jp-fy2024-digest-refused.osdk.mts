// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn",
  "sourceSha256": "021bb56eb72235babadace11446e18bb18e1d23a40444dfb5292dd1aedc1f444",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RequestsJpFy2024DigestRefusedRecord",
  "RequestsJpFy2024DigestRefusedSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":account",
    "keyKind": "keyword",
    "localName": "account",
    "osdkProperty": "account",
    "occurrences": 1
  },
  {
    "ednKey": ":archive-sha256",
    "keyKind": "keyword",
    "localName": "archive-sha256",
    "osdkProperty": "archiveSha256",
    "occurrences": 2
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":fetched-at",
    "keyKind": "keyword",
    "localName": "fetched-at",
    "osdkProperty": "fetchedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":file",
    "keyKind": "keyword",
    "localName": "file",
    "osdkProperty": "file",
    "occurrences": 2
  },
  {
    "ednKey": ":fiscal-year",
    "keyKind": "keyword",
    "localName": "fiscal-year",
    "osdkProperty": "fiscalYear",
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
    "ednKey": ":level",
    "keyKind": "keyword",
    "localName": "level",
    "osdkProperty": "level",
    "occurrences": 1
  },
  {
    "ednKey": ":license",
    "keyKind": "keyword",
    "localName": "license",
    "osdkProperty": "license",
    "occurrences": 2
  },
  {
    "ednKey": ":publisher",
    "keyKind": "keyword",
    "localName": "publisher",
    "osdkProperty": "publisher",
    "occurrences": 2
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
    "occurrences": 2
  },
  {
    "ednKey": ":scope",
    "keyKind": "keyword",
    "localName": "scope",
    "osdkProperty": "scope",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 2
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 2
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RequestsJpFy2024DigestRefusedRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn#root",
      "requestId": "jp-fy2024-digest-refused",
      "kind": ":budget-vs-outturn",
      "scope": "{\":country\":\"JP\",\":level\":\":central\",\":account\":\":general\",\":fiscal-year\":\"2024\"}",
      "sources": "[{\":role\":\":initial-budget\",\":file\":\"sources/DL202411001b.csv\",\":title\":\"令和6年度 一般会計 歳入予算明細書及び歳出予定経費要求書(科目別内訳)【CSV版】 (歳出, member DL202411001b.csv)\",\":publisher\":\"財務省 予算書・決算書データベース\",\":url\":\"https://www.bb.mof.go.jp/server/2024/csv/DL202411001.zip\",\":archive-sha256\":\"234bd440ac8647a07e458e3609457d00a133ffbbef2fc766b1421e1c5510e06f\",\":fetched-at\":\"2026-11-18T00:08:18Z\",\":license\":\"公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)\",\":sha256\":\"abc3426580f2e8c5b93e15ed9b7a26698671d5bbc37040b889b98d484774e931\"},{\":role\":\":outturn\",\":file\":\"sources/DL202477001b.csv\",\":title\":\"令和6年度 一般会計 歳入決算明細書及び歳出決算報告書(科目別内訳)【CSV版】 (歳出, member DL202477001b.csv)\",\":publisher\":\"財務省 予算書・決算書データベース\",\":url\":\"https://www.bb.mof.go.jp/server/2024/csv/DL202477001.zip\",\":archive-sha256\":\"5536fd4f9477cf4ce312d74f9000c8822d979fc1098adefa645d49a6d1e187e4\",\":fetched-at\":\"2026-11-18T00:08:19Z\",\":license\":\"公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)\",\":sha256\":\"0000000000000000000000000000000000000000000000000000000000000000\"}]"
    }
  },
  {
    "objectApiName": "RequestsJpFy2024DigestRefusedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn#:sources[0]",
      "role": ":initial-budget",
      "file": "sources/DL202411001b.csv",
      "publisher": "財務省 予算書・決算書データベース",
      "url": "https://www.bb.mof.go.jp/server/2024/csv/DL202411001.zip",
      "archiveSha256": "234bd440ac8647a07e458e3609457d00a133ffbbef2fc766b1421e1c5510e06f",
      "fetchedAt": "2026-11-18T00:08:18Z",
      "license": "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)",
      "sha256": "abc3426580f2e8c5b93e15ed9b7a26698671d5bbc37040b889b98d484774e931"
    }
  },
  {
    "objectApiName": "RequestsJpFy2024DigestRefusedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn#:sources[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/requests/jp-fy2024-digest-refused.edn#:sources[1]",
      "role": ":outturn",
      "file": "sources/DL202477001b.csv",
      "publisher": "財務省 予算書・決算書データベース",
      "url": "https://www.bb.mof.go.jp/server/2024/csv/DL202477001.zip",
      "archiveSha256": "5536fd4f9477cf4ce312d74f9000c8822d979fc1098adefa645d49a6d1e187e4",
      "fetchedAt": "2026-11-18T00:08:19Z",
      "license": "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)",
      "sha256": "0000000000000000000000000000000000000000000000000000000000000000"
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
          "name": "scope"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "JP"
            ],
            [
              {
                "$edn": "kw",
                "name": "level"
              },
              {
                "$edn": "kw",
                "name": "central"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "account"
              },
              {
                "$edn": "kw",
                "name": "general"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "fiscal-year"
              },
              "2024"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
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
                    "name": "role"
                  },
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "file"
                  },
                  "sources/DL202411001b.csv"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "令和6年度 一般会計 歳入予算明細書及び歳出予定経費要求書(科目別内訳)【CSV版】 (歳出, member DL202411001b.csv)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "publisher"
                  },
                  "財務省 予算書・決算書データベース"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://www.bb.mof.go.jp/server/2024/csv/DL202411001.zip"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "archive-sha256"
                  },
                  "234bd440ac8647a07e458e3609457d00a133ffbbef2fc766b1421e1c5510e06f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "fetched-at"
                  },
                  "2026-11-18T00:08:18Z"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "abc3426580f2e8c5b93e15ed9b7a26698671d5bbc37040b889b98d484774e931"
                ]
              ]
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
                    "name": "file"
                  },
                  "sources/DL202477001b.csv"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "令和6年度 一般会計 歳入決算明細書及び歳出決算報告書(科目別内訳)【CSV版】 (歳出, member DL202477001b.csv)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "publisher"
                  },
                  "財務省 予算書・決算書データベース"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://www.bb.mof.go.jp/server/2024/csv/DL202477001.zip"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "archive-sha256"
                  },
                  "5536fd4f9477cf4ce312d74f9000c8822d979fc1098adefa645d49a6d1e187e4"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "fetched-at"
                  },
                  "2026-11-18T00:08:19Z"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "0000000000000000000000000000000000000000000000000000000000000000"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
