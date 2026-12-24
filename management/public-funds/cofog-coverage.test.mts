import assert from "node:assert/strict";
import { test } from "node:test";
import { committed, groupsOf, measure, parseMap, print, report, spentByCode, type Code } from "./cofog-coverage.mts";

const code = (over: Partial<Code>): Code => ({ code: "001", name: "x", division: "04", confidence: "high", note: "", ...over });

test("the committed result is what the pinned map and outturn give", () => {
  const r = report();
  assert.equal(committed(), print(r));
  assert.equal(r.classes.length, r.classification.classes);
  assert.equal(r.coverage.groups.of, r.classification.groups);
  // The same totals as fixtures/expected/jp-fy2024-general.result.edn.
  assert.equal(r.coverage.spent.total, 123023998629580);
  assert.equal(r.coverage.spent.total - r.coverage.spent.withDivision, 7997262328178);
  assert.ok(r.classes.every((c) => (c.purposeCodes ? c.basis === "assumed" : c.missingIn)));
});
test("only the groups named as the place of the code count", () => {
  assert.deepEqual(groupsOf(code({ note: "Transport (04.5, 04.6)" })), ["04.5", "04.6"]);
  assert.deepEqual(groupsOf(code({ division: "09", note: "Education (09.1-09.4)" })), ["09.1", "09.2", "09.3", "09.4"]);
  assert.deepEqual(groupsOf(code({ note: "Mostly transport (04.5); housing would be 06.1" })), ["04.5"]);
  assert.deepEqual(groupsOf(code({ note: "Unclear" })), []);
  assert.deepEqual(groupsOf(code({ division: null, note: "Flood control (05.4)" })), []);
});
test("a class is reached only when its group is one class", () => {
  const m = measure([code({ note: "(04.2)" }), code({ code: "002", division: null, note: "Reserve" })], ["0421", "0422", "0460", "0510"], new Map([["001", 3], ["002", 1], ["003", 1]]));
  assert.deepEqual(m.classes.map((c) => c.state), ["group-only", "group-only", "division-only", "none"]);
  assert.equal(m.coverage.spent.percent, 60);
  assert.deepEqual(m.coverage.spent.codesNotInMap, ["003"]);
  assert.equal(m.codesWithoutDivision[0]!.missingIn, "classification");
  assert.throws(() => measure([code({ note: "(04.9)" })], ["0421"], new Map()), /not a COFOG group/);
});
test("an outturn row without a code or an amount is refused", () => {
  assert.throws(() => spentByCode("目的別分類コード,支出済歳出額(円)\n011,\n,5\n"), /without a purpose code/);
  assert.throws(() => spentByCode("a,b\n1,2\n"), /other columns/);
  assert.equal(parseMap('{"011" {:name "a" :division "01" :confidence :high :note "n"}}').length, 1);
});
