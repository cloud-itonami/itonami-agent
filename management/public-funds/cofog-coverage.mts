#!/usr/bin/env node
// How much of COFOG the purpose codes of Japan's general account reach (AWAI-3887).
//   node management/public-funds/cofog-coverage.mts --check | --write
// The map says only which division a code belongs to. Its notes name groups, and this
// script reads them; it adds no judgement of its own. Everything taken from the map is
// :assumed there, so every assignment here is assumed too. The counts are measured.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Codes only, no United Nations text. Names: https://unstats.un.org/unsd/classifications/Econ
const CLASSIFICATION = {
  name: "COFOG 1999", divisions: 10, groups: 69, classes: 109,
  url: "https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/COFOG_english_structure.txt",
  sha256: "65209c27cc4149fa4a9cd14b304e6c2bf6cbcd965507bd194233b2d3a67db957",
  codesFrom: "cloud-itonami/app-itonami-org-un-cofog@20e38796df903518cba7bcf3ab332e4cb69d648e data/classes/",
};
const CLASSES = "0111 0112 0113 0121 0122 0131 0132 0133 0140 0150 0160 0170 0180 0210 0220 0230 0240 0250 0310 0320 0330 0340 0350 0360 0411 0412 0421 0422 0423 0431 0432 0433 0434 0435 0436 0441 0442 0443 0451 0452 0453 0454 0455 0460 0471 0472 0473 0474 0481 0482 0483 0484 0485 0486 0487 0490 0510 0520 0530 0540 0550 0560 0610 0620 0630 0640 0650 0660 0711 0712 0713 0721 0722 0723 0724 0731 0732 0733 0734 0740 0750 0760 0810 0820 0830 0840 0850 0860 0911 0912 0921 0922 0930 0941 0942 0950 0960 0970 0980 1011 1012 1020 1030 1040 1050 1060 1070 1080 1090".split(" ");

const ROOT = join(import.meta.dirname, "../..");
const PROFILE = "itonami/profiles/awai-public-funds";
const MAP = `${PROFILE}/data/cofog-map.edn`;
const OUTTURN = `${PROFILE}/fixtures/sources/DL202477001b.csv`;
const OUT = "docs/evidence/awai-public-funds-cofog-coverage.json";
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");
const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");
const groupOf = (cls: string) => `${cls.slice(0, 2)}.${cls[2]}`;

export interface Code { code: string; name: string; division: string | null; confidence: string | null; note: string }
export const parseMap = (edn: string): Code[] => [...edn.matchAll(/"(\d{3})" \{:name "([^"]*)" :division (nil|"(\d\d)")(?: :confidence :(\w+))? :note "([^"]*)"\}/g)]
  .map((m) => ({ code: m[1]!, name: m[2]!, division: m[4] ?? null, confidence: m[5] ?? null, note: m[6]! }));

/** The groups a note names as the place of the code. What follows "would be" or "would sit" is another place for a part of it. */
export function groupsOf({ division, note }: Code): string[] {
  if (!division) return [];
  const main = note.split(/;(?=[^;]*\bwould\b)/)[0]!;
  const out = new Set<string>();
  for (const m of main.matchAll(/(\d\d)\.(\d)(?:-(?:\d\d\.)?(\d))?/g))
    for (let g = Number(m[2]); g <= Number(m[3] ?? m[2]); g++) if (m[1] === division) out.add(`${m[1]}.${g}`);
  return [...out];
}

/** Why a code has no division: COFOG has no such purpose, or the budget does not say what the money is for. */
const whyUnmapped = (c: Code) => /Reserve|[Dd]isaster/.test(c.note) ? "classification" : "budget-documents";
const sum = (codes: readonly Code[], spent: ReadonlyMap<string, number>) => codes.reduce((n, c) => n + (spent.get(c.code) ?? 0), 0);
const share = (part: number, whole: number) => Number((100 * part / whole).toFixed(1));

export function measure(codes: readonly Code[], classes: readonly string[], spent: ReadonlyMap<string, number>) {
  const total = [...spent.values()].reduce((a, b) => a + b, 0);
  const inMap = new Set(codes.map((c) => c.code)), known = new Set(classes.map(groupOf));
  const named = new Map<string, string[]>();
  for (const c of codes) for (const g of groupsOf(c)) {
    if (!known.has(g)) throw new Error(`${c.code}: ${g} is not a COFOG group`);
    named.set(g, [...(named.get(g) ?? []), c.code]);
  }
  const divisions = new Set(codes.flatMap((c) => c.division ?? []));
  const rows = classes.map((cls) => {
    const group = groupOf(cls), from = named.get(group), only = classes.filter((x) => groupOf(x) === group).length === 1;
    const state = from ? (only ? "class" : "group-only") : divisions.has(cls.slice(0, 2)) ? "division-only" : "none";
    return { class: cls, state, ...(from ? { purposeCodes: from, basis: "assumed" } : {}), ...(state === "class" ? {} : { missingIn: "budget-documents" }) };
  });
  const count = (state: string) => rows.filter((r) => r.state === state).length;
  const mapped = codes.filter((c) => c.division), without = codes.filter((c) => !c.division);
  return {
    coverage: {
      basis: "measured counts over assumed assignments",
      divisions: { reached: divisions.size, of: CLASSIFICATION.divisions, missing: [...new Set(classes.map((c) => c.slice(0, 2)))].filter((d) => !divisions.has(d)) },
      groups: { reached: named.size, of: known.size, percent: share(named.size, known.size) },
      classes: { reached: count("class"), of: classes.length, percent: share(count("class"), classes.length), groupOnly: count("group-only"), divisionOnly: count("division-only"), none: count("none") },
      spent: {
        unit: "JPY", year: "FY2024 outturn, general account", total, withDivision: sum(mapped, spent), percent: share(sum(mapped, spent), total),
        highConfidence: sum(mapped.filter((c) => c.confidence === "high"), spent), highConfidencePercent: share(sum(mapped.filter((c) => c.confidence === "high"), spent), total),
        codesNotInMap: [...spent.keys()].filter((c) => !inMap.has(c)).sort(),
      },
    },
    codesWithoutDivision: without.map((c) => ({ code: c.code, name: c.name, missingIn: whyUnmapped(c), note: c.note, spent: spent.get(c.code) ?? 0 })),
    classes: rows,
  };
}

export function spentByCode(csv: string): Map<string, number> {
  const [head, ...rows] = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/).map((line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1]!.replace(/^"|"$/g, "")));
  const code = head!.indexOf("目的別分類コード"), amount = head!.indexOf("支出済歳出額(円)"), out = new Map<string, number>();
  if (code < 0 || amount < 0) throw new Error("the outturn file has other columns");
  for (const r of rows) {
    const n = Number(r[amount]);
    if (!/^\d{3}$/.test(r[code] ?? "") || !Number.isSafeInteger(n)) throw new Error(`row without a purpose code or amount: ${r.slice(0, 5).join(",")}`);
    out.set(r[code]!, (out.get(r[code]!) ?? 0) + n);
  }
  return out;
}

export function report() {
  const map = read(MAP), csv = read(OUTTURN);
  return {
    schema: "awai.public-funds.cofog-coverage/1", issue: "https://linear.app/kotobalabs/issue/AWAI-3887", classification: CLASSIFICATION,
    inputs: { map: { path: MAP, sha256: sha256(map) }, outturn: { path: OUTTURN, sha256: sha256(csv) } },
    states: {
      class: "a code names the group, and the group is one class", "group-only": "a code names the group; the budget does not say which class",
      "division-only": "codes reach the division, none names this group", none: "no code belongs to the division",
    },
    ...measure(parseMap(map), CLASSES, spentByCode(csv)),
  };
}
export const print = (value: ReturnType<typeof report>) => JSON.stringify(value, null, 1).replace(/\{\n\s+"(class|code)": [^{}]*\}/g, (row) => row.replace(/\n\s+/g, " ")) + "\n";
export const committed = () => read(OUT);

if (process.argv[1] === import.meta.filename) {
  const text = print(report());
  if (process.argv[2] === "--write") writeFileSync(join(ROOT, OUT), text);
  else if (process.argv[2] !== "--check") { console.error("usage: cofog-coverage.mts --check | --write"); process.exit(2); }
  else if (committed() !== text) { console.error(`${OUT} is not what the map and the outturn give; run --write`); process.exit(1); }
  console.log(JSON.stringify(report().coverage, null, 1));
}
