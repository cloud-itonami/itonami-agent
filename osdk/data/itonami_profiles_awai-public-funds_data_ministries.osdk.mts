// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/data/ministries.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/data/ministries.edn",
  "sourceSha256": "f9cf784be87b2310942fef2c2b61c3609b2638de7a956da82c223d69c3e53f73",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataMinistriesRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":ministries",
    "keyKind": "keyword",
    "localName": "ministries",
    "osdkProperty": "ministries",
    "occurrences": 1
  },
  {
    "ednKey": ":roster/source",
    "keyKind": "keyword",
    "namespace": "roster",
    "localName": "source",
    "osdkProperty": "rosterSource",
    "occurrences": 1
  },
  {
    "ednKey": "デジタル庁",
    "keyKind": "string",
    "localName": "デジタル庁",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "会計検査院",
    "keyKind": "string",
    "localName": "会計検査院",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "内閣府",
    "keyKind": "string",
    "localName": "内閣府",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "厚生労働省",
    "keyKind": "string",
    "localName": "厚生労働省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "国土交通省",
    "keyKind": "string",
    "localName": "国土交通省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "外務省",
    "keyKind": "string",
    "localName": "外務省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "文部科学省",
    "keyKind": "string",
    "localName": "文部科学省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "法務省",
    "keyKind": "string",
    "localName": "法務省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "環境省",
    "keyKind": "string",
    "localName": "環境省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "経済産業省",
    "keyKind": "string",
    "localName": "経済産業省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "総務省",
    "keyKind": "string",
    "localName": "総務省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "財務省",
    "keyKind": "string",
    "localName": "財務省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "農林水産省",
    "keyKind": "string",
    "localName": "農林水産省",
    "osdkProperty": "field",
    "occurrences": 1
  },
  {
    "ednKey": "防衛省",
    "keyKind": "string",
    "localName": "防衛省",
    "osdkProperty": "field",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataMinistriesRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/data/ministries.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/data/ministries.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/data/ministries.edn#root",
      "rosterSource": "cloud-itonami/open-jpn-gov worker/src/roster.ts",
      "ministries": "{\"内閣府\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\"デジタル庁\":\"did:web:open-jpn-gov.etzhayyim.com:agency:digital\",\"総務省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\"法務省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:moj\",\"外務省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mofa\",\"財務省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mof\",\"文部科学省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\"厚生労働省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw\",\"農林水産省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:maff\",\"経済産業省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:meti\",\"国土交通省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\"環境省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:env\",\"防衛省\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mod\",\"会計検査院\":\"did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit\"}"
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
          "ns": "roster",
          "name": "source"
        },
        "cloud-itonami/open-jpn-gov worker/src/roster.ts"
      ],
      [
        {
          "$edn": "kw",
          "name": "ministries"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "内閣府",
              "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
            ],
            [
              "デジタル庁",
              "did:web:open-jpn-gov.etzhayyim.com:agency:digital"
            ],
            [
              "総務省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
            ],
            [
              "法務省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:moj"
            ],
            [
              "外務省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:mofa"
            ],
            [
              "財務省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:mof"
            ],
            [
              "文部科学省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
            ],
            [
              "厚生労働省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw"
            ],
            [
              "農林水産省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:maff"
            ],
            [
              "経済産業省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:meti"
            ],
            [
              "国土交通省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
            ],
            [
              "環境省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:env"
            ],
            [
              "防衛省",
              "did:web:open-jpn-gov.etzhayyim.com:ministry:mod"
            ],
            [
              "会計検査院",
              "did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit"
            ]
          ]
        }
      ]
    ]
  }
] as const;
