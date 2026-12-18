// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn",
  "sourceSha256": "516bb7bf4a6b25346188d81813ac19751c91a6f43557cc2125b9f300d9c5326e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedSese023ReceiveApmtResultRecord",
  "ExpectedSese023ReceiveApmtResultSourcesItem",
  "ExpectedSese023ReceiveApmtResultValidationItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":body-sha256",
    "keyKind": "keyword",
    "localName": "body-sha256",
    "osdkProperty": "bodySha256",
    "occurrences": 2
  },
  {
    "ednKey": ":comparison",
    "keyKind": "keyword",
    "localName": "comparison",
    "osdkProperty": "comparison",
    "occurrences": 1
  },
  {
    "ednKey": ":domain",
    "keyKind": "keyword",
    "localName": "domain",
    "osdkProperty": "domain",
    "occurrences": 1
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 2
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":layout",
    "keyKind": "keyword",
    "localName": "layout",
    "osdkProperty": "layout",
    "occurrences": 1
  },
  {
    "ednKey": ":level",
    "keyKind": "keyword",
    "localName": "level",
    "osdkProperty": "level",
    "occurrences": 3
  },
  {
    "ednKey": ":library",
    "keyKind": "keyword",
    "localName": "library",
    "osdkProperty": "library",
    "occurrences": 1
  },
  {
    "ednKey": ":message",
    "keyKind": "keyword",
    "localName": "message",
    "osdkProperty": "message",
    "occurrences": 1
  },
  {
    "ednKey": ":open-points",
    "keyKind": "keyword",
    "localName": "open-points",
    "osdkProperty": "openPoints",
    "occurrences": 1
  },
  {
    "ednKey": ":paths",
    "keyKind": "keyword",
    "localName": "paths",
    "osdkProperty": "paths",
    "occurrences": 1
  },
  {
    "ednKey": ":produced-by",
    "keyKind": "keyword",
    "localName": "produced-by",
    "osdkProperty": "producedBy",
    "occurrences": 1
  },
  {
    "ednKey": ":profile",
    "keyKind": "keyword",
    "localName": "profile",
    "osdkProperty": "profile",
    "occurrences": 1
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":request-sha256",
    "keyKind": "keyword",
    "localName": "request-sha256",
    "osdkProperty": "requestSha256",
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
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 3
  },
  {
    "ednKey": ":rule",
    "keyKind": "keyword",
    "localName": "rule",
    "osdkProperty": "rule",
    "occurrences": 3
  },
  {
    "ednKey": ":sent?",
    "keyKind": "keyword",
    "localName": "sent?",
    "osdkProperty": "sent",
    "occurrences": 1
  },
  {
    "ednKey": ":sha",
    "keyKind": "keyword",
    "localName": "sha",
    "osdkProperty": "sha",
    "occurrences": 1
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":standard",
    "keyKind": "keyword",
    "localName": "standard",
    "osdkProperty": "standard",
    "occurrences": 2
  },
  {
    "ednKey": ":validation",
    "keyKind": "keyword",
    "localName": "validation",
    "osdkProperty": "validation",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedSese023ReceiveApmtResultRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#root",
      "openPoints": "[\"L2 (market practice such as SMPG or a CSD's rules) not checked: ADR 0042 O3 is pending.\",\"L3 (acceptance by the holder's custodian or CSD) not checked: ADR 0042 O5 is pending.\",\"Not sent. The account holder reviews the draft and sends it through their own custodian.\",\"The MT54x text is for reading and comparison with sese.023 only. Its layout is checked against the modeled skeleton, not the SWIFT Standards MT (ADR 0042 O3); do not send it.\"]",
      "comparison": "{\":standard\":\"swift-mt\",\":id\":\"MT541\",\":body-sha256\":\"dd087594bde205798f107e4518a29d9d62e8ed72838f8faf5e341d9e9a750f0b\",\":layout\":\":modeled-skeleton-pass\"}",
      "requestId": "sese023-receive-apmt",
      "sources": "[{\":request-sha256\":\"ec452a3f8055b97e95f2d0f16fb6c086f622c624275928c050004e3168e56a16\"}]",
      "kind": "awai.fin-draft/1",
      "domain": ":securities",
      "sent": false,
      "validation": "[{\":level\":\":l1\",\":rule\":\"kotoba.swift.securities/validate\",\":result\":\":pass\"},{\":level\":\":l1\",\":rule\":\"parse-xml(xml->str doc) = doc\",\":result\":\":pass\"},{\":level\":\":l1\",\":rule\":\"read-message gives the request back\",\":result\":\":pass\"}]",
      "producedBy": "{\":profile\":\"awai-securities-ops\",\":library\":{\":repo\":\"kotoba-lang/kotoba\",\":paths\":[\"lib/kotoba.swift\",\"lib/kotoba.securities\"],\":sha\":\"4e7fc2b8e2d46944ea6bb0047c5897a312b64ac0\"}}",
      "message": "{\":standard\":\"iso20022\",\":id\":\"sese.023.001.09\",\":body-sha256\":\"469900ce41d529aad90aadf0c7261d99813d0576ddcb7401508094043398e904\"}"
    }
  },
  {
    "objectApiName": "ExpectedSese023ReceiveApmtResultSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:sources[0]",
      "requestSha256": "ec452a3f8055b97e95f2d0f16fb6c086f622c624275928c050004e3168e56a16"
    }
  },
  {
    "objectApiName": "ExpectedSese023ReceiveApmtResultValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:validation[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:validation[0]",
      "level": ":l1",
      "rule": "kotoba.swift.securities/validate",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedSese023ReceiveApmtResultValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:validation[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:validation[1]",
      "level": ":l1",
      "rule": "parse-xml(xml->str doc) = doc",
      "result": ":pass"
    }
  },
  {
    "objectApiName": "ExpectedSese023ReceiveApmtResultValidationItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:validation[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-securities-ops/fixtures/expected/sese023-receive-apmt.result.edn#:validation[2]",
      "level": ":l1",
      "rule": "read-message gives the request back",
      "result": ":pass"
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
          "name": "open-points"
        },
        {
          "$edn": "vec",
          "items": [
            "L2 (market practice such as SMPG or a CSD's rules) not checked: ADR 0042 O3 is pending.",
            "L3 (acceptance by the holder's custodian or CSD) not checked: ADR 0042 O5 is pending.",
            "Not sent. The account holder reviews the draft and sends it through their own custodian.",
            "The MT54x text is for reading and comparison with sese.023 only. Its layout is checked against the modeled skeleton, not the SWIFT Standards MT (ADR 0042 O3); do not send it."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "comparison"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "standard"
              },
              "swift-mt"
            ],
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              "MT541"
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "dd087594bde205798f107e4518a29d9d62e8ed72838f8faf5e341d9e9a750f0b"
            ],
            [
              {
                "$edn": "kw",
                "name": "layout"
              },
              {
                "$edn": "kw",
                "name": "modeled-skeleton-pass"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "sese023-receive-apmt"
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
                    "name": "request-sha256"
                  },
                  "ec452a3f8055b97e95f2d0f16fb6c086f622c624275928c050004e3168e56a16"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        "awai.fin-draft/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "name": "securities"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sent?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "name": "validation"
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
                    "name": "level"
                  },
                  {
                    "$edn": "kw",
                    "name": "l1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rule"
                  },
                  "kotoba.swift.securities/validate"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "pass"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "level"
                  },
                  {
                    "$edn": "kw",
                    "name": "l1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rule"
                  },
                  "parse-xml(xml->str doc) = doc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "pass"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "level"
                  },
                  {
                    "$edn": "kw",
                    "name": "l1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rule"
                  },
                  "read-message gives the request back"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "pass"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "produced-by"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "profile"
              },
              "awai-securities-ops"
            ],
            [
              {
                "$edn": "kw",
                "name": "library"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "repo"
                    },
                    "kotoba-lang/kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "paths"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "lib/kotoba.swift",
                        "lib/kotoba.securities"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha"
                    },
                    "4e7fc2b8e2d46944ea6bb0047c5897a312b64ac0"
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "message"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "standard"
              },
              "iso20022"
            ],
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              "sese.023.001.09"
            ],
            [
              {
                "$edn": "kw",
                "name": "body-sha256"
              },
              "469900ce41d529aad90aadf0c7261d99813d0576ddcb7401508094043398e904"
            ]
          ]
        }
      ]
    ]
  }
] as const;
