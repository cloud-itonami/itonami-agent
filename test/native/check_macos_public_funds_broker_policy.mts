#!/usr/bin/env node
// Standalone native policy checks. This never starts a broker or resolver.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_ENV: NodeJS.ProcessEnv = {
  ...process.env,
  PATH: "/usr/bin:/bin",
  LC_ALL: "C",
};

const EXPECTED_SHA256_SOURCE_DIGEST =
  "40be511b6879d1c4c6a4b443b796ec1ef5cbe561d5c69c6ae52b8e62a96393d1";
const EXPECTED_CLOSED_ENTRY_STDERR =
  "itonami-agent: route 'profile on-demand' is blocked pending Kotoba/Amu selfhost port";
const EXTRACT_OFFSET_RE = /^.*:offset ([0-9]+), :length [0-9]+, :arity 0\}$/;

interface ResidentPins {
  readonly residentAmuRevision: string;
  readonly residentAmuCliSha: string;
  readonly residentAmuCompilerSha: string;
  readonly residentAmuPackagerSha: string;
}

function fail(message: string, exitCode = 1): never {
  process.stderr.write(`check_macos_public_funds_broker_policy.mts: ${message}\n`);
  process.exit(exitCode);
}

function sha256File(filePath: string): string {
  const hash = createHash("sha256");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("hex");
}

function pathExistsNoFollow(filePath: string): boolean {
  try {
    fs.lstatSync(filePath);
    return true;
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code?: unknown }).code === "ENOENT"
    ) {
      return false;
    }
    throw err;
  }
}

function loadResidentPins(pinsPath: string): ResidentPins {
  const raw = fs.readFileSync(pinsPath, "utf8");
  const values = new Map<string, string>();
  for (const line of raw.split("\n")) {
    const match = /^([a-z_][a-z0-9_]*)=([0-9a-f]+)$/.exec(line.trim());
    if (match !== null) {
      values.set(match[1], match[2]);
    }
  }

  const requireHex = (key: string, expectedLength: number): string => {
    const value = values.get(key);
    if (value === undefined || value.length !== expectedLength) {
      fail(`missing or invalid ${key} in ${pinsPath}`);
    }
    return value;
  };

  return {
    residentAmuRevision: requireHex("resident_amu_revision", 40),
    residentAmuCliSha: requireHex("resident_amu_cli_sha", 64),
    residentAmuCompilerSha: requireHex("resident_amu_compiler_sha", 64),
    residentAmuPackagerSha: requireHex("resident_amu_packager_sha", 64),
  };
}

function runCommandBytes(
  command: string,
  args: readonly string[],
  options: { cwd?: string; env: NodeJS.ProcessEnv },
): { status: number | null; signal: NodeJS.Signals | null; stdout: Buffer; stderr: Buffer } {
  const result = spawnSync(command, args, {
    cwd: options.cwd,
    env: options.env,
    encoding: "buffer",
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error !== undefined) {
    fail(`${command} failed to spawn: ${result.error.message}`);
  }
  return {
    status: result.status,
    signal: result.signal,
    stdout: result.stdout ?? Buffer.alloc(0),
    stderr: result.stderr ?? Buffer.alloc(0),
  };
}

function verifyResidentImagePin(filePath: string, expectedSha256: string): boolean {
  let stats: fs.Stats;
  try {
    stats = fs.lstatSync(filePath);
  } catch {
    return false;
  }
  if (!stats.isFile() || stats.isSymbolicLink()) {
    return false;
  }
  try {
    fs.accessSync(filePath, fs.constants.X_OK);
  } catch {
    return false;
  }
  if (sha256File(filePath) !== expectedSha256) {
    return false;
  }
  const verify = spawnSync("/usr/bin/codesign", ["--verify", "--strict", filePath], {
    env: BASE_ENV,
    stdio: ["ignore", "inherit", "inherit"],
  });
  return verify.error === undefined && verify.signal === null && verify.status === 0;
}

function verifyToolchainPins(toolsDir: string, pins: ResidentPins): boolean {
  return (
    verifyResidentImagePin(path.join(toolsDir, "amu-cli.macho"), pins.residentAmuCliSha) &&
    verifyResidentImagePin(path.join(toolsDir, "amu-full-root.macho"), pins.residentAmuCompilerSha) &&
    verifyResidentImagePin(
      path.join(toolsDir, "kotoba-packager-root.macho"),
      pins.residentAmuPackagerSha,
    )
  );
}

function runWithDirFd3(
  command: string,
  args: readonly string[],
  outDir: string,
  stdoutLogPath: string | null,
): void {
  const dirFd = fs.openSync(outDir, fs.constants.O_RDONLY);
  let logFd: number | null = null;
  try {
    let stdoutOption: "inherit" | number = "inherit";
    if (stdoutLogPath !== null) {
      logFd = fs.openSync(stdoutLogPath, "w", 0o600);
      stdoutOption = logFd;
    }
    const result = spawnSync(command, args, {
      cwd: outDir,
      env: BASE_ENV,
      stdio: ["inherit", stdoutOption, "inherit", dirFd],
    });
    if (result.error !== undefined) {
      fail(`${command} failed to spawn: ${result.error.message}`);
    }
    if (result.signal !== null || result.status !== 0) {
      fail(
        `${command} exited with status=${String(result.status)} signal=${String(result.signal)}`,
      );
    }
  } finally {
    if (logFd !== null) {
      fs.closeSync(logFd);
    }
    fs.closeSync(dirFd);
  }
}

function runChecked(
  command: string,
  args: readonly string[],
  options: { cwd: string; env: NodeJS.ProcessEnv },
): void {
  const result = spawnSync(command, args, {
    cwd: options.cwd,
    env: options.env,
    stdio: "inherit",
  });
  if (result.error !== undefined) {
    fail(`${command} failed to spawn: ${result.error.message}`);
  }
  if (result.signal !== null || result.status !== 0) {
    fail(
      `${command} exited with status=${String(result.status)} signal=${String(result.signal)}`,
    );
  }
}

function main(): void {
  process.umask(0o077);

  const args = process.argv.slice(2);
  if (args.length !== 2) {
    process.exit(2);
  }

  const uname = runCommandBytes("/usr/bin/uname", ["-sm"], { env: BASE_ENV });
  if (uname.status !== 0 || uname.stdout.toString("utf8").trim() !== "Darwin arm64") {
    process.exit(2);
  }

  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const repo = fs.realpathSync(path.resolve(scriptDir, "..", ".."));

  const [amuArg, outArg] = args;
  let amu: string;
  try {
    if (!fs.statSync(amuArg).isDirectory()) {
      process.exit(1);
    }
    amu = fs.realpathSync(amuArg);
  } catch {
    process.exit(1);
  }

  const pins = loadResidentPins(path.join(repo, "bin", "macos-headless-resident-pins"));
  const tools = path.join(amu, "seed", "bootstrap", "aarch64-macos");

  const amuHead = runCommandBytes("/usr/bin/git", ["-C", amu, "rev-parse", "HEAD"], {
    env: BASE_ENV,
  });
  if (
    amuHead.status !== 0 ||
    amuHead.stdout.toString("utf8").trim() !== pins.residentAmuRevision ||
    !verifyToolchainPins(tools, pins)
  ) {
    process.exit(2);
  }

  if (!outArg.startsWith("/")) {
    process.exit(2);
  }

  const parentArg = path.dirname(outArg);
  let parent: string;
  try {
    if (!fs.statSync(parentArg).isDirectory()) {
      process.exit(1);
    }
    parent = fs.realpathSync(parentArg);
  } catch {
    process.exit(1);
  }

  const agentOutputRoot = path.join(repo, ".agent-output");
  if (parent !== agentOutputRoot && !parent.startsWith(`${agentOutputRoot}/`)) {
    process.exit(2);
  }

  const baseName = path.basename(outArg);
  if (baseName === "" || baseName === "." || baseName === "..") {
    process.exit(1);
  }
  const out = path.join(parent, baseName);
  fs.mkdirSync(out);
  process.chdir(out);

  const unusedStore = path.join(out, "unused-store");
  const closedEntry = runCommandBytes(
    path.join(repo, "bin", "itonami-agent"),
    ["-p", "awai-public-funds", "-z", "private-input-canary"],
    {
      cwd: out,
      env: {
        PATH: "/usr/bin:/bin",
        ITONAMI_DIR: unusedStore,
        ITONAMI_PUBLIC_FUNDS_FIXTURE: "1",
        KEXE_LOADER: path.join(out, "absent-legacy"),
      },
    },
  );
  fs.writeFileSync(path.join(out, "normal.stdout"), closedEntry.stdout);
  fs.writeFileSync(path.join(out, "normal.stderr"), closedEntry.stderr);

  if (closedEntry.signal !== null || closedEntry.status !== 78) {
    fail(`expected closed entry exit 78, got status=${String(closedEntry.status)}`);
  }
  if (closedEntry.stdout.length !== 0 || pathExistsNoFollow(unusedStore)) {
    fail("closed entry wrote stdout or created unused-store");
  }
  const closedStderr = closedEntry.stderr.toString("utf8").replace(/\n+$/, "");
  if (closedStderr !== EXPECTED_CLOSED_ENTRY_STDERR) {
    fail(`unexpected closed entry stderr: ${closedStderr}`);
  }

  const policySourcePath = path.join(repo, "kotoba", "agent_cli", "public_funds_broker_policy.kotoba");
  const policySource = fs.readFileSync(policySourcePath, "utf8");
  let exportRewritten = false;
  const rewrittenPolicy = policySource
    .split("\n")
    .map((line) => {
      if (line.includes("(:export [")) {
        exportRewritten = true;
        return line.replace("(:export [", "(:export [main ");
      }
      return line;
    })
    .join("\n");
  if (!exportRewritten) {
    fail("failed to rewrite (:export [ in public_funds_broker_policy.kotoba");
  }

  const sha256Show = runCommandBytes(
    "/usr/bin/git",
    ["-C", amu, "show", `${pins.residentAmuRevision}:seed/03-source-sha256.kotoba`],
    { cwd: out, env: BASE_ENV },
  );
  if (sha256Show.signal !== null || sha256Show.status !== 0) {
    fail("failed to extract seed/03-source-sha256.kotoba from pinned amu revision");
  }
  const sha256KotobaPath = path.join(out, "sha256.kotoba");
  fs.writeFileSync(sha256KotobaPath, sha256Show.stdout);
  if (sha256File(sha256KotobaPath) !== EXPECTED_SHA256_SOURCE_DIGEST) {
    fail("pinned seed/03-source-sha256.kotoba digest mismatch");
  }

  const casesPath = path.join(repo, "test", "native", "public_funds_broker_policy_cases.kotoba");
  const casesBytes = fs.readFileSync(casesPath);
  const policyKotobaPath = path.join(out, "policy.kotoba");
  fs.writeFileSync(
    policyKotobaPath,
    Buffer.concat([Buffer.from(rewrittenPolicy, "utf8"), sha256Show.stdout, casesBytes]),
  );

  const policyKotobaSha = sha256File(policyKotobaPath);
  const policyKslPath = path.join(out, "policy.ksl");
  fs.writeFileSync(
    policyKslPath,
    `KSL1\nentry /policy.kotoba\nfile ${policyKotobaSha} /policy.kotoba\n`,
    "utf8",
  );

  const compiler = path.join(tools, "amu-full-root.macho");
  const packager = path.join(tools, "kotoba-packager-root.macho");
  const policyKslSha = sha256File(policyKslPath);

  runWithDirFd3(
    compiler,
    [
      "compile",
      "/policy.kotoba",
      "--target",
      "aarch64-macos",
      "--output",
      "policy.kseed",
      "--source-lock",
      "policy.ksl",
      "--source-lock-sha256",
      policyKslSha,
    ],
    out,
    path.join(out, "compile.log"),
  );

  const extractLogPath = path.join(out, "extract.log");
  runWithDirFd3(
    compiler,
    ["extract-native", "policy.kseed", "--symbol", "main", "--output", "policy.raw"],
    out,
    extractLogPath,
  );

  const extractLog = fs.readFileSync(extractLogPath, "utf8");
  const offsets: string[] = [];
  for (const line of extractLog.split("\n")) {
    const match = EXTRACT_OFFSET_RE.exec(line);
    if (match !== null) {
      offsets.push(match[1]);
    }
  }
  const offset = offsets.join("\n");
  if (offset.length === 0 || !/^[0-9]+$/.test(offset)) {
    fail(`failed to extract valid main symbol offset from extract.log: ${JSON.stringify(offset)}`);
  }

  runWithDirFd3(
    packager,
    ["policy.macho", "policy.raw", "fs2-cli-stdio-general-command", offset, "/policy.kotoba"],
    out,
    null,
  );

  const policyMachoPath = path.join(out, "policy.macho");
  fs.chmodSync(policyMachoPath, 0o700);

  runChecked(
    "/usr/bin/codesign",
    [
      "--force",
      "--sign",
      "-",
      "--identifier",
      "org.kotoba.amu.program.v1",
      "--timestamp=none",
      "--digest-algorithm=sha256",
      "policy.macho",
    ],
    { cwd: out, env: BASE_ENV },
  );

  runChecked("/usr/bin/codesign", ["--verify", "--strict", "--arch", "arm64", "policy.macho"], {
    cwd: out,
    env: BASE_ENV,
  });

  runChecked(policyMachoPath, [], {
    cwd: out,
    env: { PATH: "/usr/bin:/bin" },
  });

  const agentHead = runCommandBytes("/usr/bin/git", ["-C", repo, "rev-parse", "HEAD"], {
    cwd: out,
    env: BASE_ENV,
  });
  if (agentHead.signal !== null || agentHead.status !== 0) {
    fail("failed to resolve agent git HEAD");
  }
  const agentRevision = agentHead.stdout.toString("utf8").trim();

  const receipt = [
    `agent_revision=${agentRevision}`,
    `amu_revision=${pins.residentAmuRevision}`,
    `source_sha256=${sha256File(policyKotobaPath)}`,
    `image_sha256=${sha256File(policyMachoPath)}`,
    "closed_entry_exit=78",
    "admission=pass",
    "raw_origin_headers=pass",
    "origin_receipt=pass",
    "terminal_readback=pass",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(out, "policy-receipt.txt"), receipt, "utf8");
  process.stdout.write(receipt);
}

main();
