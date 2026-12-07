// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-web-research/fixtures/expected/bundle.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
  "sourceSha256": "99cbb898d27c9e78fc264bddfea1636e580a01cdb2e535950235dd91a4ad1a84",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedBundleRecord",
  "ExpectedBundleSnapshotsItem",
  "ExpectedBundleEntriesItem",
  "ExpectedBundleExcludedItem"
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
    "occurrences": 5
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
    "ednKey": ":reason",
    "keyKind": "keyword",
    "localName": "reason",
    "osdkProperty": "reason",
    "occurrences": 2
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
    "objectApiName": "ExpectedBundleRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#root",
      "kind": "awai.web-index-draft/1",
      "snapshots": "[{\":id\":\"sha256:2b3958f2f554c2a7458f6e94cd8aa0ad7e3c81b506cef385f505b9dbbf20c1d8\",\":requested-url\":\"https://example.org/garden/guide\",\":final-url\":\"https://example.org/garden/guide\",\":captured-at\":\"2026-11-18T00:00:00.000Z\"},{\":id\":\"sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb\",\":requested-url\":\"https://example.org/notes/mirror\",\":final-url\":\"https://example.org/notes/mirror\",\":captured-at\":\"2026-11-18T00:00:00.000Z\"},{\":id\":\"sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078\",\":requested-url\":\"https://example.org/notes\",\":final-url\":\"https://example.org/notes\",\":captured-at\":\"2026-11-18T00:00:00.000Z\"}]",
      "entries": "[{\":snapshot-id\":\"sha256:2b3958f2f554c2a7458f6e94cd8aa0ad7e3c81b506cef385f505b9dbbf20c1d8\",\":title\":\"庭の手入れ ガイド\",\":summary\":\"季節ごとの庭の手入れを、道具と手順に分けてまとめた例示用のページです。\",\":tags\":[\"host:example.org\",\"path:garden\"],\":lang\":\"ja\"},{\":snapshot-id\":\"sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb\",\":title\":\"Field notes\",\":summary\":\"An illustrative page with no meta description. The summary therefore comes from the page text, cut at 280 characters so that long pages stay bounded in the index. This sentence keeps going to make the text longer than the limit, so the cut and the trailing ellipsis are both exer…\",\":tags\":[\"host:example.org\",\"path:notes\"],\":lang\":\"und\"},{\":snapshot-id\":\"sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078\",\":title\":\"Field notes\",\":summary\":\"An illustrative page with no meta description. The summary therefore comes from the page text, cut at 280 characters so that long pages stay bounded in the index. This sentence keeps going to make the text longer than the limit, so the cut and the trailing ellipsis are both exer…\",\":tags\":[\"host:example.org\",\"path:notes\"],\":lang\":\"und\"}]",
      "duplicates": "[[\"sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078\",\"sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb\"]]",
      "excluded": "[{\":id\":\"sha256:c33ff5a0d641230416a0558566e8f755452c1b63044e075ab3b1b19b85ce6486\",\":reason\":\":noindex\"},{\":id\":\"sha256:0000000000000000000000000000000000000000000000000000000000000000\",\":reason\":\":private-host\"}]",
      "openPoints": "[\"lang is \\\"und\\\" where the text has no kana; no language model was run\",\"duplicates are judged on identical normalized text only\"]",
      "producedBy": "{\":profile\":\"awai-web-research\",\":batch\":\"21487667ebbda321\",\":awai-root\":\"bafyreibsavky255i6equqapebowotdiof5v45l4s62nfkgd2v7hvxtsfla\"}"
    }
  },
  {
    "objectApiName": "ExpectedBundleSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:snapshots[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:snapshots[0]",
      "id": "sha256:2b3958f2f554c2a7458f6e94cd8aa0ad7e3c81b506cef385f505b9dbbf20c1d8",
      "requestedUrl": "https://example.org/garden/guide",
      "finalUrl": "https://example.org/garden/guide",
      "capturedAt": "2026-11-18T00:00:00.000Z"
    }
  },
  {
    "objectApiName": "ExpectedBundleSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:snapshots[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:snapshots[1]",
      "id": "sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb",
      "requestedUrl": "https://example.org/notes/mirror",
      "finalUrl": "https://example.org/notes/mirror",
      "capturedAt": "2026-11-18T00:00:00.000Z"
    }
  },
  {
    "objectApiName": "ExpectedBundleSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:snapshots[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:snapshots[2]",
      "id": "sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078",
      "requestedUrl": "https://example.org/notes",
      "finalUrl": "https://example.org/notes",
      "capturedAt": "2026-11-18T00:00:00.000Z"
    }
  },
  {
    "objectApiName": "ExpectedBundleEntriesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:entries[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:entries[0]",
      "snapshotId": "sha256:2b3958f2f554c2a7458f6e94cd8aa0ad7e3c81b506cef385f505b9dbbf20c1d8",
      "summary": "季節ごとの庭の手入れを、道具と手順に分けてまとめた例示用のページです。",
      "tags": "[\"host:example.org\",\"path:garden\"]",
      "lang": "ja"
    }
  },
  {
    "objectApiName": "ExpectedBundleEntriesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:entries[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:entries[1]",
      "snapshotId": "sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb",
      "summary": "An illustrative page with no meta description. The summary therefore comes from the page text, cut at 280 characters so that long pages stay bounded in the index. This sentence keeps going to make the text longer than the limit, so the cut and the trailing ellipsis are both exer…",
      "tags": "[\"host:example.org\",\"path:notes\"]",
      "lang": "und"
    }
  },
  {
    "objectApiName": "ExpectedBundleEntriesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:entries[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:entries[2]",
      "snapshotId": "sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078",
      "summary": "An illustrative page with no meta description. The summary therefore comes from the page text, cut at 280 characters so that long pages stay bounded in the index. This sentence keeps going to make the text longer than the limit, so the cut and the trailing ellipsis are both exer…",
      "tags": "[\"host:example.org\",\"path:notes\"]",
      "lang": "und"
    }
  },
  {
    "objectApiName": "ExpectedBundleExcludedItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:excluded[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:excluded[0]",
      "id": "sha256:c33ff5a0d641230416a0558566e8f755452c1b63044e075ab3b1b19b85ce6486",
      "reason": ":noindex"
    }
  },
  {
    "objectApiName": "ExpectedBundleExcludedItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:excluded[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-web-research/fixtures/expected/bundle.edn#:excluded[1]",
      "id": "sha256:0000000000000000000000000000000000000000000000000000000000000000",
      "reason": ":private-host"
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
                  "sha256:2b3958f2f554c2a7458f6e94cd8aa0ad7e3c81b506cef385f505b9dbbf20c1d8"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-url"
                  },
                  "https://example.org/garden/guide"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "final-url"
                  },
                  "https://example.org/garden/guide"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "captured-at"
                  },
                  "2026-11-18T00:00:00.000Z"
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
                  "sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-url"
                  },
                  "https://example.org/notes/mirror"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "final-url"
                  },
                  "https://example.org/notes/mirror"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "captured-at"
                  },
                  "2026-11-18T00:00:00.000Z"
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
                  "sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-url"
                  },
                  "https://example.org/notes"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "final-url"
                  },
                  "https://example.org/notes"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "captured-at"
                  },
                  "2026-11-18T00:00:00.000Z"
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
                  "sha256:2b3958f2f554c2a7458f6e94cd8aa0ad7e3c81b506cef385f505b9dbbf20c1d8"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "庭の手入れ ガイド"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "季節ごとの庭の手入れを、道具と手順に分けてまとめた例示用のページです。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "tags"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "host:example.org",
                      "path:garden"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "lang"
                  },
                  "ja"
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
                  "sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Field notes"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "An illustrative page with no meta description. The summary therefore comes from the page text, cut at 280 characters so that long pages stay bounded in the index. This sentence keeps going to make the text longer than the limit, so the cut and the trailing ellipsis are both exer…"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "tags"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "host:example.org",
                      "path:notes"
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
                  "sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Field notes"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "An illustrative page with no meta description. The summary therefore comes from the page text, cut at 280 characters so that long pages stay bounded in the index. This sentence keeps going to make the text longer than the limit, so the cut and the trailing ellipsis are both exer…"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "tags"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "host:example.org",
                      "path:notes"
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
          "items": [
            {
              "$edn": "vec",
              "items": [
                "sha256:e56820349fd58c5c791e7945f0bd7c937926c994fd2f37a82722e4ddd7777078",
                "sha256:5df8e3a7bf8e2a75ac937f3073c219e2a79c303375f3206cb5da55892f8ef4fb"
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "excluded"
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
                  "sha256:c33ff5a0d641230416a0558566e8f755452c1b63044e075ab3b1b19b85ce6486"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  {
                    "$edn": "kw",
                    "name": "noindex"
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
                    "name": "id"
                  },
                  "sha256:0000000000000000000000000000000000000000000000000000000000000000"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  {
                    "$edn": "kw",
                    "name": "private-host"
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
          "name": "open-points"
        },
        {
          "$edn": "vec",
          "items": [
            "lang is \"und\" where the text has no kana; no language model was run",
            "duplicates are judged on identical normalized text only"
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
              "21487667ebbda321"
            ],
            [
              {
                "$edn": "kw",
                "name": "awai-root"
              },
              "bafyreibsavky255i6equqapebowotdiof5v45l4s62nfkgd2v7hvxtsfla"
            ]
          ]
        }
      ]
    ]
  }
] as const;
