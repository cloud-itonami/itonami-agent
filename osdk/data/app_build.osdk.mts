// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: app/build.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "app/build.edn",
  "sourceSha256": "fb254019f1d5534e5bad7a83af143cd88dc28d48969146427cba9d500a044061",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AppBuildRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":browser-repl",
    "keyKind": "keyword",
    "localName": "browser-repl",
    "osdkProperty": "browserRepl",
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
    "ednKey": ":pretty-print",
    "keyKind": "keyword",
    "localName": "pretty-print",
    "osdkProperty": "prettyPrint",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AppBuildRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::app/build.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::app/build.edn",
      "title": "cloud-itonami/itonami-agent::app/build.edn#root",
      "main": "\"itonami.app.main\"",
      "outputTo": "dist/app.js",
      "outputDir": ".cljs-out/app",
      "optimizations": ":simple",
      "prettyPrint": false,
      "browserRepl": false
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
          "name": "itonami.app.main"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "output-to"
        },
        "dist/app.js"
      ],
      [
        {
          "$edn": "kw",
          "name": "output-dir"
        },
        ".cljs-out/app"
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
          "name": "pretty-print"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "name": "browser-repl"
        },
        false
      ]
    ]
  }
] as const;
