// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
  "sourceSha256": "f3700c2356473825300650ac0b85453de3b2f11f8732b107ddf810cc5fdc51d8",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AwaiWebResearch20261118IndexDraft396c90452d4396aaRecord",
  "AwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem",
  "AwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":awai-root",
    "keyKind": "keyword",
    "localName": "awai-root",
    "osdkProperty": "awaiRoot",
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
    "ednKey": ":captured-at",
    "keyKind": "keyword",
    "localName": "captured-at",
    "osdkProperty": "capturedAt",
    "occurrences": 3
  },
  {
    "ednKey": ":duplicates",
    "keyKind": "keyword",
    "localName": "duplicates",
    "osdkProperty": "duplicates",
    "occurrences": 1
  },
  {
    "ednKey": ":entries",
    "keyKind": "keyword",
    "localName": "entries",
    "osdkProperty": "entries",
    "occurrences": 1
  },
  {
    "ednKey": ":excluded",
    "keyKind": "keyword",
    "localName": "excluded",
    "osdkProperty": "excluded",
    "occurrences": 1
  },
  {
    "ednKey": ":final-url",
    "keyKind": "keyword",
    "localName": "final-url",
    "osdkProperty": "finalUrl",
    "occurrences": 3
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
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
    "ednKey": ":lang",
    "keyKind": "keyword",
    "localName": "lang",
    "osdkProperty": "lang",
    "occurrences": 3
  },
  {
    "ednKey": ":open-points",
    "keyKind": "keyword",
    "localName": "open-points",
    "osdkProperty": "openPoints",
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
    "ednKey": ":requested-url",
    "keyKind": "keyword",
    "localName": "requested-url",
    "osdkProperty": "requestedUrl",
    "occurrences": 3
  },
  {
    "ednKey": ":snapshot-id",
    "keyKind": "keyword",
    "localName": "snapshot-id",
    "osdkProperty": "snapshotId",
    "occurrences": 3
  },
  {
    "ednKey": ":snapshots",
    "keyKind": "keyword",
    "localName": "snapshots",
    "osdkProperty": "snapshots",
    "occurrences": 1
  },
  {
    "ednKey": ":summary",
    "keyKind": "keyword",
    "localName": "summary",
    "osdkProperty": "summary",
    "occurrences": 3
  },
  {
    "ednKey": ":tags",
    "keyKind": "keyword",
    "localName": "tags",
    "osdkProperty": "tags",
    "occurrences": 3
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#root",
      "kind": "awai.web-index-draft/1",
      "snapshots": "[{\":id\":\"sha256:25ddf2c883e0d1958ea971d279a7e4f0fd446724ee3db7db19dadabd4a62e484\",\":requested-url\":\"https://example.com/\",\":final-url\":\"https://example.com/\",\":captured-at\":\"2026-10-05T11:28:41Z\"},{\":id\":\"sha256:bc11566aa5572b5a79aba58917d78dad416d64041a82d7b5d0ff7e52c37a4540\",\":requested-url\":\"http://info.cern.ch/\",\":final-url\":\"http://info.cern.ch/\",\":captured-at\":\"2026-11-18T01:01:20.334Z\"},{\":id\":\"sha256:d78ac003f36a0ed898bcda19b10daaf5a928a250014fbb4a1daa823ef4e6b71b\",\":requested-url\":\"http://info.cern.ch/hypertext/WWW/TheProject.html\",\":final-url\":\"http://info.cern.ch/hypertext/WWW/TheProject.html\",\":captured-at\":\"2026-11-18T01:01:44.284Z\"}]",
      "entries": "[{\":snapshot-id\":\"sha256:25ddf2c883e0d1958ea971d279a7e4f0fd446724ee3db7db19dadabd4a62e484\",\":title\":\"Example Domain\",\":summary\":\"This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.\",\":tags\":[\"host:example.com\"],\":lang\":\"und\"},{\":snapshot-id\":\"sha256:bc11566aa5572b5a79aba58917d78dad416d64041a82d7b5d0ff7e52c37a4540\",\":title\":\"http://info.cern.ch\",\":summary\":\"From here you can: - Browse the first website - Browse the first website using the line-mode browser simulator - Learn about the birth of the web - Learn about CERN, the physics laboratory where the web was born\",\":tags\":[\"host:info.cern.ch\"],\":lang\":\"und\"},{\":snapshot-id\":\"sha256:d78ac003f36a0ed898bcda19b10daaf5a928a250014fbb4a1daa823ef4e6b71b\",\":title\":\"The World Wide Web project\",\":summary\":\"The World Wide Web project World Wide Web The WorldWideWeb (W3) is a wide-area hypermedia information retrieval initiative aiming to give universal access to a large universe of documents. Everything there is online about W3 is linked directly or indirectly to this document, inc…\",\":tags\":[\"host:info.cern.ch\",\"path:hypertext\"],\":lang\":\"und\"}]",
      "duplicates": "[]",
      "excluded": "[]",
      "openPoints": "[\"lang is \\\"und\\\" where the text has no kana; no language model was run\"]",
      "producedBy": "{\":profile\":\"awai-web-research\",\":batch\":\"396c90452d4396aa\",\":awai-root\":\"bafyreiheeuujthef7vidcdssi4iej7efl2fiqyiqlljntolligygs3ydl4\"}"
    }
  },
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:snapshots[0]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:snapshots[0]",
      "id": "sha256:25ddf2c883e0d1958ea971d279a7e4f0fd446724ee3db7db19dadabd4a62e484",
      "requestedUrl": "https://example.com/",
      "finalUrl": "https://example.com/",
      "capturedAt": "2026-10-05T11:28:41Z"
    }
  },
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:snapshots[1]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:snapshots[1]",
      "id": "sha256:bc11566aa5572b5a79aba58917d78dad416d64041a82d7b5d0ff7e52c37a4540",
      "requestedUrl": "http://info.cern.ch/",
      "finalUrl": "http://info.cern.ch/",
      "capturedAt": "2026-11-18T01:01:20.334Z"
    }
  },
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:snapshots[2]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:snapshots[2]",
      "id": "sha256:d78ac003f36a0ed898bcda19b10daaf5a928a250014fbb4a1daa823ef4e6b71b",
      "requestedUrl": "http://info.cern.ch/hypertext/WWW/TheProject.html",
      "finalUrl": "http://info.cern.ch/hypertext/WWW/TheProject.html",
      "capturedAt": "2026-11-18T01:01:44.284Z"
    }
  },
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:entries[0]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:entries[0]",
      "snapshotId": "sha256:25ddf2c883e0d1958ea971d279a7e4f0fd446724ee3db7db19dadabd4a62e484",
      "summary": "This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.",
      "tags": "[\"host:example.com\"]",
      "lang": "und"
    }
  },
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:entries[1]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:entries[1]",
      "snapshotId": "sha256:bc11566aa5572b5a79aba58917d78dad416d64041a82d7b5d0ff7e52c37a4540",
      "summary": "From here you can: - Browse the first website - Browse the first website using the line-mode browser simulator - Learn about the birth of the web - Learn about CERN, the physics laboratory where the web was born",
      "tags": "[\"host:info.cern.ch\"]",
      "lang": "und"
    }
  },
  {
    "objectApiName": "AwaiWebResearch20261118IndexDraft396c90452d4396aaEntriesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:entries[2]",
      "artifactId": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn",
      "title": "cloud-itonami/itonami-agent::docs/evidence/awai-web-research-20261118/index-draft-396c90452d4396aa.edn#:entries[2]",
      "snapshotId": "sha256:d78ac003f36a0ed898bcda19b10daaf5a928a250014fbb4a1daa823ef4e6b71b",
      "summary": "The World Wide Web project World Wide Web The WorldWideWeb (W3) is a wide-area hypermedia information retrieval initiative aiming to give universal access to a large universe of documents. Everything there is online about W3 is linked directly or indirectly to this document, inc…",
      "tags": "[\"host:info.cern.ch\",\"path:hypertext\"]",
      "lang": "und"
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
          "name": "kind"
        },
        "awai.web-index-draft/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "snapshots"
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
                    "name": "id"
                  },
                  "sha256:25ddf2c883e0d1958ea971d279a7e4f0fd446724ee3db7db19dadabd4a62e484"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-url"
                  },
                  "https://example.com/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "final-url"
                  },
                  "https://example.com/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "captured-at"
                  },
                  "2026-10-05T11:28:41Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "sha256:bc11566aa5572b5a79aba58917d78dad416d64041a82d7b5d0ff7e52c37a4540"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-url"
                  },
                  "http://info.cern.ch/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "final-url"
                  },
                  "http://info.cern.ch/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "captured-at"
                  },
                  "2026-11-18T01:01:20.334Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  "sha256:d78ac003f36a0ed898bcda19b10daaf5a928a250014fbb4a1daa823ef4e6b71b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-url"
                  },
                  "http://info.cern.ch/hypertext/WWW/TheProject.html"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "final-url"
                  },
                  "http://info.cern.ch/hypertext/WWW/TheProject.html"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "captured-at"
                  },
                  "2026-11-18T01:01:44.284Z"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "entries"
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
                    "name": "snapshot-id"
                  },
                  "sha256:25ddf2c883e0d1958ea971d279a7e4f0fd446724ee3db7db19dadabd4a62e484"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Example Domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes."
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "tags"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "host:example.com"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "lang"
                  },
                  "und"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "snapshot-id"
                  },
                  "sha256:bc11566aa5572b5a79aba58917d78dad416d64041a82d7b5d0ff7e52c37a4540"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "http://info.cern.ch"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "From here you can: - Browse the first website - Browse the first website using the line-mode browser simulator - Learn about the birth of the web - Learn about CERN, the physics laboratory where the web was born"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "tags"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "host:info.cern.ch"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "lang"
                  },
                  "und"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "snapshot-id"
                  },
                  "sha256:d78ac003f36a0ed898bcda19b10daaf5a928a250014fbb4a1daa823ef4e6b71b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "The World Wide Web project"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "The World Wide Web project World Wide Web The WorldWideWeb (W3) is a wide-area hypermedia information retrieval initiative aiming to give universal access to a large universe of documents. Everything there is online about W3 is linked directly or indirectly to this document, inc…"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "tags"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "host:info.cern.ch",
                      "path:hypertext"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "lang"
                  },
                  "und"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "duplicates"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "excluded"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "open-points"
        },
        {
          "$edn": "vec",
          "items": [
            "lang is \"und\" where the text has no kana; no language model was run"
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
              "awai-web-research"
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
                "name": "awai-root"
              },
              "bafyreiheeuujthef7vidcdssi4iej7efl2fiqyiqlljntolligygs3ydl4"
            ]
          ]
        }
      ]
    ]
  }
] as const;
