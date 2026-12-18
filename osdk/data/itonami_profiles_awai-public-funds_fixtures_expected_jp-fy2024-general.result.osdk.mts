// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
  "sourceSha256": "26eea1074ebc0e1198719aeaf174416ec606dcdd9d7a9a70cf88ca297bc5a02b",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExpectedJpFy2024GeneralResultRecord",
  "ExpectedJpFy2024GeneralResultSourcesItem",
  "ExpectedJpFy2024GeneralResultChecksItem",
  "ExpectedJpFy2024GeneralResultRowsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":account",
    "keyKind": "keyword",
    "localName": "account",
    "osdkProperty": "account",
    "occurrences": 1
  },
  {
    "ednKey": ":archive-sha256",
    "keyKind": "keyword",
    "localName": "archive-sha256",
    "osdkProperty": "archiveSha256",
    "occurrences": 2
  },
  {
    "ednKey": ":basis",
    "keyKind": "keyword",
    "localName": "basis",
    "osdkProperty": "basis",
    "occurrences": 470
  },
  {
    "ednKey": ":by-ministry",
    "keyKind": "keyword",
    "localName": "by-ministry",
    "osdkProperty": "byMinistry",
    "occurrences": 1
  },
  {
    "ednKey": ":carried-out",
    "keyKind": "keyword",
    "localName": "carried-out",
    "osdkProperty": "carriedOut",
    "occurrences": 67
  },
  {
    "ednKey": ":checks",
    "keyKind": "keyword",
    "localName": "checks",
    "osdkProperty": "checks",
    "occurrences": 1
  },
  {
    "ednKey": ":cofog",
    "keyKind": "keyword",
    "localName": "cofog",
    "osdkProperty": "cofog",
    "occurrences": 66
  },
  {
    "ednKey": ":cofog-map",
    "keyKind": "keyword",
    "localName": "cofog-map",
    "osdkProperty": "cofogMap",
    "occurrences": 1
  },
  {
    "ednKey": ":count",
    "keyKind": "keyword",
    "localName": "count",
    "osdkProperty": "count",
    "occurrences": 2
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":current-budget",
    "keyKind": "keyword",
    "localName": "current-budget",
    "osdkProperty": "currentBudget",
    "occurrences": 67
  },
  {
    "ednKey": ":did",
    "keyKind": "keyword",
    "localName": "did",
    "osdkProperty": "did",
    "occurrences": 66
  },
  {
    "ednKey": ":differing",
    "keyKind": "keyword",
    "localName": "differing",
    "osdkProperty": "differing",
    "occurrences": 2
  },
  {
    "ednKey": ":division",
    "keyKind": "keyword",
    "localName": "division",
    "osdkProperty": "division",
    "occurrences": 66
  },
  {
    "ednKey": ":fetched-at",
    "keyKind": "keyword",
    "localName": "fetched-at",
    "osdkProperty": "fetchedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":file",
    "keyKind": "keyword",
    "localName": "file",
    "osdkProperty": "file",
    "occurrences": 2
  },
  {
    "ednKey": ":first",
    "keyKind": "keyword",
    "localName": "first",
    "osdkProperty": "first",
    "occurrences": 2
  },
  {
    "ednKey": ":fiscal-year",
    "keyKind": "keyword",
    "localName": "fiscal-year",
    "osdkProperty": "fiscalYear",
    "occurrences": 1
  },
  {
    "ednKey": ":initial-budget",
    "keyKind": "keyword",
    "localName": "initial-budget",
    "osdkProperty": "initialBudget",
    "occurrences": 86
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 6
  },
  {
    "ednKey": ":level",
    "keyKind": "keyword",
    "localName": "level",
    "osdkProperty": "level",
    "occurrences": 1
  },
  {
    "ednKey": ":license",
    "keyKind": "keyword",
    "localName": "license",
    "osdkProperty": "license",
    "occurrences": 2
  },
  {
    "ednKey": ":method",
    "keyKind": "keyword",
    "localName": "method",
    "osdkProperty": "method",
    "occurrences": 402
  },
  {
    "ednKey": ":ministry",
    "keyKind": "keyword",
    "localName": "ministry",
    "osdkProperty": "ministry",
    "occurrences": 84
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 48
  },
  {
    "ednKey": ":only-in-initial",
    "keyKind": "keyword",
    "localName": "only-in-initial",
    "osdkProperty": "onlyInInitial",
    "occurrences": 1
  },
  {
    "ednKey": ":only-in-outturn",
    "keyKind": "keyword",
    "localName": "only-in-outturn",
    "osdkProperty": "onlyInOutturn",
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
    "ednKey": ":outturn",
    "keyKind": "keyword",
    "localName": "outturn",
    "osdkProperty": "outturn",
    "occurrences": 1
  },
  {
    "ednKey": ":outturn-budget",
    "keyKind": "keyword",
    "localName": "outturn-budget",
    "osdkProperty": "outturnBudget",
    "occurrences": 85
  },
  {
    "ednKey": ":outturn-budget-minus-initial",
    "keyKind": "keyword",
    "localName": "outturn-budget-minus-initial",
    "osdkProperty": "outturnBudgetMinusInitial",
    "occurrences": 18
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
    "ednKey": ":publisher",
    "keyKind": "keyword",
    "localName": "publisher",
    "osdkProperty": "publisher",
    "occurrences": 2
  },
  {
    "ednKey": ":purpose-codes",
    "keyKind": "keyword",
    "localName": "purpose-codes",
    "osdkProperty": "purposeCodes",
    "occurrences": 66
  },
  {
    "ednKey": ":ref",
    "keyKind": "keyword",
    "localName": "ref",
    "osdkProperty": "ref",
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
    "occurrences": 20
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 2
  },
  {
    "ednKey": ":rows",
    "keyKind": "keyword",
    "localName": "rows",
    "osdkProperty": "rows",
    "occurrences": 1
  },
  {
    "ednKey": ":rows-checked",
    "keyKind": "keyword",
    "localName": "rows-checked",
    "osdkProperty": "rowsChecked",
    "occurrences": 2
  },
  {
    "ednKey": ":scope",
    "keyKind": "keyword",
    "localName": "scope",
    "osdkProperty": "scope",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 2
  },
  {
    "ednKey": ":source-rows",
    "keyKind": "keyword",
    "localName": "source-rows",
    "osdkProperty": "sourceRows",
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
    "ednKey": ":spent",
    "keyKind": "keyword",
    "localName": "spent",
    "osdkProperty": "spent",
    "occurrences": 85
  },
  {
    "ednKey": ":spent-minus-initial",
    "keyKind": "keyword",
    "localName": "spent-minus-initial",
    "osdkProperty": "spentMinusInitial",
    "occurrences": 18
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 2
  },
  {
    "ednKey": ":totals",
    "keyKind": "keyword",
    "localName": "totals",
    "osdkProperty": "totals",
    "occurrences": 1
  },
  {
    "ednKey": ":unit",
    "keyKind": "keyword",
    "localName": "unit",
    "osdkProperty": "unit",
    "occurrences": 403
  },
  {
    "ednKey": ":unknown",
    "keyKind": "keyword",
    "localName": "unknown",
    "osdkProperty": "unknown",
    "occurrences": 1
  },
  {
    "ednKey": ":unmapped",
    "keyKind": "keyword",
    "localName": "unmapped",
    "osdkProperty": "unmapped",
    "occurrences": 1
  },
  {
    "ednKey": ":unmapped-spent",
    "keyKind": "keyword",
    "localName": "unmapped-spent",
    "osdkProperty": "unmappedSpent",
    "occurrences": 1
  },
  {
    "ednKey": ":unused",
    "keyKind": "keyword",
    "localName": "unused",
    "osdkProperty": "unused",
    "occurrences": 67
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 2
  },
  {
    "ednKey": ":value",
    "keyKind": "keyword",
    "localName": "value",
    "osdkProperty": "value",
    "occurrences": 402
  },
  {
    "ednKey": ":verified-sha256",
    "keyKind": "keyword",
    "localName": "verified-sha256",
    "osdkProperty": "verifiedSha256",
    "occurrences": 2
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 1
  },
  {
    "ednKey": ":without-did",
    "keyKind": "keyword",
    "localName": "without-did",
    "osdkProperty": "withoutDid",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#root",
      "openPoints": "[\"The COFOG division of each purpose code is this profile's assumption (data/cofog-map.edn); :low confidence codes are partly in other divisions.\",\"Unmapped codes (reserves, disaster spending, unspecified items) are reported separately, not spread over divisions.\",\"Initial budget and outturn differ by supplementary budgets, reserve use, transfers and carry-overs; the difference is shown without a cause.\",\"国債費 includes principal repayment, which is financing rather than expense in GFS/COFOG.\",\"The outturn CSV does not state its fiscal year; it is taken from the request and its source title.\",\"Only the general account of the central government; special accounts and local government are out of scope (ADR 0046 D1, O3).\"]",
      "requestId": "jp-fy2024-general",
      "unit": "JPY",
      "sources": "[{\":role\":\":initial-budget\",\":publisher\":\"財務省 予算書・決算書データベース\",\":license\":\"公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)\",\":verified-sha256\":true,\":file\":\"sources/DL202411001b.csv\",\":title\":\"令和6年度 一般会計 歳入予算明細書及び歳出予定経費要求書(科目別内訳)【CSV版】 (歳出, member DL202411001b.csv)\",\":archive-sha256\":\"234bd440ac8647a07e458e3609457d00a133ffbbef2fc766b1421e1c5510e06f\",\":url\":\"https://www.bb.mof.go.jp/server/2024/csv/DL202411001.zip\",\":sha256\":\"abc3426580f2e8c5b93e15ed9b7a26698671d5bbc37040b889b98d484774e931\",\":fetched-at\":\"2026-11-18T00:08:18Z\"},{\":role\":\":outturn\",\":publisher\":\"財務省 予算書・決算書データベース\",\":license\":\"公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)\",\":verified-sha256\":true,\":file\":\"sources/DL202477001b.csv\",\":title\":\"令和6年度 一般会計 歳入決算明細書及び歳出決算報告書(科目別内訳)【CSV版】 (歳出, member DL202477001b.csv)\",\":archive-sha256\":\"5536fd4f9477cf4ce312d74f9000c8822d979fc1098adefa645d49a6d1e187e4\",\":url\":\"https://www.bb.mof.go.jp/server/2024/csv/DL202477001.zip\",\":sha256\":\"3e1932534a94be40cf4af47d6cd8c6312497f1d552d210ec42e6e3a8a444e959\",\":fetched-at\":\"2026-11-18T00:08:19Z\"}]",
      "sourceRows": "{\":initial-budget\":6718,\":outturn\":6962}",
      "cofogMap": "{\":ref\":\"data/cofog-map.edn\",\":version\":\"2026-11-18\",\":basis\":\":assumed\"}",
      "checks": "[{\":kind\":\":outturn-current-budget-identity\",\":rows-checked\":6962,\":result\":\":match\",\":differing\":{\":count\":0,\":first\":[]}},{\":kind\":\":outturn-disposition-identity\",\":rows-checked\":6962,\":result\":\":match\",\":differing\":{\":count\":0,\":first\":[]}},{\":kind\":\":initial-vs-outturn-budget-by-ministry\",\":by-ministry\":[{\":ministry\":\"デジタル庁\",\":initial-budget\":496407038000,\":outturn-budget\":196072851050,\":spent\":198250823698,\":outturn-budget-minus-initial\":-300334186950,\":spent-minus-initial\":-298156214302,\":result\":\":differs\"},{\":ministry\":\"会計検査院\",\":initial-budget\":16282621000,\":outturn-budget\":16952954826,\":spent\":16302987050,\":outturn-budget-minus-initial\":670333826,\":spent-minus-initial\":20366050,\":result\":\":differs\"},{\":ministry\":\"内閣\",\":initial-budget\":111459939000,\":outturn-budget\":187060797734,\":spent\":169476013965,\":outturn-budget-minus-initial\":75600858734,\":spent-minus-initial\":58016074965,\":result\":\":differs\"},{\":ministry\":\"内閣府\",\":initial-budget\":5067112425000,\":outturn-budget\":5452442730979,\":spent\":4756928108944,\":outturn-budget-minus-initial\":385330305979,\":spent-minus-initial\":-310184316056,\":result\":\":differs\"},{\":ministry\":\"厚生労働省\",\":initial-budget\":33819068928000,\":outturn-budget\":34670921564166,\":spent\":32099561311892,\":outturn-budget-minus-initial\":851852636166,\":spent-minus-initial\":-1719507616108,\":result\":\":differs\"},{\":ministry\":\"国会\",\":initial-budget\":129977426000,\":outturn-budget\":134777911000,\":spent\":132575517272,\":outturn-budget-minus-initial\":4800485000,\":spent-minus-initial\":2598091272,\":result\":\":differs\"},{\":ministry\":\"国土交通省\",\":initial-budget\":6096484115000,\":outturn-budget\":8309839645861,\":spent\":8349877040662,\":outturn-budget-minus-initial\":2213355530861,\":spent-minus-initial\":2253392925662,\":result\":\":differs\"},{\":ministry\":\"外務省\",\":initial-budget\":725715593000,\":outturn-budget\":954834458325,\":spent\":951291260675,\":outturn-budget-minus-initial\":229118865325,\":spent-minus-initial\":225575667675,\":result\":\":differs\"},{\":ministry\":\"文部科学省\",\":initial-budget\":5338440212000,\":outturn-budget\":6857435787770,\":spent\":6644291668774,\":outturn-budget-minus-initial\":1518995575770,\":spent-minus-initial\":1305851456774,\":result\":\":differs\"},{\":ministry\":\"法務省\",\":initial-budget\":740479227000,\":outturn-budget\":906515600492,\":spent\":884857174704,\":outturn-budget-minus-initial\":166036373492,\":spent-minus-initial\":144377947704,\":result\":\":differs\"},{\":ministry\":\"環境省\",\":initial-budget\":320712419000,\":outturn-budget\":580045423670,\":spent\":601198206992,\":outturn-budget-minus-initial\":259333004670,\":spent-minus-initial\":280485787992,\":result\":\":differs\"},{\":ministry\":\"皇室費\",\":initial-budget\":10141535000,\":outturn-budget\":10395539000,\":spent\":8588386029,\":outturn-budget-minus-initial\":254004000,\":spent-minus-initial\":-1553148971,\":result\":\":differs\"},{\":ministry\":\"経済産業省\",\":initial-budget\":869511554000,\":outturn-budget\":4770079949420,\":spent\":6418920867715,\":outturn-budget-minus-initial\":3900568395420,\":spent-minus-initial\":5549409313715,\":result\":\":differs\"},{\":ministry\":\"総務省\",\":initial-budget\":18210671996000,\":outturn-budget\":21506068644989,\":spent\":22513630313232,\":outturn-budget-minus-initial\":3295396648989,\":spent-minus-initial\":4302958317232,\":result\":\":differs\"},{\":ministry\":\"裁判所\",\":initial-budget\":330979009000,\":outturn-budget\":354449378000,\":spent\":332296053276,\":outturn-budget-minus-initial\":23470369000,\":spent-minus-initial\":1317044276,\":result\":\":differs\"},{\":ministry\":\"財務省\",\":initial-budget\":30277723415000,\":outturn-budget\":29659014746760,\":spent\":27348178977969,\":outturn-budget-minus-initial\":-618708668240,\":spent-minus-initial\":-2929544437031,\":result\":\":differs\"},{\":ministry\":\"農林水産省\",\":initial-budget\":2093344256000,\":outturn-budget\":3172573384349,\":spent\":3031769764245,\":outturn-budget-minus-initial\":1079229128349,\":spent-minus-initial\":938425508245,\":result\":\":differs\"},{\":ministry\":\"防衛省\",\":initial-budget\":7917176714000,\":outturn-budget\":8775492357609,\":spent\":8566004152486,\":outturn-budget-minus-initial\":858315643609,\":spent-minus-initial\":648827438486,\":result\":\":differs\"}]},{\":kind\":\":ministry-coverage\",\":only-in-initial\":[],\":only-in-outturn\":[],\":without-did\":[\"内閣\",\"国会\",\"皇室費\",\"裁判所\"]},{\":kind\":\":purpose-code-coverage\",\":unmapped\":[\"051\",\"053\",\"059\",\"074\",\"088\",\"089\",\"106\",\"107\",\"110\",\"191\",\"199\"],\":unknown\":[]}]",
      "scope": "{\":country\":\"JP\",\":level\":\":central\",\":account\":\":general\",\":fiscal-year\":\"2024\"}",
      "totals": "{\":initial-budget\":{\":value\":112571688422000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of all 目 rows x 1000\"},\":outturn-budget\":{\":value\":126514973726000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of all 歳出予算額\"},\":current-budget\":{\":value\":137578249935601,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of all 歳出予算現額\"},\":spent\":{\":value\":123023998629580,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of all 支出済歳出額\"},\":carried-out\":{\":value\":10243266020197,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of all 翌年度繰越額\"},\":unused\":{\":value\":4310985285824,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of all 不用額\"},\":unmapped-spent\":{\":value\":7997262328178,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額 with an unmapped or unknown purpose code\"}}",
      "rows": "[{\":initial-budget\":{\":value\":496346513000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"073\"]},\":spent\":{\":value\":198222123698,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":8027561389,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":92816357310,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":299066042397,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:agency:digital\",\":outturn-budget\":{\":value\":196041261050,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"デジタル庁\"},{\":initial-budget\":{\":value\":60525000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":28700000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2890000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":31590000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:agency:digital\",\":outturn-budget\":{\":value\":31590000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"デジタル庁\"},{\":initial-budget\":{\":value\":16235071000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\"]},\":spent\":{\":value\":16257252050,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":871239980,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":388245079,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":17516737109,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit\",\":outturn-budget\":{\":value\":16904939826,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"会計検査院\"},{\":initial-budget\":{\":value\":47550000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":45735000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2280000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":48015000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit\",\":outturn-budget\":{\":value\":48015000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"会計検査院\"},{\":initial-budget\":{\":value\":111345988000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\"]},\":spent\":{\":value\":169373751365,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":5507394269,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":41735951766,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":216617097400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":186958861734,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣\"},{\":initial-budget\":{\":value\":113951000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":102262600,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":1823400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":104086000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":101936000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣\"},{\":initial-budget\":{\":value\":308473623000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"015\",\"016\",\"029\",\"073\"]},\":spent\":{\":value\":297684210552,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":26694040430,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":74111491960,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":398489742942,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":342840948979,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":231433256000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]},\":spent\":{\":value\":257012754944,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":8520510113,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":34041476494,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":299574741551,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":266844841000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":142657950000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"062\"]},\":spent\":{\":value\":5376000033,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":427664561,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":663113643,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":6466778237,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":5585287000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":3521096000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\",\"087\"]},\":spent\":{\":value\":2162817834,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":150658166,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":2313476000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":2313476000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":1663768000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"08\",\":name\":\"Recreation, culture and religion\",\":basis\":\":assumed\",\":purpose-codes\":[\"072\"]},\":spent\":{\":value\":1610082294,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":56863706,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":1666946000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":1666946000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":6141654000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"09\",\":name\":\"Education\",\":basis\":\":assumed\",\":purpose-codes\":[\"071\"]},\":spent\":{\":value\":2102368034,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":93085966,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":1457842000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":3653296000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":3173330000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":1515862462000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\",\"083\"]},\":spent\":{\":value\":1121172333149,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":43706198475,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":144183939155,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":1309062470779,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":1206442421000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":2857358616000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"088\",\"089\",\"191\",\"199\"]},\":spent\":{\":value\":3069807542104,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":39377502446,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":793152581423,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":3902337625973,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:cabinet:cao\",\":outturn-budget\":{\":value\":3623575481000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"内閣府\"},{\":initial-budget\":{\":value\":126415409000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":291864202886,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":23663363408,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":117689147034,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":433216713328,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw\",\":outturn-budget\":{\":value\":286046068166,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"厚生労働省\"},{\":initial-budget\":{\":value\":789530270000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\",\"087\"]},\":spent\":{\":value\":1027548391001,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":177448618702,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":347187605354,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":1552184615057,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw\",\":outturn-budget\":{\":value\":1138845016000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"厚生労働省\"},{\":initial-budget\":{\":value\":32883833809000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\",\"082\",\"083\",\"085\",\"099\"]},\":spent\":{\":value\":30756983470491,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2395907341054,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":252166769961,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":33405057581506,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw\",\":outturn-budget\":{\":value\":33216812560000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"厚生労働省\"},{\":initial-budget\":{\":value\":19289440000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"088\",\"089\",\"199\"]},\":spent\":{\":value\":23165247514,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":8436180661,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":9444565000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":41045993175,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw\",\":outturn-budget\":{\":value\":29217920000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"厚生労働省\"},{\":initial-budget\":{\":value\":129806693000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"012\",\"029\"]},\":spent\":{\":value\":132410410372,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":3231680170,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":5185111137,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":140827201679,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":134604143000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国会\"},{\":initial-budget\":{\":value\":170733000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":165106900,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":8661100,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":173768000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":173768000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国会\"},{\":initial-budget\":{\":value\":225730546000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":331740430763,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":10675189437,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":100901339613,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":443316959813,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":346410008861,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":259174729000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]},\":spent\":{\":value\":346237209061,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2937863931,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":33793368073,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":382968441065,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":353140919000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":4296257355000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"062\",\"063\"]},\":spent\":{\":value\":5333585938555,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":46987794850,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":2333271799966,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":7713845533371,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":5351396488000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":156106000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"06\",\":name\":\"Housing and community amenities\",\":basis\":\":assumed\",\":purpose-codes\":[\"084\"]},\":spent\":{\":value\":312981739612,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":33127189284,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":188890883007,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":534999811903,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":315278125000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":2912000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\"]},\":spent\":{\":value\":42833738724,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":1016518636,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":1408535000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":45258792360,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":75322000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"085\",\"099\"]},\":spent\":{\":value\":51060205,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":24261795,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":75322000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":75322000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":1156228163000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"088\",\"089\",\"191\",\"199\"]},\":spent\":{\":value\":1982446923742,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":52405626329,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":1187130502243,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":3221983052314,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mlit\",\":outturn-budget\":{\":value\":1943538783000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"国土交通省\"},{\":initial-budget\":{\":value\":725588907000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"015\",\"029\"]},\":spent\":{\":value\":951181144275,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":18396116818,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":125301505633,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":1094878766726,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mofa\",\":outturn-budget\":{\":value\":954714497325,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"外務省\"},{\":initial-budget\":{\":value\":126686000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":110116400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":9845600,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":119962000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mofa\",\":outturn-budget\":{\":value\":119961000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"外務省\"},{\":initial-budget\":{\":value\":1156905769000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":1804066948775,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":18621911084,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":220978338578,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":2043667198437,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\":outturn-budget\":{\":value\":1638564610770,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"文部科学省\"},{\":initial-budget\":{\":basis\":\":unknown\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"054\",\"063\"]},\":spent\":{\":value\":3134463704,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":710543591,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":762485705,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":4607493000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\":outturn-budget\":{\":value\":4470168000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"文部科学省\"},{\":initial-budget\":{\":value\":149875373000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"08\",\":name\":\"Recreation, culture and religion\",\":basis\":\":assumed\",\":purpose-codes\":[\"072\"]},\":spent\":{\":value\":197464130752,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":5750189679,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":40852341604,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":244066662035,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\":outturn-budget\":{\":value\":213167247000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"文部科学省\"},{\":initial-budget\":{\":value\":3885511518000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"09\",\":name\":\"Education\",\":basis\":\":assumed\",\":purpose-codes\":[\"071\"]},\":spent\":{\":value\":4178325900625,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":60856705072,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":369336741302,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":4608519346999,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\":outturn-budget\":{\":value\":4284143933000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"文部科学省\"},{\":initial-budget\":{\":value\":145594240000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\",\"083\"]},\":spent\":{\":value\":451194610718,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":237904341282,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":689098952000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\":outturn-budget\":{\":value\":689098952000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"文部科学省\"},{\":initial-budget\":{\":value\":553312000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"059\",\"074\",\"089\",\"199\"]},\":spent\":{\":value\":10105614200,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2168905800,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":23053874000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":35328394000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mext\",\":outturn-budget\":{\":value\":27990877000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"文部科学省\"},{\":initial-budget\":{\":value\":260234000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\"]},\":spent\":{\":value\":96072585703,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":1204909485,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":24963557986,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":122241053174,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:moj\",\":outturn-budget\":{\":value\":99143765492,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"法務省\"},{\":initial-budget\":{\":value\":734790724000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]},\":spent\":{\":value\":778237106343,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":12268736264,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":48896827438,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":839402670045,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:moj\",\":outturn-budget\":{\":value\":801774766000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"法務省\"},{\":initial-budget\":{\":value\":5428269000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"191\",\"199\"]},\":spent\":{\":value\":10547482658,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":387047342,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":10934530000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:moj\",\":outturn-budget\":{\":value\":5597069000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"法務省\"},{\":initial-budget\":{\":value\":114840355000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":140150296541,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":9563214417,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":24113453959,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":173826964917,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:env\",\":outturn-budget\":{\":value\":146899496670,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"環境省\"},{\":initial-budget\":{\":value\":36533464000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"063\"]},\":spent\":{\":value\":43172020337,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2088375792,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":9175570162,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":54435966291,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:env\",\":outturn-budget\":{\":value\":45276123000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"環境省\"},{\":initial-budget\":{\":value\":38806922000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\",\"087\"]},\":spent\":{\":value\":128020945015,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":3103733886,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":110579943000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":241704621901,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:env\",\":outturn-budget\":{\":value\":145553736000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"環境省\"},{\":initial-budget\":{\":value\":130531678000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"088\",\"089\",\"191\",\"199\"]},\":spent\":{\":value\":289854945099,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":2911776650,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":64419608928,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":357186330677,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:env\",\":outturn-budget\":{\":value\":242316068000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"環境省\"},{\":initial-budget\":{\":value\":10139863000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"011\"]},\":spent\":{\":value\":8587006329,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":474351059,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":2058539612,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":11119897000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":10393867000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"皇室費\"},{\":initial-budget\":{\":value\":1672000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"199\"]},\":spent\":{\":value\":1379700,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":292300,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":1672000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":1672000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"皇室費\"},{\":initial-budget\":{\":value\":52193792000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":79979452574,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":6160783653,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":3884853136,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":90025089363,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:meti\",\":outturn-budget\":{\":value\":82976659420,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"経済産業省\"},{\":initial-budget\":{\":value\":817057369000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"062\"]},\":spent\":{\":value\":6338669117341,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":129147537553,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":497842342614,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":6965658997508,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:meti\",\":outturn-budget\":{\":value\":4686804242000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"経済産業省\"},{\":initial-budget\":{\":value\":260393000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":272297800,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":26750200,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":299048000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:meti\",\":outturn-budget\":{\":value\":299048000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"経済産業省\"},{\":initial-budget\":{\":value\":17919175265000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"013\",\"016\",\"021\",\"029\",\"073\"]},\":spent\":{\":value\":19943034717786,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":29320475501,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":205032611437,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":20177387804724,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\":outturn-budget\":{\":value\":19946094834989,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"総務省\"},{\":initial-budget\":{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"02\",\":name\":\"Defence\",\":basis\":\":assumed\",\":purpose-codes\":[\"030\"]},\":spent\":{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\":outturn-budget\":{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"総務省\"},{\":initial-budget\":{\":value\":11550477000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]},\":spent\":{\":value\":19627988613,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":998482033,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":13862890354,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":34489361000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\":outturn-budget\":{\":value\":20936621000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"総務省\"},{\":initial-budget\":{\":value\":131430876000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"063\"]},\":spent\":{\":value\":254522542592,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":21464570257,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":46724205497,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":322711318346,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\":outturn-budget\":{\":value\":277524014000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"総務省\"},{\":initial-budget\":{\":value\":70544081000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"091\",\"092\",\"099\"]},\":spent\":{\":value\":64416405624,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":6047135376,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":70463541000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\":outturn-budget\":{\":value\":70463541000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"総務省\"},{\":initial-budget\":{\":value\":40431297000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"059\",\"089\",\"191\",\"199\"]},\":spent\":{\":value\":2194488658617,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":29549631762,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":607962510380,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":2832000800759,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:soumu\",\":outturn-budget\":{\":value\":1153509634000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"総務省\"},{\":initial-budget\":{\":value\":173462000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"029\"]},\":spent\":{\":value\":173409400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":52600,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":173462000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":173462000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"裁判所\"},{\":initial-budget\":{\":value\":329805474000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]},\":spent\":{\":value\":331159300776,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":9435069912,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":25894428345,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":366488799033,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":353249923000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"裁判所\"},{\":initial-budget\":{\":value\":1000073000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":963343100,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":62649900,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":1025993000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":null,\":outturn-budget\":{\":value\":1025993000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"裁判所\"},{\":initial-budget\":{\":value\":28073536221000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"015\",\"016\",\"017\",\"018\",\"029\",\"100\"]},\":spent\":{\":value\":26952858926976,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":243038284482,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":74472440565,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":27270369652023,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mof\",\":outturn-budget\":{\":value\":27222571533760,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"財務省\"},{\":initial-budget\":{\":value\":109789524000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"062\"]},\":spent\":{\":value\":139479498997,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":3341981003,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":133397000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":142954877000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mof\",\":outturn-budget\":{\":value\":142824877000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"財務省\"},{\":initial-budget\":{\":value\":84599850000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\"]},\":spent\":{\":value\":72534124000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":12030945000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":84565069000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mof\",\":outturn-budget\":{\":value\":84565069000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"財務省\"},{\":initial-budget\":{\":value\":2009797820000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"106\",\"107\",\"110\",\"199\"]},\":spent\":{\":value\":183306427996,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":340779252004,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":37500,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":524085717500,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mof\",\":outturn-budget\":{\":value\":2209053267000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"財務省\"},{\":initial-budget\":{\":value\":92450468000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":115560208436,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":4480019576,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":6800743854,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":126840971866,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:maff\",\":outturn-budget\":{\":value\":118088893349,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"農林水産省\"},{\":initial-budget\":{\":value\":1908417379000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"061\",\"065\"]},\":spent\":{\":value\":2706477685461,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":85916797446,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":792880925964,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":3585275408871,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:maff\",\":outturn-budget\":{\":value\":2838809853000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"農林水産省\"},{\":initial-budget\":{\":value\":92476409000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"089\",\"199\"]},\":spent\":{\":value\":209731870348,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":6233958549,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":174705538135,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":390671367032,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:maff\",\":outturn-budget\":{\":value\":215674638000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"農林水産省\"},{\":initial-budget\":{\":value\":1010656000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]},\":spent\":{\":value\":36760483061,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":812170448,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":270238100,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":37842891609,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mod\",\":outturn-budget\":{\":value\":36088737609,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"防衛省\"},{\":initial-budget\":{\":value\":7893070102000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":\"02\",\":name\":\"Defence\",\":basis\":\":assumed\",\":purpose-codes\":[\"030\"]},\":spent\":{\":value\":8507124995025,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":116222693590,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":968685444191,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":9592033132806,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mod\",\":outturn-budget\":{\":value\":8716329735000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"防衛省\"},{\":initial-budget\":{\":value\":23095956000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"},\":cofog\":{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]},\":spent\":{\":value\":22118674400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"},\":unused\":{\":value\":185046600,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"},\":carried-out\":{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"},\":current-budget\":{\":value\":22303721000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"},\":did\":\"did:web:open-jpn-gov.etzhayyim.com:ministry:mod\",\":outturn-budget\":{\":value\":23073885000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"},\":ministry\":\"防衛省\"}]",
      "kind": "awai.public-funds/1",
      "producedBy": "{\":profile\":\"awai-public-funds\"}"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:sources[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:sources[0]",
      "role": ":initial-budget",
      "publisher": "財務省 予算書・決算書データベース",
      "license": "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)",
      "verifiedSha256": true,
      "file": "sources/DL202411001b.csv",
      "archiveSha256": "234bd440ac8647a07e458e3609457d00a133ffbbef2fc766b1421e1c5510e06f",
      "url": "https://www.bb.mof.go.jp/server/2024/csv/DL202411001.zip",
      "sha256": "abc3426580f2e8c5b93e15ed9b7a26698671d5bbc37040b889b98d484774e931",
      "fetchedAt": "2026-11-18T00:08:18Z"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultSourcesItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:sources[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:sources[1]",
      "role": ":outturn",
      "publisher": "財務省 予算書・決算書データベース",
      "license": "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)",
      "verifiedSha256": true,
      "file": "sources/DL202477001b.csv",
      "archiveSha256": "5536fd4f9477cf4ce312d74f9000c8822d979fc1098adefa645d49a6d1e187e4",
      "url": "https://www.bb.mof.go.jp/server/2024/csv/DL202477001.zip",
      "sha256": "3e1932534a94be40cf4af47d6cd8c6312497f1d552d210ec42e6e3a8a444e959",
      "fetchedAt": "2026-11-18T00:08:19Z"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[0]",
      "kind": ":outturn-current-budget-identity",
      "rowsChecked": 6962,
      "result": ":match",
      "differing": "{\":count\":0,\":first\":[]}",
      "byMinistry": "",
      "onlyInInitial": "",
      "onlyInOutturn": "",
      "withoutDid": "",
      "unmapped": "",
      "unknown": ""
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[1]",
      "kind": ":outturn-disposition-identity",
      "rowsChecked": 6962,
      "result": ":match",
      "differing": "{\":count\":0,\":first\":[]}",
      "byMinistry": "",
      "onlyInInitial": "",
      "onlyInOutturn": "",
      "withoutDid": "",
      "unmapped": "",
      "unknown": ""
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[2]",
      "kind": ":initial-vs-outturn-budget-by-ministry",
      "rowsChecked": 0,
      "result": "",
      "differing": "",
      "byMinistry": "[{\":ministry\":\"デジタル庁\",\":initial-budget\":496407038000,\":outturn-budget\":196072851050,\":spent\":198250823698,\":outturn-budget-minus-initial\":-300334186950,\":spent-minus-initial\":-298156214302,\":result\":\":differs\"},{\":ministry\":\"会計検査院\",\":initial-budget\":16282621000,\":outturn-budget\":16952954826,\":spent\":16302987050,\":outturn-budget-minus-initial\":670333826,\":spent-minus-initial\":20366050,\":result\":\":differs\"},{\":ministry\":\"内閣\",\":initial-budget\":111459939000,\":outturn-budget\":187060797734,\":spent\":169476013965,\":outturn-budget-minus-initial\":75600858734,\":spent-minus-initial\":58016074965,\":result\":\":differs\"},{\":ministry\":\"内閣府\",\":initial-budget\":5067112425000,\":outturn-budget\":5452442730979,\":spent\":4756928108944,\":outturn-budget-minus-initial\":385330305979,\":spent-minus-initial\":-310184316056,\":result\":\":differs\"},{\":ministry\":\"厚生労働省\",\":initial-budget\":33819068928000,\":outturn-budget\":34670921564166,\":spent\":32099561311892,\":outturn-budget-minus-initial\":851852636166,\":spent-minus-initial\":-1719507616108,\":result\":\":differs\"},{\":ministry\":\"国会\",\":initial-budget\":129977426000,\":outturn-budget\":134777911000,\":spent\":132575517272,\":outturn-budget-minus-initial\":4800485000,\":spent-minus-initial\":2598091272,\":result\":\":differs\"},{\":ministry\":\"国土交通省\",\":initial-budget\":6096484115000,\":outturn-budget\":8309839645861,\":spent\":8349877040662,\":outturn-budget-minus-initial\":2213355530861,\":spent-minus-initial\":2253392925662,\":result\":\":differs\"},{\":ministry\":\"外務省\",\":initial-budget\":725715593000,\":outturn-budget\":954834458325,\":spent\":951291260675,\":outturn-budget-minus-initial\":229118865325,\":spent-minus-initial\":225575667675,\":result\":\":differs\"},{\":ministry\":\"文部科学省\",\":initial-budget\":5338440212000,\":outturn-budget\":6857435787770,\":spent\":6644291668774,\":outturn-budget-minus-initial\":1518995575770,\":spent-minus-initial\":1305851456774,\":result\":\":differs\"},{\":ministry\":\"法務省\",\":initial-budget\":740479227000,\":outturn-budget\":906515600492,\":spent\":884857174704,\":outturn-budget-minus-initial\":166036373492,\":spent-minus-initial\":144377947704,\":result\":\":differs\"},{\":ministry\":\"環境省\",\":initial-budget\":320712419000,\":outturn-budget\":580045423670,\":spent\":601198206992,\":outturn-budget-minus-initial\":259333004670,\":spent-minus-initial\":280485787992,\":result\":\":differs\"},{\":ministry\":\"皇室費\",\":initial-budget\":10141535000,\":outturn-budget\":10395539000,\":spent\":8588386029,\":outturn-budget-minus-initial\":254004000,\":spent-minus-initial\":-1553148971,\":result\":\":differs\"},{\":ministry\":\"経済産業省\",\":initial-budget\":869511554000,\":outturn-budget\":4770079949420,\":spent\":6418920867715,\":outturn-budget-minus-initial\":3900568395420,\":spent-minus-initial\":5549409313715,\":result\":\":differs\"},{\":ministry\":\"総務省\",\":initial-budget\":18210671996000,\":outturn-budget\":21506068644989,\":spent\":22513630313232,\":outturn-budget-minus-initial\":3295396648989,\":spent-minus-initial\":4302958317232,\":result\":\":differs\"},{\":ministry\":\"裁判所\",\":initial-budget\":330979009000,\":outturn-budget\":354449378000,\":spent\":332296053276,\":outturn-budget-minus-initial\":23470369000,\":spent-minus-initial\":1317044276,\":result\":\":differs\"},{\":ministry\":\"財務省\",\":initial-budget\":30277723415000,\":outturn-budget\":29659014746760,\":spent\":27348178977969,\":outturn-budget-minus-initial\":-618708668240,\":spent-minus-initial\":-2929544437031,\":result\":\":differs\"},{\":ministry\":\"農林水産省\",\":initial-budget\":2093344256000,\":outturn-budget\":3172573384349,\":spent\":3031769764245,\":outturn-budget-minus-initial\":1079229128349,\":spent-minus-initial\":938425508245,\":result\":\":differs\"},{\":ministry\":\"防衛省\",\":initial-budget\":7917176714000,\":outturn-budget\":8775492357609,\":spent\":8566004152486,\":outturn-budget-minus-initial\":858315643609,\":spent-minus-initial\":648827438486,\":result\":\":differs\"}]",
      "onlyInInitial": "",
      "onlyInOutturn": "",
      "withoutDid": "",
      "unmapped": "",
      "unknown": ""
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[3]",
      "kind": ":ministry-coverage",
      "rowsChecked": 0,
      "result": "",
      "differing": "",
      "byMinistry": "",
      "onlyInInitial": "[]",
      "onlyInOutturn": "[]",
      "withoutDid": "[\"内閣\",\"国会\",\"皇室費\",\"裁判所\"]",
      "unmapped": "",
      "unknown": ""
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultChecksItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:checks[4]",
      "kind": ":purpose-code-coverage",
      "rowsChecked": 0,
      "result": "",
      "differing": "",
      "byMinistry": "",
      "onlyInInitial": "",
      "onlyInOutturn": "",
      "withoutDid": "",
      "unmapped": "[\"051\",\"053\",\"059\",\"074\",\"088\",\"089\",\"106\",\"107\",\"110\",\"191\",\"199\"]",
      "unknown": "[]"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[0]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[0]",
      "initialBudget": "{\":value\":496346513000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"073\"]}",
      "spent": "{\":value\":198222123698,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":8027561389,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":92816357310,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":299066042397,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:agency:digital",
      "outturnBudget": "{\":value\":196041261050,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "デジタル庁"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[1]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[1]",
      "initialBudget": "{\":value\":60525000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]}",
      "spent": "{\":value\":28700000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2890000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":31590000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:agency:digital",
      "outturnBudget": "{\":value\":31590000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "デジタル庁"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[2]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[2]",
      "initialBudget": "{\":value\":16235071000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\"]}",
      "spent": "{\":value\":16257252050,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":871239980,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":388245079,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":17516737109,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit",
      "outturnBudget": "{\":value\":16904939826,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "会計検査院"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[3]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[3]",
      "initialBudget": "{\":value\":47550000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]}",
      "spent": "{\":value\":45735000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2280000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":48015000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit",
      "outturnBudget": "{\":value\":48015000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "会計検査院"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[4]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[4]",
      "initialBudget": "{\":value\":111345988000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\"]}",
      "spent": "{\":value\":169373751365,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":5507394269,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":41735951766,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":216617097400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "",
      "outturnBudget": "{\":value\":186958861734,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[5]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[5]",
      "initialBudget": "{\":value\":113951000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]}",
      "spent": "{\":value\":102262600,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":1823400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":104086000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "",
      "outturnBudget": "{\":value\":101936000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[6]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[6]",
      "initialBudget": "{\":value\":308473623000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"015\",\"016\",\"029\",\"073\"]}",
      "spent": "{\":value\":297684210552,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":26694040430,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":74111491960,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":398489742942,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":342840948979,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[7]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[7]",
      "initialBudget": "{\":value\":231433256000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]}",
      "spent": "{\":value\":257012754944,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":8520510113,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":34041476494,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":299574741551,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":266844841000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[8]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[8]",
      "initialBudget": "{\":value\":142657950000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"062\"]}",
      "spent": "{\":value\":5376000033,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":427664561,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":663113643,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":6466778237,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":5585287000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[9]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[9]",
      "initialBudget": "{\":value\":3521096000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\",\"087\"]}",
      "spent": "{\":value\":2162817834,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":150658166,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":2313476000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":2313476000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[10]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[10]",
      "initialBudget": "{\":value\":1663768000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"08\",\":name\":\"Recreation, culture and religion\",\":basis\":\":assumed\",\":purpose-codes\":[\"072\"]}",
      "spent": "{\":value\":1610082294,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":56863706,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":1666946000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":1666946000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[11]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[11]",
      "initialBudget": "{\":value\":6141654000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"09\",\":name\":\"Education\",\":basis\":\":assumed\",\":purpose-codes\":[\"071\"]}",
      "spent": "{\":value\":2102368034,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":93085966,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":1457842000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":3653296000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":3173330000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[12]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[12]",
      "initialBudget": "{\":value\":1515862462000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\",\"083\"]}",
      "spent": "{\":value\":1121172333149,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":43706198475,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":144183939155,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":1309062470779,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":1206442421000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[13]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[13]",
      "initialBudget": "{\":value\":2857358616000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"088\",\"089\",\"191\",\"199\"]}",
      "spent": "{\":value\":3069807542104,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":39377502446,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":793152581423,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":3902337625973,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao",
      "outturnBudget": "{\":value\":3623575481000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "内閣府"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[14]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[14]",
      "initialBudget": "{\":value\":126415409000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]}",
      "spent": "{\":value\":291864202886,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":23663363408,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":117689147034,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":433216713328,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw",
      "outturnBudget": "{\":value\":286046068166,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "厚生労働省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[15]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[15]",
      "initialBudget": "{\":value\":789530270000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\",\"087\"]}",
      "spent": "{\":value\":1027548391001,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":177448618702,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":347187605354,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":1552184615057,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw",
      "outturnBudget": "{\":value\":1138845016000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "厚生労働省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[16]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[16]",
      "initialBudget": "{\":value\":32883833809000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\",\"082\",\"083\",\"085\",\"099\"]}",
      "spent": "{\":value\":30756983470491,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2395907341054,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":252166769961,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":33405057581506,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw",
      "outturnBudget": "{\":value\":33216812560000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "厚生労働省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[17]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[17]",
      "initialBudget": "{\":value\":19289440000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"088\",\"089\",\"199\"]}",
      "spent": "{\":value\":23165247514,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":8436180661,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":9444565000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":41045993175,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw",
      "outturnBudget": "{\":value\":29217920000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "厚生労働省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[18]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[18]",
      "initialBudget": "{\":value\":129806693000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"012\",\"029\"]}",
      "spent": "{\":value\":132410410372,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":3231680170,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":5185111137,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":140827201679,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "",
      "outturnBudget": "{\":value\":134604143000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国会"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[19]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[19]",
      "initialBudget": "{\":value\":170733000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]}",
      "spent": "{\":value\":165106900,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":8661100,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":173768000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "",
      "outturnBudget": "{\":value\":173768000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国会"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[20]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[20]",
      "initialBudget": "{\":value\":225730546000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]}",
      "spent": "{\":value\":331740430763,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":10675189437,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":100901339613,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":443316959813,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":346410008861,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[21]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[21]",
      "initialBudget": "{\":value\":259174729000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]}",
      "spent": "{\":value\":346237209061,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2937863931,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":33793368073,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":382968441065,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":353140919000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[22]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[22]",
      "initialBudget": "{\":value\":4296257355000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"062\",\"063\"]}",
      "spent": "{\":value\":5333585938555,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":46987794850,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":2333271799966,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":7713845533371,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":5351396488000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[23]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[23]",
      "initialBudget": "{\":value\":156106000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"06\",\":name\":\"Housing and community amenities\",\":basis\":\":assumed\",\":purpose-codes\":[\"084\"]}",
      "spent": "{\":value\":312981739612,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":33127189284,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":188890883007,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":534999811903,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":315278125000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[24]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[24]",
      "initialBudget": "{\":value\":2912000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\"]}",
      "spent": "{\":value\":42833738724,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":1016518636,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":1408535000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":45258792360,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[25]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[25]",
      "initialBudget": "{\":value\":75322000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"085\",\"099\"]}",
      "spent": "{\":value\":51060205,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":24261795,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":75322000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":75322000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[26]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[26]",
      "initialBudget": "{\":value\":1156228163000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"088\",\"089\",\"191\",\"199\"]}",
      "spent": "{\":value\":1982446923742,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":52405626329,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":1187130502243,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":3221983052314,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit",
      "outturnBudget": "{\":value\":1943538783000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "国土交通省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[27]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[27]",
      "initialBudget": "{\":value\":725588907000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"015\",\"029\"]}",
      "spent": "{\":value\":951181144275,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":18396116818,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":125301505633,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":1094878766726,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mofa",
      "outturnBudget": "{\":value\":954714497325,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "外務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[28]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[28]",
      "initialBudget": "{\":value\":126686000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]}",
      "spent": "{\":value\":110116400,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":9845600,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":119962000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mofa",
      "outturnBudget": "{\":value\":119961000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "外務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[29]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[29]",
      "initialBudget": "{\":value\":1156905769000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]}",
      "spent": "{\":value\":1804066948775,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":18621911084,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":220978338578,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":2043667198437,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mext",
      "outturnBudget": "{\":value\":1638564610770,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "文部科学省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[30]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[30]",
      "initialBudget": "{\":basis\":\":unknown\"}",
      "cofog": "{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"054\",\"063\"]}",
      "spent": "{\":value\":3134463704,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":710543591,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":762485705,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":4607493000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mext",
      "outturnBudget": "{\":value\":4470168000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "文部科学省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[31]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[31]",
      "initialBudget": "{\":value\":149875373000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"08\",\":name\":\"Recreation, culture and religion\",\":basis\":\":assumed\",\":purpose-codes\":[\"072\"]}",
      "spent": "{\":value\":197464130752,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":5750189679,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":40852341604,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":244066662035,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mext",
      "outturnBudget": "{\":value\":213167247000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "文部科学省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[32]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[32]",
      "initialBudget": "{\":value\":3885511518000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"09\",\":name\":\"Education\",\":basis\":\":assumed\",\":purpose-codes\":[\"071\"]}",
      "spent": "{\":value\":4178325900625,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":60856705072,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":369336741302,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":4608519346999,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mext",
      "outturnBudget": "{\":value\":4284143933000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "文部科学省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[33]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[33]",
      "initialBudget": "{\":value\":145594240000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"10\",\":name\":\"Social protection\",\":basis\":\":assumed\",\":purpose-codes\":[\"081\",\"083\"]}",
      "spent": "{\":value\":451194610718,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":237904341282,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":689098952000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mext",
      "outturnBudget": "{\":value\":689098952000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "文部科学省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[34]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[34]",
      "initialBudget": "{\":value\":553312000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"059\",\"074\",\"089\",\"199\"]}",
      "spent": "{\":value\":10105614200,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2168905800,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":23053874000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":35328394000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:mext",
      "outturnBudget": "{\":value\":27990877000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "文部科学省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[35]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[35]",
      "initialBudget": "{\":value\":260234000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\"]}",
      "spent": "{\":value\":96072585703,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":1204909485,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":24963557986,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":122241053174,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:moj",
      "outturnBudget": "{\":value\":99143765492,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "法務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[36]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[36]",
      "initialBudget": "{\":value\":734790724000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]}",
      "spent": "{\":value\":778237106343,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":12268736264,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":48896827438,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":839402670045,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:moj",
      "outturnBudget": "{\":value\":801774766000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "法務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[37]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[37]",
      "initialBudget": "{\":value\":5428269000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"191\",\"199\"]}",
      "spent": "{\":value\":10547482658,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":387047342,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":10934530000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:moj",
      "outturnBudget": "{\":value\":5597069000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "法務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[38]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[38]",
      "initialBudget": "{\":value\":114840355000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]}",
      "spent": "{\":value\":140150296541,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":9563214417,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":24113453959,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":173826964917,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:env",
      "outturnBudget": "{\":value\":146899496670,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "環境省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[39]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[39]",
      "initialBudget": "{\":value\":36533464000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"063\"]}",
      "spent": "{\":value\":43172020337,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2088375792,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":9175570162,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":54435966291,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:env",
      "outturnBudget": "{\":value\":45276123000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "環境省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[40]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[40]",
      "initialBudget": "{\":value\":38806922000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"07\",\":name\":\"Health\",\":basis\":\":assumed\",\":purpose-codes\":[\"086\",\"087\"]}",
      "spent": "{\":value\":128020945015,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":3103733886,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":110579943000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":241704621901,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:env",
      "outturnBudget": "{\":value\":145553736000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "環境省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[41]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[41]",
      "initialBudget": "{\":value\":130531678000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"051\",\"053\",\"059\",\"088\",\"089\",\"191\",\"199\"]}",
      "spent": "{\":value\":289854945099,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":2911776650,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":64419608928,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":357186330677,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:env",
      "outturnBudget": "{\":value\":242316068000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "環境省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[42]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[42]",
      "initialBudget": "{\":value\":10139863000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"011\"]}",
      "spent": "{\":value\":8587006329,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":474351059,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":2058539612,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":11119897000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "",
      "outturnBudget": "{\":value\":10393867000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "皇室費"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[43]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[43]",
      "initialBudget": "{\":value\":1672000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"199\"]}",
      "spent": "{\":value\":1379700,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":292300,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":1672000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "",
      "outturnBudget": "{\":value\":1672000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "皇室費"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[44]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[44]",
      "initialBudget": "{\":value\":52193792000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"016\",\"029\",\"073\"]}",
      "spent": "{\":value\":79979452574,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":6160783653,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":3884853136,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":90025089363,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:meti",
      "outturnBudget": "{\":value\":82976659420,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "経済産業省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[45]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[45]",
      "initialBudget": "{\":value\":817057369000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"04\",\":name\":\"Economic affairs\",\":basis\":\":assumed\",\":purpose-codes\":[\"052\",\"054\",\"062\"]}",
      "spent": "{\":value\":6338669117341,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":129147537553,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":497842342614,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":6965658997508,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:meti",
      "outturnBudget": "{\":value\":4686804242000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "経済産業省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[46]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[46]",
      "initialBudget": "{\":value\":260393000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":null,\":basis\":\":unmapped\",\":purpose-codes\":[\"089\",\"199\"]}",
      "spent": "{\":value\":272297800,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":26750200,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":299048000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:meti",
      "outturnBudget": "{\":value\":299048000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "経済産業省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[47]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[47]",
      "initialBudget": "{\":value\":17919175265000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"01\",\":name\":\"General public services\",\":basis\":\":assumed\",\":purpose-codes\":[\"013\",\"016\",\"021\",\"029\",\"073\"]}",
      "spent": "{\":value\":19943034717786,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":29320475501,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":205032611437,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":20177387804724,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu",
      "outturnBudget": "{\":value\":19946094834989,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "総務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[48]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[48]",
      "initialBudget": "{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"02\",\":name\":\"Defence\",\":basis\":\":assumed\",\":purpose-codes\":[\"030\"]}",
      "spent": "{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":0,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu",
      "outturnBudget": "{\":value\":37540000000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "総務省"
    }
  },
  {
    "objectApiName": "ExpectedJpFy2024GeneralResultRowsItem",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[49]",
      "artifactId": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn",
      "title": "cloud-itonami/itonami-agent::itonami/profiles/awai-public-funds/fixtures/expected/jp-fy2024-general.result.edn#:rows[49]",
      "initialBudget": "{\":value\":11550477000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 目 rows of the initial budget x 1000\"}",
      "cofog": "{\":division\":\"03\",\":name\":\"Public order and safety\",\":basis\":\":assumed\",\":purpose-codes\":[\"014\"]}",
      "spent": "{\":value\":19627988613,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 支出済歳出額\"}",
      "unused": "{\":value\":998482033,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 不用額\"}",
      "carriedOut": "{\":value\":13862890354,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 翌年度繰越額\"}",
      "currentBudget": "{\":value\":34489361000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算現額\"}",
      "did": "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu",
      "outturnBudget": "{\":value\":20936621000,\":unit\":\"JPY\",\":basis\":\":derived\",\":method\":\"sum of 歳出予算額\"}",
      "ministry": "総務省"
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
            "The COFOG division of each purpose code is this profile's assumption (data/cofog-map.edn); :low confidence codes are partly in other divisions.",
            "Unmapped codes (reserves, disaster spending, unspecified items) are reported separately, not spread over divisions.",
            "Initial budget and outturn differ by supplementary budgets, reserve use, transfers and carry-overs; the difference is shown without a cause.",
            "国債費 includes principal repayment, which is financing rather than expense in GFS/COFOG.",
            "The outturn CSV does not state its fiscal year; it is taken from the request and its source title.",
            "Only the general account of the central government; special accounts and local government are out of scope (ADR 0046 D1, O3)."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "request",
          "name": "id"
        },
        "jp-fy2024-general"
      ],
      [
        {
          "$edn": "kw",
          "name": "unit"
        },
        "JPY"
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
                    "name": "role"
                  },
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "publisher"
                  },
                  "財務省 予算書・決算書データベース"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "verified-sha256"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "file"
                  },
                  "sources/DL202411001b.csv"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "令和6年度 一般会計 歳入予算明細書及び歳出予定経費要求書(科目別内訳)【CSV版】 (歳出, member DL202411001b.csv)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "archive-sha256"
                  },
                  "234bd440ac8647a07e458e3609457d00a133ffbbef2fc766b1421e1c5510e06f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://www.bb.mof.go.jp/server/2024/csv/DL202411001.zip"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "abc3426580f2e8c5b93e15ed9b7a26698671d5bbc37040b889b98d484774e931"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "fetched-at"
                  },
                  "2026-11-18T00:08:18Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  {
                    "$edn": "kw",
                    "name": "outturn"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "publisher"
                  },
                  "財務省 予算書・決算書データベース"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "公共データ利用規約（第1.0版） PDL1.0 (https://www.bb.mof.go.jp/terms/)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "verified-sha256"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "file"
                  },
                  "sources/DL202477001b.csv"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "令和6年度 一般会計 歳入決算明細書及び歳出決算報告書(科目別内訳)【CSV版】 (歳出, member DL202477001b.csv)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "archive-sha256"
                  },
                  "5536fd4f9477cf4ce312d74f9000c8822d979fc1098adefa645d49a6d1e187e4"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://www.bb.mof.go.jp/server/2024/csv/DL202477001.zip"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3e1932534a94be40cf4af47d6cd8c6312497f1d552d210ec42e6e3a8a444e959"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "fetched-at"
                  },
                  "2026-11-18T00:08:19Z"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source-rows"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "initial-budget"
              },
              6718
            ],
            [
              {
                "$edn": "kw",
                "name": "outturn"
              },
              6962
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cofog-map"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "ref"
              },
              "data/cofog-map.edn"
            ],
            [
              {
                "$edn": "kw",
                "name": "version"
              },
              "2026-11-18"
            ],
            [
              {
                "$edn": "kw",
                "name": "basis"
              },
              {
                "$edn": "kw",
                "name": "assumed"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "checks"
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
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "outturn-current-budget-identity"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rows-checked"
                  },
                  6962
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "match"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "differing"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "count"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "first"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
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
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "outturn-disposition-identity"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "rows-checked"
                  },
                  6962
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "match"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "differing"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "count"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "first"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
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
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "initial-vs-outturn-budget-by-ministry"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "by-ministry"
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
                              "name": "ministry"
                            },
                            "デジタル庁"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            496407038000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            196072851050
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            198250823698
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            -300334186950
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            -298156214302
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "会計検査院"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            16282621000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            16952954826
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            16302987050
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            670333826
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            20366050
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "内閣"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            111459939000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            187060797734
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            169476013965
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            75600858734
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            58016074965
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "内閣府"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            5067112425000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            5452442730979
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            4756928108944
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            385330305979
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            -310184316056
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "厚生労働省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            33819068928000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            34670921564166
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            32099561311892
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            851852636166
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            -1719507616108
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "国会"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            129977426000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            134777911000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            132575517272
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            4800485000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            2598091272
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "国土交通省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            6096484115000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            8309839645861
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            8349877040662
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            2213355530861
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            2253392925662
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "外務省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            725715593000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            954834458325
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            951291260675
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            229118865325
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            225575667675
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "文部科学省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            5338440212000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            6857435787770
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            6644291668774
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            1518995575770
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            1305851456774
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "法務省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            740479227000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            906515600492
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            884857174704
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            166036373492
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            144377947704
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "環境省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            320712419000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            580045423670
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            601198206992
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            259333004670
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            280485787992
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "皇室費"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            10141535000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            10395539000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            8588386029
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            254004000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            -1553148971
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "経済産業省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            869511554000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            4770079949420
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            6418920867715
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            3900568395420
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            5549409313715
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "総務省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            18210671996000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            21506068644989
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            22513630313232
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            3295396648989
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            4302958317232
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "裁判所"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            330979009000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            354449378000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            332296053276
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            23470369000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            1317044276
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "財務省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            30277723415000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            29659014746760
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            27348178977969
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            -618708668240
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            -2929544437031
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "農林水産省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            2093344256000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            3172573384349
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            3031769764245
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            1079229128349
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            938425508245
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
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
                              "name": "ministry"
                            },
                            "防衛省"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "initial-budget"
                            },
                            7917176714000
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget"
                            },
                            8775492357609
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent"
                            },
                            8566004152486
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "outturn-budget-minus-initial"
                            },
                            858315643609
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "spent-minus-initial"
                            },
                            648827438486
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "result"
                            },
                            {
                              "$edn": "kw",
                              "name": "differs"
                            }
                          ]
                        ]
                      }
                    ]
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
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "ministry-coverage"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "only-in-initial"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "only-in-outturn"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "without-did"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "内閣",
                      "国会",
                      "皇室費",
                      "裁判所"
                    ]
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
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "purpose-code-coverage"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unmapped"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "051",
                      "053",
                      "059",
                      "074",
                      "088",
                      "089",
                      "106",
                      "107",
                      "110",
                      "191",
                      "199"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknown"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
          "name": "scope"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "JP"
            ],
            [
              {
                "$edn": "kw",
                "name": "level"
              },
              {
                "$edn": "kw",
                "name": "central"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "account"
              },
              {
                "$edn": "kw",
                "name": "general"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "fiscal-year"
              },
              "2024"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "totals"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "initial-budget"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    112571688422000
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of all 目 rows x 1000"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "outturn-budget"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    126514973726000
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of all 歳出予算額"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "current-budget"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    137578249935601
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of all 歳出予算現額"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "spent"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    123023998629580
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of all 支出済歳出額"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "carried-out"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    10243266020197
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of all 翌年度繰越額"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "unused"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    4310985285824
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of all 不用額"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "unmapped-spent"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    7997262328178
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "unit"
                    },
                    "JPY"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "derived"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "method"
                    },
                    "sum of 支出済歳出額 with an unmapped or unknown purpose code"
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
          "name": "rows"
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
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        496346513000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        198222123698
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8027561389
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        92816357310
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        299066042397
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:agency:digital"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        196041261050
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "デジタル庁"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        60525000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        28700000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2890000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        31590000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:agency:digital"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        31590000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "デジタル庁"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        16235071000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        16257252050
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        871239980
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        388245079
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        17516737109
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        16904939826
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "会計検査院"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        47550000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        45735000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2280000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        48015000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:independent:jbaudit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        48015000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "会計検査院"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        111345988000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        169373751365
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5507394269
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        41735951766
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        216617097400
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        186958861734
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        113951000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        102262600
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1823400
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        104086000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        101936000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        308473623000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "015",
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        297684210552
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        26694040430
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        74111491960
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        398489742942
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        342840948979
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        231433256000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "03"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Public order and safety"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "014"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        257012754944
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8520510113
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        34041476494
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        299574741551
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        266844841000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        142657950000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "052",
                            "062"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5376000033
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        427664561
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        663113643
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6466778237
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5585287000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3521096000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "07"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Health"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "086",
                            "087"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2162817834
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        150658166
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2313476000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2313476000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1663768000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "08"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Recreation, culture and religion"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "072"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1610082294
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        56863706
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1666946000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1666946000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6141654000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "09"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Education"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "071"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2102368034
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        93085966
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1457842000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3653296000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3173330000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1515862462000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "10"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Social protection"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "081",
                            "083"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1121172333149
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        43706198475
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        144183939155
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1309062470779
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1206442421000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2857358616000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "051",
                            "053",
                            "059",
                            "088",
                            "089",
                            "191",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3069807542104
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        39377502446
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        793152581423
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3902337625973
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:cabinet:cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3623575481000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "内閣府"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        126415409000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        291864202886
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        23663363408
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        117689147034
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        433216713328
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        286046068166
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "厚生労働省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        789530270000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "07"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Health"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "086",
                            "087"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1027548391001
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        177448618702
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        347187605354
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1552184615057
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1138845016000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "厚生労働省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        32883833809000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "10"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Social protection"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "081",
                            "082",
                            "083",
                            "085",
                            "099"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        30756983470491
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2395907341054
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        252166769961
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        33405057581506
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        33216812560000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "厚生労働省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        19289440000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "088",
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        23165247514
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8436180661
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        9444565000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        41045993175
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mhlw"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        29217920000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "厚生労働省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        129806693000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "012",
                            "029"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        132410410372
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3231680170
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5185111137
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        140827201679
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        134604143000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国会"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        170733000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        165106900
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8661100
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173768000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173768000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国会"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        225730546000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        331740430763
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        10675189437
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        100901339613
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        443316959813
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        346410008861
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        259174729000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "03"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Public order and safety"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "014"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        346237209061
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2937863931
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        33793368073
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        382968441065
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        353140919000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4296257355000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "052",
                            "054",
                            "062",
                            "063"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5333585938555
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        46987794850
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2333271799966
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        7713845533371
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5351396488000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        156106000000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "06"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Housing and community amenities"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "084"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        312981739612
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        33127189284
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        188890883007
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        534999811903
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        315278125000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2912000000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "07"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Health"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "086"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        42833738724
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1016518636
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1408535000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        45258792360
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        75322000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "10"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Social protection"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "085",
                            "099"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        51060205
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        24261795
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        75322000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        75322000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1156228163000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "051",
                            "053",
                            "059",
                            "088",
                            "089",
                            "191",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1982446923742
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        52405626329
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1187130502243
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3221983052314
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1943538783000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "国土交通省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        725588907000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "015",
                            "029"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        951181144275
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        18396116818
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        125301505633
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1094878766726
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mofa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        954714497325
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "外務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        126686000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        110116400
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        9845600
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        119962000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mofa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        119961000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "外務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1156905769000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1804066948775
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        18621911084
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        220978338578
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2043667198437
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1638564610770
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "文部科学省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unknown"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "054",
                            "063"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3134463704
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        710543591
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        762485705
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4607493000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4470168000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "文部科学省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        149875373000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "08"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Recreation, culture and religion"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "072"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        197464130752
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5750189679
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        40852341604
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        244066662035
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        213167247000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "文部科学省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3885511518000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "09"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Education"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "071"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4178325900625
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        60856705072
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        369336741302
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4608519346999
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4284143933000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "文部科学省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        145594240000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "10"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Social protection"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "081",
                            "083"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        451194610718
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        237904341282
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        689098952000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        689098952000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "文部科学省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        553312000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "059",
                            "074",
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        10105614200
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2168905800
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        23053874000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        35328394000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        27990877000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "文部科学省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        260234000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        96072585703
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1204909485
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        24963557986
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        122241053174
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:moj"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        99143765492
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "法務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        734790724000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "03"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Public order and safety"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "014"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        778237106343
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        12268736264
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        48896827438
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        839402670045
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:moj"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        801774766000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "法務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5428269000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "191",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        10547482658
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        387047342
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        10934530000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:moj"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5597069000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "法務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        114840355000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        140150296541
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        9563214417
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        24113453959
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173826964917
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:env"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        146899496670
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "環境省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        36533464000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "052",
                            "054",
                            "063"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        43172020337
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2088375792
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        9175570162
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        54435966291
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:env"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        45276123000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "環境省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        38806922000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "07"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Health"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "086",
                            "087"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        128020945015
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3103733886
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        110579943000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        241704621901
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:env"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        145553736000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "環境省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        130531678000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "051",
                            "053",
                            "059",
                            "088",
                            "089",
                            "191",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        289854945099
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2911776650
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        64419608928
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        357186330677
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:env"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        242316068000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "環境省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        10139863000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "011"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8587006329
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        474351059
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2058539612
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        11119897000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        10393867000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "皇室費"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1672000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1379700
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        292300
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1672000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1672000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "皇室費"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        52193792000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        79979452574
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6160783653
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3884853136
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        90025089363
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:meti"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        82976659420
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "経済産業省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        817057369000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "052",
                            "054",
                            "062"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6338669117341
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        129147537553
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        497842342614
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6965658997508
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:meti"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4686804242000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "経済産業省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        260393000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        272297800
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        26750200
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        299048000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:meti"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        299048000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "経済産業省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        17919175265000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "013",
                            "016",
                            "021",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        19943034717786
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        29320475501
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        205032611437
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        20177387804724
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        19946094834989
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "総務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        37540000000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "02"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Defence"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "030"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        37540000000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        37540000000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        37540000000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "総務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        11550477000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "03"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Public order and safety"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "014"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        19627988613
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        998482033
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        13862890354
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        34489361000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        20936621000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "総務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        131430876000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "063"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        254522542592
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        21464570257
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        46724205497
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        322711318346
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        277524014000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "総務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        70544081000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "10"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Social protection"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "091",
                            "092",
                            "099"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        64416405624
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6047135376
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        70463541000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        70463541000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "総務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        40431297000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "059",
                            "089",
                            "191",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2194488658617
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        29549631762
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        607962510380
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2832000800759
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:soumu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1153509634000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "総務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173462000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "029"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173409400
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        52600
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173462000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        173462000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "裁判所"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        329805474000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "03"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Public order and safety"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "014"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        331159300776
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        9435069912
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        25894428345
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        366488799033
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        353249923000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "裁判所"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1000073000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        963343100
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        62649900
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1025993000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1025993000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "裁判所"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        28073536221000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "015",
                            "016",
                            "017",
                            "018",
                            "029",
                            "100"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        26952858926976
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        243038284482
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        74472440565
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        27270369652023
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mof"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        27222571533760
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "財務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        109789524000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "062"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        139479498997
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3341981003
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        133397000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        142954877000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mof"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        142824877000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "財務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        84599850000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "10"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Social protection"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "081"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        72534124000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        12030945000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        84565069000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mof"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        84565069000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "財務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2009797820000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "106",
                            "107",
                            "110",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        183306427996
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        340779252004
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        37500
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        524085717500
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mof"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2209053267000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "財務省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        92450468000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        115560208436
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4480019576
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6800743854
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        126840971866
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:maff"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        118088893349
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "農林水産省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1908417379000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "04"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Economic affairs"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "052",
                            "054",
                            "061",
                            "065"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2706477685461
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        85916797446
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        792880925964
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        3585275408871
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:maff"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        2838809853000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "農林水産省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        92476409000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "051",
                            "053",
                            "059",
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        209731870348
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        6233958549
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        174705538135
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        390671367032
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:maff"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        215674638000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "農林水産省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        1010656000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "01"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "General public services"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "016",
                            "029",
                            "073"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        36760483061
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        812170448
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        270238100
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        37842891609
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mod"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        36088737609
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "防衛省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        7893070102000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        "02"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Defence"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "assumed"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "030"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8507124995025
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        116222693590
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        968685444191
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        9592033132806
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mod"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        8716329735000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "防衛省"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "initial-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        23095956000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 目 rows of the initial budget x 1000"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cofog"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "division"
                        },
                        null
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "unmapped"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "purpose-codes"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "089",
                            "199"
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "spent"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        22118674400
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 支出済歳出額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unused"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        185046600
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 不用額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "carried-out"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 翌年度繰越額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "current-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        22303721000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算現額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "did"
                  },
                  "did:web:open-jpn-gov.etzhayyim.com:ministry:mod"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "outturn-budget"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        23073885000
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "unit"
                        },
                        "JPY"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "derived"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "method"
                        },
                        "sum of 歳出予算額"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "ministry"
                  },
                  "防衛省"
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
        "awai.public-funds/1"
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
              "awai-public-funds"
            ]
          ]
        }
      ]
    ]
  }
] as const;
