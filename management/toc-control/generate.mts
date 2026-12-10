import { execFileSync } from "node:child_process";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { generateClientSdkVersionTwoPointZero } from "@osdk/generator";
import { OntologyIrToFullMetadataConverter } from "@osdk/generator-converters.ontologyir";
import { ontologyId, ontologyRid } from "./toc-control-contract.mts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = fileURLToPath(new URL(".generated/sdk/", import.meta.url));
await mkdir(new URL(".generated/", import.meta.url), { recursive: true });
execFileSync("maker", ["-i", "ontology.mts", "-o", ".generated/ontology.json", "-s", ".generated/snapshots"], {
  cwd: root,
  stdio: "inherit",
});
const source = JSON.parse(await readFile(new URL(".generated/ontology.json", import.meta.url), "utf8"));
const metadata = OntologyIrToFullMetadataConverter.getFullMetadataFromIr(source.ontology);
metadata.ontology.rid = ontologyRid;

await rm(out, { recursive: true, force: true });
await generateClientSdkVersionTwoPointZero(
  metadata,
  `${ontologyId}/1`,
  {
    async mkdir(path, options) {
      await mkdir(path, options);
    },
    writeFile,
    readdir,
  },
  out,
  "module",
);
execFileSync(
  process.execPath,
  [
    "node_modules/typescript/bin/tsc",
    "--module",
    "NodeNext",
    "--target",
    "ES2022",
    "--strict",
    "--skipLibCheck",
    "--declaration",
    "--outDir",
    ".generated/sdk/dist",
    ".generated/sdk/index.ts",
  ],
  { cwd: root, stdio: "inherit" },
);
