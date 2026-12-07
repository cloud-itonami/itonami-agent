// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: docs/evidence/schedule-selfhost-gate-20261022.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "docs/evidence/schedule-selfhost-gate-20261022.edn",
  "sourceSha256": "6a56c5c70e96f7c6f1982a6d4678b46e34a4a6ecad0a0d19e34d82d6539611d3",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EvidenceScheduleSelfhostGate20261022Record"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":cases",
    "keyKind": "keyword",
    "localName": "cases",
    "osdkProperty": "cases",
    "occurrences": 1
  },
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
    "ednKey": ":computed-by",
    "keyKind": "keyword",
    "localName": "computed-by",
    "osdkProperty": "computedBy",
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
    "ednKey": ":driver",
    "keyKind": "keyword",
    "localName": "driver",
    "osdkProperty": "driver",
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
    "occurrences": 2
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
    "occurrences": 1
  },
  {
    "ednKey": ":negative-control",
    "keyKind": "keyword",
    "localName": "negative-control",
    "osdkProperty": "negativeControl",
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
    "occurrences": 2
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "EvidenceScheduleSelfhostGate20261022Record",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/schedule-selfhost-gate-20261022.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/schedule-selfhost-gate-20261022.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/schedule-selfhost-gate-20261022.edn#root",
      "schema": "itonami.selfhost-gate.v1",
      "date": "2026-10-22",
      "compiler": "{\":repo\":\"kotoba-lang/amu\",\":commit\":\"f5b11a08\",\":path\":\"seed/bootstrap/aarch64-linux-static-root.elf\",\":sha256\":\"8256bfd8462c2014bf1864f154e88aa7cbb16eda7754aaabf8bf2303dcfc8dc7\"}",
      "source": "{\":path\":\"kotoba/itonami/schedule.kotoba\",\":sha256\":\"995fd31cec90b47d7542d9a80a8dd5c08a182126d04c54d6c470a2e2c798df0d\"}",
      "driver": "{\":sha256\":\"70c78a05829688e85673a8cf2a84c9e9ae3bf8ff320c64c774c4f838fc4676d4\",\":main\":\"1 + 2 + 4 + 8 over the four test-*\"}",
      "expected": "{\":computed-by\":\"an independent minute-by-minute brute force in Asia/Tokyo (+540), outside this gate\",\":cases\":[[\"*/15 * * * *\",1792638450000,1792638900000],[\"0 9 * * *\",1792627200000,1792713600000],[\"30 8 * * mon\",1792638000000,1792971000000],[\"0 0 1 1 *\",1792638000000,1798729200000],[\"0 12 13 * 5\",1792638000000,1792724400000],[\"0 0 29 2 *\",1792638000000,1835362800000],[\"5 4 * * 7\",1792638000000,1792868700000],[\"1-5/2 3 * * *\",1792605780000,1792605900000]]}",
      "host": "{\":runtime\":\"podman --platform linux/arm64 --network none\",\":image\":\"docker.io/library/python:3.12-alpine\",\":image-digest\":\"sha256:57f679a3910bed1eb16ad722b904a118bca8586ec8ad39d98dd13350e7062cb2\"}",
      "compile": "{\":report\":\"{:ok true, :target :aarch64-linux, :format :static, :code-bytes 121141, :bytes 127488}\",\":image-sha256\":\"c933963787d4a83174d98968a33743cedeacaa3e336c5103284bd6d0e36f8d06\"}",
      "run": "{\":report\":\"{:status :ok :result 15 ...}\",\":result\":15,\":expected\":15}",
      "negativeControl": "{\":mutation\":\"test-cron expects the 2028-02-29 case one minute late\",\":image-sha256\":\"a7712953eb4643862c6fa4f7a8d6a0659783a2b08fba1811492b72b40857e9df\",\":result\":11,\":expected\":11}",
      "notRun": "[\"the .cljk test suite (unchanged by this commit, and Node-hosted)\"]"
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
              "f5b11a08"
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
              "kotoba/itonami/schedule.kotoba"
            ],
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "995fd31cec90b47d7542d9a80a8dd5c08a182126d04c54d6c470a2e2c798df0d"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "driver"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "70c78a05829688e85673a8cf2a84c9e9ae3bf8ff320c64c774c4f838fc4676d4"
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
          "name": "expected"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "computed-by"
              },
              "an independent minute-by-minute brute force in Asia/Tokyo (+540), outside this gate"
            ],
            [
              {
                "$edn": "kw",
                "name": "cases"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "vec",
                    "items": [
                      "*/15 * * * *",
                      1792638450000,
                      1792638900000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "0 9 * * *",
                      1792627200000,
                      1792713600000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "30 8 * * mon",
                      1792638000000,
                      1792971000000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "0 0 1 1 *",
                      1792638000000,
                      1798729200000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "0 12 13 * 5",
                      1792638000000,
                      1792724400000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "0 0 29 2 *",
                      1792638000000,
                      1835362800000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "5 4 * * 7",
                      1792638000000,
                      1792868700000
                    ]
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "1-5/2 3 * * *",
                      1792605780000,
                      1792605900000
                    ]
                  }
                ]
              }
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
              "{:ok true, :target :aarch64-linux, :format :static, :code-bytes 121141, :bytes 127488}"
            ],
            [
              {
                "$edn": "kw",
                "name": "image-sha256"
              },
              "c933963787d4a83174d98968a33743cedeacaa3e336c5103284bd6d0e36f8d06"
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
          "name": "negative-control"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "mutation"
              },
              "test-cron expects the 2028-02-29 case one minute late"
            ],
            [
              {
                "$edn": "kw",
                "name": "image-sha256"
              },
              "a7712953eb4643862c6fa4f7a8d6a0659783a2b08fba1811492b72b40857e9df"
            ],
            [
              {
                "$edn": "kw",
                "name": "result"
              },
              11
            ],
            [
              {
                "$edn": "kw",
                "name": "expected"
              },
              11
            ]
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
            "the .cljk test suite (unchanged by this commit, and Node-hosted)"
          ]
        }
      ]
    ]
  }
] as const;
