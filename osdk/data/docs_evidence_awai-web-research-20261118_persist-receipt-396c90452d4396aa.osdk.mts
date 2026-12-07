// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: docs/evidence/awai-web-research-20261118/persist-receipt-396c90452d4396aa.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "docs/evidence/awai-web-research-20261118/persist-receipt-396c90452d4396aa.edn",
  "sourceSha256": "216cd8cce327bdffeff5317e90c13fdaf643e29bf6653671508c1774840caefa",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":approval",
    "keyKind": "keyword",
    "localName": "approval",
    "osdkProperty": "approval",
    "occurrences": 1
  },
  {
    "ednKey": ":approval/at",
    "keyKind": "keyword",
    "namespace": "approval",
    "localName": "at",
    "osdkProperty": "approvalAt",
    "occurrences": 1
  },
  {
    "ednKey": ":approval/by",
    "keyKind": "keyword",
    "namespace": "approval",
    "localName": "by",
    "osdkProperty": "approvalBy",
    "occurrences": 1
  },
  {
    "ednKey": ":at",
    "keyKind": "keyword",
    "localName": "at",
    "osdkProperty": "at",
    "occurrences": 1
  },
  {
    "ednKey": ":awai-vol",
    "keyKind": "keyword",
    "localName": "awai-vol",
    "osdkProperty": "awaiVol",
    "occurrences": 1
  },
  {
    "ednKey": ":batch",
    "keyKind": "keyword",
    "localName": "batch",
    "osdkProperty": "batch",
    "occurrences": 1
  },
  {
    "ednKey": ":blocks-hash-ok",
    "keyKind": "keyword",
    "localName": "blocks-hash-ok",
    "osdkProperty": "blocksHashOk",
    "occurrences": 1
  },
  {
    "ednKey": ":car-get",
    "keyKind": "keyword",
    "localName": "car-get",
    "osdkProperty": "carGet",
    "occurrences": 1
  },
  {
    "ednKey": ":car-put",
    "keyKind": "keyword",
    "localName": "car-put",
    "osdkProperty": "carPut",
    "occurrences": 1
  },
  {
    "ednKey": ":destination",
    "keyKind": "keyword",
    "localName": "destination",
    "osdkProperty": "destination",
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
    "ednKey": ":local-blocks",
    "keyKind": "keyword",
    "localName": "local-blocks",
    "osdkProperty": "localBlocks",
    "occurrences": 1
  },
  {
    "ednKey": ":local-blocks-present",
    "keyKind": "keyword",
    "localName": "local-blocks-present",
    "osdkProperty": "localBlocksPresent",
    "occurrences": 1
  },
  {
    "ednKey": ":ok",
    "keyKind": "keyword",
    "localName": "ok",
    "osdkProperty": "ok",
    "occurrences": 1
  },
  {
    "ednKey": ":readback",
    "keyKind": "keyword",
    "localName": "readback",
    "osdkProperty": "readback",
    "occurrences": 1
  },
  {
    "ednKey": ":readback-blocks",
    "keyKind": "keyword",
    "localName": "readback-blocks",
    "osdkProperty": "readbackBlocks",
    "occurrences": 1
  },
  {
    "ednKey": ":root",
    "keyKind": "keyword",
    "localName": "root",
    "osdkProperty": "root",
    "occurrences": 1
  },
  {
    "ednKey": ":roots-match",
    "keyKind": "keyword",
    "localName": "roots-match",
    "osdkProperty": "rootsMatch",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 2
  },
  {
    "ednKey": ":stderr",
    "keyKind": "keyword",
    "localName": "stderr",
    "osdkProperty": "stderr",
    "occurrences": 2
  },
  {
    "ednKey": ":stdout",
    "keyKind": "keyword",
    "localName": "stdout",
    "osdkProperty": "stdout",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AwaiWebResearch20261118PersistReceipt396c90452d4396aaRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/persist-receipt-396c90452d4396aa.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/persist-receipt-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/persist-receipt-396c90452d4396aa.edn#root",
      "readback": "{\":roots-match\":true,\":blocks-hash-ok\":true,\":local-blocks\":8,\":readback-blocks\":8,\":local-blocks-present\":true}",
      "carPut": "{\":status\":0,\":stdout\":\"{\\n  \\\"roots\\\": [\\n    \\\"bafyreiheeuujthef7vidcdssi4iej7efl2fiqyiqlljntolligygs3ydl4\\\"\\n  ],\\n  \\\"blocks\\\": 8,\\n  \\\"external\\\": [],\\n  \\\"verified\\\": true,\\n  \\\"receipt\\\": {\\n    \\\"v\\\": 1,\\n    \\\"receipt\\\": {\\n      \\\"kind\\\": 2,\\n      \\\"subject\\\": \\\"0x5abd8896868b8426271f9e03f60077f747da9a9f30546fd64f0222be4fd41f12\\\",\\n      \\\"size\\\": 3348,\\n      \\\"contentDigest\\\": \\\"0x0e9f9f2db61b50e3eee0095b6d606bf42f2c5b677bc62c46fc89f4047d19171a\\\",\\n      \\\"requestId\\\": \\\"0x0e551c5b4792b6297753e188002e5f7fb29d94790ba29bd9641d821199845c40\\\",\\n      \\\"requester\\\": \\\"0xa39c0b37a71f8ae7a9daa6840e05ea2541aa8fccbc889a2aa232acc95ab73d47\\\",\\n      \\\"reservationId\\\": \\\"0x0000000000000000000000000000000000000000000000000000000000000000\\\",\\n      \\\"leaseId\\\": \\\"0x0000000000000000000000000000000000000000000000000000000000000000\\\",\\n      \\\"pieceCommitment\\\": \\\"0x0000000000000000000000000000000000000000000000000000000000000000\\\",\\n      \\\"policyRevision\\\": \\\"0x332d3f720ac8a87b2938d4943e72305a2e6a89148eab68cb617daab2cdb34277\\\",\\n      \\\"state\\\": 1,\\n      \\\"storeClass\\\": 1,\\n      \\\"acceptedAt\\\": 1794966500494,\\n      \\\"retentionUntil\\\": 0,\\n      \\\"keyId\\\": \\\"0xad062e68a246d01a369edc6d3713cbbc737b8469208796e52b8c6e943e92eafc\\\",\\n      \\\"keyEpoch\\\": 1\\n    },\\n    \\\"sig\\\": {\\n      \\\"alg\\\": \\\"Ed25519\\\",\\n      \\\"key\\\": \\\"0xad062e68a246d01a369edc6d3713cbbc737b8469208796e52b8c6e943e92eafc\\\",\\n      \\\"sig\\\": \\\"EemSbapOv7ZMhYIZ8BOG8ga2aclwif5_DJ6HiuQcJMVSpFPK5cCP1UTNGXg8ZwJ7DrvoRPdfvneJkRU0_E-aDA\\\"\\n    }\\n  },\\n  \\\"receiptCid\\\": \\\"bafyreidz3e5uaim4opjbjej7cbrioz26em34ksfqdnngcwr35vahdkbbva\\\",\\n  \\\"receiptVerified\\\": true\\n}\",\":stderr\":\"\"}",
      "batch": "396c90452d4396aa",
      "awaiVol": ":not-configured",
      "root": "bafyreiheeuujthef7vidcdssi4iej7efl2fiqyiqlljntolligygs3ydl4",
      "ok": true,
      "kind": "awai.web-index-persist/1",
      "at": "2026-11-18T01:48:23.724Z",
      "carGet": "{\":status\":0,\":stderr\":\"\"}",
      "destination": "https://yataverse.com",
      "approval": "{\":approval/by\":\"Jun (owner instruction in chat 2026-11-18: persist this data in Yataverse and AwaiFS), written by the operator session\",\":approval/at\":\"2026-11-18T01:50:00Z\"}"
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
          "name": "readback"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "roots-match"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "blocks-hash-ok"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "local-blocks"
              },
              8
            ],
            [
              {
                "$edn": "kw",
                "name": "readback-blocks"
              },
              8
            ],
            [
              {
                "$edn": "kw",
                "name": "local-blocks-present"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "car-put"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "stdout"
              },
              "{\n  \"roots\": [\n    \"bafyreiheeuujthef7vidcdssi4iej7efl2fiqyiqlljntolligygs3ydl4\"\n  ],\n  \"blocks\": 8,\n  \"external\": [],\n  \"verified\": true,\n  \"receipt\": {\n    \"v\": 1,\n    \"receipt\": {\n      \"kind\": 2,\n      \"subject\": \"0x5abd8896868b8426271f9e03f60077f747da9a9f30546fd64f0222be4fd41f12\",\n      \"size\": 3348,\n      \"contentDigest\": \"0x0e9f9f2db61b50e3eee0095b6d606bf42f2c5b677bc62c46fc89f4047d19171a\",\n      \"requestId\": \"0x0e551c5b4792b6297753e188002e5f7fb29d94790ba29bd9641d821199845c40\",\n      \"requester\": \"0xa39c0b37a71f8ae7a9daa6840e05ea2541aa8fccbc889a2aa232acc95ab73d47\",\n      \"reservationId\": \"0x0000000000000000000000000000000000000000000000000000000000000000\",\n      \"leaseId\": \"0x0000000000000000000000000000000000000000000000000000000000000000\",\n      \"pieceCommitment\": \"0x0000000000000000000000000000000000000000000000000000000000000000\",\n      \"policyRevision\": \"0x332d3f720ac8a87b2938d4943e72305a2e6a89148eab68cb617daab2cdb34277\",\n      \"state\": 1,\n      \"storeClass\": 1,\n      \"acceptedAt\": 1794966500494,\n      \"retentionUntil\": 0,\n      \"keyId\": \"0xad062e68a246d01a369edc6d3713cbbc737b8469208796e52b8c6e943e92eafc\",\n      \"keyEpoch\": 1\n    },\n    \"sig\": {\n      \"alg\": \"Ed25519\",\n      \"key\": \"0xad062e68a246d01a369edc6d3713cbbc737b8469208796e52b8c6e943e92eafc\",\n      \"sig\": \"EemSbapOv7ZMhYIZ8BOG8ga2aclwif5_DJ6HiuQcJMVSpFPK5cCP1UTNGXg8ZwJ7DrvoRPdfvneJkRU0_E-aDA\"\n    }\n  },\n  \"receiptCid\": \"bafyreidz3e5uaim4opjbjej7cbrioz26em34ksfqdnngcwr35vahdkbbva\",\n  \"receiptVerified\": true\n}"
            ],
            [
              {
                "$edn": "kw",
                "name": "stderr"
              },
              ""
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "batch"
        },
        "396c90452d4396aa"
      ],
      [
        {
          "$edn": "kw",
          "name": "awai-vol"
        },
        {
          "$edn": "kw",
          "name": "not-configured"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "root"
        },
        "bafyreiheeuujthef7vidcdssi4iej7efl2fiqyiqlljntolligygs3ydl4"
      ],
      [
        {
          "$edn": "kw",
          "name": "ok"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        "awai.web-index-persist/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "at"
        },
        "2026-11-18T01:48:23.724Z"
      ],
      [
        {
          "$edn": "kw",
          "name": "car-get"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "stderr"
              },
              ""
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "destination"
        },
        "https://yataverse.com"
      ],
      [
        {
          "$edn": "kw",
          "name": "approval"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "by",
                "ns": "approval"
              },
              "Jun (owner instruction in chat 2026-11-18: persist this data in Yataverse and AwaiFS), written by the operator session"
            ],
            [
              {
                "$edn": "kw",
                "name": "at",
                "ns": "approval"
              },
              "2026-11-18T01:50:00Z"
            ]
          ],
          "defaultNs": "approval"
        }
      ]
    ]
  }
] as const;
