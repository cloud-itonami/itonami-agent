// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: docs/evidence/self-org-selfhost-gate-20261022.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "docs/evidence/self-org-selfhost-gate-20261022.edn",
  "sourceSha256": "130bca969e2d2c8f358bdff344647239a2657e055dc6bf67d8b8c63fa5b48f17",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EvidenceSelfOrgSelfhostGate20261022Record",
  "EvidenceSelfOrgSelfhostGate20261022NegativeControlsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":commit",
    "keyKind": "keyword",
    "localName": "commit",
    "osdkProperty": "commit",
    "occurrences": 1
  },
  {
    "ednKey": ":compile",
    "keyKind": "keyword",
    "localName": "compile",
    "osdkProperty": "compile",
    "occurrences": 1
  },
  {
    "ednKey": ":compiler",
    "keyKind": "keyword",
    "localName": "compiler",
    "osdkProperty": "compiler",
    "occurrences": 1
  },
  {
    "ednKey": ":date",
    "keyKind": "keyword",
    "localName": "date",
    "osdkProperty": "date",
    "occurrences": 1
  },
  {
    "ednKey": ":expected",
    "keyKind": "keyword",
    "localName": "expected",
    "osdkProperty": "expected",
    "occurrences": 3
  },
  {
    "ednKey": ":host",
    "keyKind": "keyword",
    "localName": "host",
    "osdkProperty": "host",
    "occurrences": 1
  },
  {
    "ednKey": ":image",
    "keyKind": "keyword",
    "localName": "image",
    "osdkProperty": "image",
    "occurrences": 1
  },
  {
    "ednKey": ":image-digest",
    "keyKind": "keyword",
    "localName": "image-digest",
    "osdkProperty": "imageDigest",
    "occurrences": 1
  },
  {
    "ednKey": ":image-sha256",
    "keyKind": "keyword",
    "localName": "image-sha256",
    "osdkProperty": "imageSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":main",
    "keyKind": "keyword",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": ":mutation",
    "keyKind": "keyword",
    "localName": "mutation",
    "osdkProperty": "mutation",
    "occurrences": 2
  },
  {
    "ednKey": ":negative-controls",
    "keyKind": "keyword",
    "localName": "negative-controls",
    "osdkProperty": "negativeControls",
    "occurrences": 1
  },
  {
    "ednKey": ":not-run",
    "keyKind": "keyword",
    "localName": "not-run",
    "osdkProperty": "notRun",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 2
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":report",
    "keyKind": "keyword",
    "localName": "report",
    "osdkProperty": "report",
    "occurrences": 2
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 3
  },
  {
    "ednKey": ":run",
    "keyKind": "keyword",
    "localName": "run",
    "osdkProperty": "run",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 3
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":unit",
    "keyKind": "keyword",
    "localName": "unit",
    "osdkProperty": "unit",
    "occurrences": 1
  },
  {
    "ednKey": ":unit-sha256",
    "keyKind": "keyword",
    "localName": "unit-sha256",
    "osdkProperty": "unitSha256",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "EvidenceSelfOrgSelfhostGate20261022Record",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn#root",
      "schema": "itonami.selfhost-gate.v1",
      "date": "2026-10-22",
      "compiler": "{\":repo\":\"kotoba-lang/amu\",\":commit\":\"f5b11a08a88c11ed9f1ab2347400bca1da75d8e9\",\":path\":\"seed/bootstrap/aarch64-linux-static-root.elf\",\":sha256\":\"8256bfd8462c2014bf1864f154e88aa7cbb16eda7754aaabf8bf2303dcfc8dc7\"}",
      "source": "{\":path\":\"kotoba/itonami/self_org.kotoba\",\":sha256\":\"50858f100551997146d6745344ffa2db82927cfbdb19d817d649a865465c14b9\"}",
      "unit": "{\":sha256\":\"a1f307ce83fa8f298fe78d61370479f7ed8f44171f2aea018ab6ef51e7da34ee\",\":main\":\"1 + 2 + 4 + 8 over the four test-*\"}",
      "host": "{\":runtime\":\"podman --platform linux/arm64 --network none\",\":image\":\"docker.io/library/python:3.12-alpine\",\":image-digest\":\"sha256:57f679a3910bed1eb16ad722b904a118bca8586ec8ad39d98dd13350e7062cb2\"}",
      "compile": "{\":report\":\"{:ok true, :target :aarch64-linux, :format :static, :code-bytes 109057, :bytes 115200}\",\":image-sha256\":\"f1542fc67ff3e8694b00118d7c7c26f6e70574c52e610d1958c688350b750239\"}",
      "run": "{\":report\":\"{:status :ok :result 15 ...}\",\":result\":15,\":expected\":15}",
      "negativeControls": "[{\":mutation\":\"next-after counts a receipt-less \\\"done\\\" as next/complete\",\":unit-sha256\":\"f75aafeff4358acc8aee129e856cf5e92faf80afa03c4413c9a628670571e89e\",\":result\":13,\":expected\":13},{\":mutation\":\"wake-reason ignores the stop switch ((cond stopped -> (cond false)\",\":unit-sha256\":\"15e597aa87717e1471de92ac6775c5ec16c15ec6de7af3ee341ee26b62905301\",\":result\":14,\":expected\":14}]",
      "notRun": "[\"any caller: the cell route needs JUN-289, JUN-292 and JUN-296\"]"
    }
  },
  {
    "objectApiName": "EvidenceSelfOrgSelfhostGate20261022NegativeControlsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn#:negative-controls[0]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn#:negative-controls[0]",
      "mutation": "next-after counts a receipt-less \"done\" as next/complete",
      "unitSha256": "f75aafeff4358acc8aee129e856cf5e92faf80afa03c4413c9a628670571e89e",
      "result": 13,
      "expected": 13
    }
  },
  {
    "objectApiName": "EvidenceSelfOrgSelfhostGate20261022NegativeControlsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn#:negative-controls[1]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/self-org-selfhost-gate-20261022.edn#:negative-controls[1]",
      "mutation": "wake-reason ignores the stop switch ((cond stopped -> (cond false)",
      "unitSha256": "15e597aa87717e1471de92ac6775c5ec16c15ec6de7af3ee341ee26b62905301",
      "result": 14,
      "expected": 14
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
          "name": "schema"
        },
        "itonami.selfhost-gate.v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "date"
        },
        "2026-10-22"
      ],
      [
        {
          "$edn": "kw",
          "name": "compiler"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "kotoba-lang/amu"
            ],
            [
              {
                "$edn": "kw",
                "name": "commit"
              },
              "f5b11a08a88c11ed9f1ab2347400bca1da75d8e9"
            ],
            [
              {
                "$edn": "kw",
                "name": "path"
              },
              "seed/bootstrap/aarch64-linux-static-root.elf"
            ],
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "8256bfd8462c2014bf1864f154e88aa7cbb16eda7754aaabf8bf2303dcfc8dc7"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "path"
              },
              "kotoba/itonami/self_org.kotoba"
            ],
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "50858f100551997146d6745344ffa2db82927cfbdb19d817d649a865465c14b9"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "unit"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "a1f307ce83fa8f298fe78d61370479f7ed8f44171f2aea018ab6ef51e7da34ee"
            ],
            [
              {
                "$edn": "kw",
                "name": "main"
              },
              "1 + 2 + 4 + 8 over the four test-*"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "host"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "runtime"
              },
              "podman --platform linux/arm64 --network none"
            ],
            [
              {
                "$edn": "kw",
                "name": "image"
              },
              "docker.io/library/python:3.12-alpine"
            ],
            [
              {
                "$edn": "kw",
                "name": "image-digest"
              },
              "sha256:57f679a3910bed1eb16ad722b904a118bca8586ec8ad39d98dd13350e7062cb2"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "compile"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "report"
              },
              "{:ok true, :target :aarch64-linux, :format :static, :code-bytes 109057, :bytes 115200}"
            ],
            [
              {
                "$edn": "kw",
                "name": "image-sha256"
              },
              "f1542fc67ff3e8694b00118d7c7c26f6e70574c52e610d1958c688350b750239"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "run"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "report"
              },
              "{:status :ok :result 15 ...}"
            ],
            [
              {
                "$edn": "kw",
                "name": "result"
              },
              15
            ],
            [
              {
                "$edn": "kw",
                "name": "expected"
              },
              15
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "negative-controls"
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
                    "name": "mutation"
                  },
                  "next-after counts a receipt-less \"done\" as next/complete"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unit-sha256"
                  },
                  "f75aafeff4358acc8aee129e856cf5e92faf80afa03c4413c9a628670571e89e"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  13
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "expected"
                  },
                  13
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "mutation"
                  },
                  "wake-reason ignores the stop switch ((cond stopped -> (cond false)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unit-sha256"
                  },
                  "15e597aa87717e1471de92ac6775c5ec16c15ec6de7af3ee341ee26b62905301"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  14
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "expected"
                  },
                  14
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "not-run"
        },
        {
          "$edn": "vec",
          "items": [
            "any caller: the cell route needs JUN-289, JUN-292 and JUN-296"
          ]
        }
      ]
    ]
  }
] as const;
