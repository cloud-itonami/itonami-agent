// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: app/test.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "app/test.edn",
  "sourceSha256": "d45f08ece91da4140ac0f99feb38b0025272b98ca86dfd67c03273912bcf9634",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AppTestRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":main",
    "keyKind": "keyword",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": ":optimizations",
    "keyKind": "keyword",
    "localName": "optimizations",
    "osdkProperty": "optimizations",
    "occurrences": 1
  },
  {
    "ednKey": ":output-dir",
    "keyKind": "keyword",
    "localName": "output-dir",
    "osdkProperty": "outputDir",
    "occurrences": 1
  },
  {
    "ednKey": ":output-to",
    "keyKind": "keyword",
    "localName": "output-to",
    "osdkProperty": "outputTo",
    "occurrences": 1
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AppTestRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::app/test.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::app/test.edn",
      "title": "cloud-itonami/itonami-agent::app/test.edn#root",
      "main": "\"itonami.app.test-runner\"",
      "outputTo": ".cljs-out/test/test.cjs",
      "outputDir": ".cljs-out/test/out",
      "optimizations": ":simple",
      "target": ":nodejs"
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
          "name": "main"
        },
        {
          "$edn": "sym",
          "name": "itonami.app.test-runner"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "output-to"
        },
        ".cljs-out/test/test.cjs"
      ],
      [
        {
          "$edn": "kw",
          "name": "output-dir"
        },
        ".cljs-out/test/out"
      ],
      [
        {
          "$edn": "kw",
          "name": "optimizations"
        },
        {
          "$edn": "kw",
          "name": "simple"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "target"
        },
        {
          "$edn": "kw",
          "name": "nodejs"
        }
      ]
    ]
  }
] as const;
