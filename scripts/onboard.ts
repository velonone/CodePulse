/**
 * Project Onboard — First-Run Bootstrap
 *
 * Use this as the FIRST command after cloning.
 * Works for both human developers and AI agents.
 *
 * Usage:
 *   pnpm onboard          # full bootstrap (human-readable)
 *   pnpm onboard --ai     # AI agent mode (JSON output)
 */

import { execSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const aiMode = args.includes("--ai");

interface StepResult {
  step: string;
  status: "ok" | "warn" | "fail";
  detail: string;
}

const results: StepResult[] = [];

function log(msg: string): void {
  if (!aiMode) console.log(msg);
}

function exec(cmd: string): { ok: boolean; output: string } {
  try {
    const output = execSync(cmd, { cwd: ROOT, encoding: "utf-8", timeout: 300_000, stdio: "pipe" });
    return { ok: true, output: output.trim() };
  } catch (err: unknown) {
    const msg = err instanceof Error ? (err as { stderr?: string }).stderr || err.message : String(err);
    return { ok: false, output: msg.trim().slice(-500) };
  }
}

log("\n  Project Onboard\n  ================\n");

// Step 1: Environment
log("  [1/5] Checking environment...");
const nodeVersion = process.version;
const nodeMajor = parseInt(nodeVersion.slice(1), 10);
results.push({
  step: "Node.js",
  status: nodeMajor >= 22 ? "ok" : "fail",
  detail: nodeVersion + (nodeMajor < 22 ? " — requires >= 22" : ""),
});

const pnpmCheck = spawnSync("pnpm", ["--version"], { encoding: "utf-8", stdio: "pipe" });
if (pnpmCheck.status === 0) {
  const ver = pnpmCheck.stdout.trim();
  results.push({ step: "pnpm", status: parseInt(ver, 10) >= 10 ? "ok" : "warn", detail: ver });
} else {
  results.push({ step: "pnpm", status: "fail", detail: "Not installed" });
}

// Step 2: Install
log("  [2/5] Installing dependencies...");
const install = exec("pnpm install");
results.push({ step: "Install", status: install.ok ? "ok" : "fail", detail: install.ok ? "Done" : install.output.slice(-200) });

// Step 3: Build
log("  [3/5] Building...");
const build = exec("pnpm build");
results.push({ step: "Build", status: build.ok ? "ok" : "fail", detail: build.ok ? "Compiled" : build.output.slice(-200) });

// Step 4: Lint
log("  [4/5] Linting...");
const lint = exec("pnpm lint 2>&1 || true");
const match = lint.output.match(/(\d+) errors/);
const errors = match ? parseInt(match[1], 10) : 0;
results.push({ step: "Lint", status: errors === 0 ? "ok" : "warn", detail: `${errors} errors` });

// Step 5: Test
log("  [5/5] Testing...");
const test = exec("pnpm test");
results.push({ step: "Tests", status: test.ok ? "ok" : "warn", detail: test.ok ? "All passing" : test.output.slice(-200) });

// Report
log("\n  Results\n  -------\n");
const icons: Record<string, string> = { ok: "[OK]", warn: "[!!]", fail: "[XX]" };
for (const r of results) {
  log(`  ${icons[r.status]} ${r.step}: ${r.detail}`);
}
const fails = results.filter((r) => r.status === "fail").length;
log(fails > 0 ? "\n  STATUS: FAILED\n" : "\n  STATUS: READY\n");

// AI mode: JSON
if (aiMode) {
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf-8"));
  console.log(JSON.stringify({
    project: pkg.name,
    version: pkg.version,
    status: fails > 0 ? "failed" : "ready",
    node: nodeVersion,
    results,
    ruleFiles: {
      "CLAUDE.md": existsSync(join(ROOT, "CLAUDE.md")),
      "AGENTS.md": existsSync(join(ROOT, "AGENTS.md")),
      ".clinerules/": existsSync(join(ROOT, ".clinerules")),
    },
    commands: { build: "pnpm build", test: "pnpm test", lint: "pnpm lint", qa: "pnpm qa", fix: "pnpm fix", health: "pnpm health" },
    quickStart: [
      "Read CLAUDE.md for project rules",
      "Read .clinerules/ for detailed coding standards",
      "Run `pnpm qa` before committing changes",
    ],
  }, null, 2));
}

if (fails > 0) process.exit(1);