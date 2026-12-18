// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: docs/evidence/rail-selfhost-gate-20261022.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "docs/evidence/rail-selfhost-gate-20261022.edn",
  "sourceSha256": "788b5980f96b7671262a51702cd5d87293284403235783d9415c6fe4dad70757",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EvidenceRailSelfhostGate20261022Record"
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
    "occurrences": 2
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
    "objectApiName": "EvidenceRailSelfhostGate20261022Record",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/rail-selfhost-gate-20261022.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/rail-selfhost-gate-20261022.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/rail-selfhost-gate-20261022.edn#root",
      "schema": "itonami.selfhost-gate.v1",
      "date": "2026-10-22",
      "compiler": "{\":repo\":\"kotoba-lang/amu\",\":commit\":\"f5b11a08\",\":path\":\"seed/bootstrap/aarch64-linux-static-root.elf\",\":sha256\":\"8256bfd8462c2014bf1864f154e88aa7cbb16eda7754aaabf8bf2303dcfc8dc7\"}",
      "source": "{\":path\":\"kotoba/itonami/rail.kotoba\",\":sha256\":\"7323cbda522781370276c4c18cb8246d04bb5b0e14daca7b16be31cc9002f13d\"}",
      "driver": "{\":sha256\":\"64fb5c2d1502b0a7df36a2ce3a6e8b10fe995e8d50547b6775b691aaf6ea3131\",\":main\":\"1 + 2 + 4 + 8 + 16 over the five test-*\"}",
      "host": "{\":runtime\":\"podman --platform linux/arm64 --network none\",\":image\":\"docker.io/library/python:3.12-alpine\",\":image-digest\":\"sha256:57f679a3910bed1eb16ad722b904a118bca8586ec8ad39d98dd13350e7062cb2\"}",
      "compile": "{\":report\":\"{:ok true, :target :aarch64-linux, :format :static, :code-bytes 102028, :bytes 107008}\",\":image-sha256\":\"3bc6dcfe4fc56d409576878985c7c4ade5aba4b87dd12de2cd62f0c67532cc44\"}",
      "run": "{\":report\":\"{:status :ok :result 31 ...}\",\":result\":31,\":expected\":31}",
      "negativeControl": "{\":mutation\":\"test-hermes expects (hermes-provider-verdict \\\"mishima\\\") to be \\\"rail/ok\\\"\",\":image-sha256\":\"a9a6ac86773638eaa9b12d6466f5d188f81720a75afdea31c8d36dc331a8be57\",\":result\":27,\":expected\":27}",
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
              "kotoba/itonami/rail.kotoba"
            ],
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "7323cbda522781370276c4c18cb8246d04bb5b0e14daca7b16be31cc9002f13d"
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
              "64fb5c2d1502b0a7df36a2ce3a6e8b10fe995e8d50547b6775b691aaf6ea3131"
            ],
            [
              {
                "$edn": "kw",
                "name": "main"
              },
              "1 + 2 + 4 + 8 + 16 over the five test-*"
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
              "{:ok true, :target :aarch64-linux, :format :static, :code-bytes 102028, :bytes 107008}"
            ],
            [
              {
                "$edn": "kw",
                "name": "image-sha256"
              },
              "3bc6dcfe4fc56d409576878985c7c4ade5aba4b87dd12de2cd62f0c67532cc44"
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
              "{:status :ok :result 31 ...}"
            ],
            [
              {
                "$edn": "kw",
                "name": "result"
              },
              31
            ],
            [
              {
                "$edn": "kw",
                "name": "expected"
              },
              31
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
              "test-hermes expects (hermes-provider-verdict \"mishima\") to be \"rail/ok\""
            ],
            [
              {
                "$edn": "kw",
                "name": "image-sha256"
              },
              "a9a6ac86773638eaa9b12d6466f5d188f81720a75afdea31c8d36dc331a8be57"
            ],
            [
              {
                "$edn": "kw",
                "name": "result"
              },
              27
            ],
            [
              {
                "$edn": "kw",
                "name": "expected"
              },
              27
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
