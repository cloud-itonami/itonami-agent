# 公的資金：COFOG の網羅率

日本の一般会計の目的別分類（`itonami/profiles/awai-public-funds/data/cofog-map.edn`）が、国連 COFOG のどこまで届くかを数える（AWAI-3887）。

```bash
node management/public-funds/cofog-coverage.mts --check   # 結果が入力と合うか
node management/public-funds/cofog-coverage.mts --write   # 作り直す
node --test management/public-funds/cofog-coverage.test.mts
```

結果は `docs/evidence/awai-public-funds-cofog-coverage.json`。109 class のすべてに、届くか、届かない理由がどちら側にあるかが付く。

| 見方 | 届く | 全体 | 割合 |
|---|---:|---:|---:|
| division | 9 | 10 | 90% |
| group | 26 | 69 | 37.7% |
| class（1 つに決まるもの） | 16 | 109 | 14.7% |
| 令和6年度の支出済額 | 115.0 兆円 | 123.0 兆円 | 93.5% |

- 数は実測。分類の当てはめは、すべて対応表の判断で `assumed`。確信度が高い対応だけなら、支出済額の 41.6%。
- 届かない class は、予算書の目的別分類がそこまで分けていないため（`budget-documents`）。環境保護（05）は、国土保全費（051）が 04 と 05 にまたがるので 0 件。
- COFOG の側に置き場がないのは、災害対策費と予備費の 7 コード（`classification`）。
- COFOG の名称は国連の文章なので入れない。番号だけを使い、出典の URL と sha256 を結果に固定した。
