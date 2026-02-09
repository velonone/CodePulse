/**
 * Health Check — Automated System Diagnostics
 *
 * READ-ONLY — never modifies or deletes files.
 *
 * Usage:
 *   pnpm health            # full check
 *   pnpm health --fast     # skip slow checks (build, test)
 */

import { execSync } from "node:child_process";
import { existsSync, statSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const fast = process.argv.includes("--fast");

interface CheckResult {
  name: string;
  status: "pass" | "warn" | "fail" | "skip";
  detail: string;
  durationMs: number;
}

const results: CheckResult[] = [];

function run(name: string, cmd: string, opts?: { skip?: boolean; warnOnly?: boolean }): void {
  if (opts?.skip) {
    results.push({ name, status: "skip", detail: "Skipped (--fast)", durationMs: 0 });
    return;
  }
  const start = Date.now();
  try {
    const output = execSync(cmd, { cwd: ROOT, encoding: "utf-8", timeout: 300_000, stdio: "pipe" });
    results.push({ name, status: "pass", detail: output.trim().slice(-200), durationMs: Date.now() - start });
  } catch (err: unknown) {
    const msg = err instanceof Error ? (err as { stderr?: string }).stderr || err.message : String(err);
    results.push({ name, status: opts?.warnOnly ? "warn" : "fail", detail: msg.trim().slice(-300), durationMs: Date.now() - start });
  }
}

console.log("\n  Health Check\n  ============\n");

run("Build", "pnpm build", { skip: fast });
run("Lint (oxlint)", "pnpm lint 2>&1 || true", { warnOnly: true });
run("Lint (CSS)", "pnpm lint:css 2>&1 || true", { warnOnly: true });
run("TypeCheck", "pnpm typecheck", { skip: fast });
run("Tests", "pnpm test", { skip: fast });
run("Dead Code (knip)", "npx knip --no-exit-code --reporter compact 2>&1 | head -50", { warnOnly: true });
run("Security Audit", "pnpm audit --audit-level=high 2>&1 || true", { warnOnly: true });

// Disk usage
function getDirSizeMB(dir: string): number {
  if (!existsSync(dir)) return 0;
  let total = 0;
  function walk(d: string) {
    try {
      for (const entry of readdirSync(d, { withFileTypes: true })) {
        const p = join(d, entry.name);
        if (entry.isDirectory()) walk(p);
        else total += statSync(p).size;
      }
    } catch { /* skip */ }
  }
  walk(dir);
  return Math.round(total / 1024 / 1024);
}

const nm = getDirSizeMB(join(ROOT, "node_modules"));
const dist = getDirSizeMB(join(ROOT, "dist"));
results.push({ name: "Disk", status: nm > 2000 ? "warn" : "pass", detail: `node_modules: ${nm}MB | dist: ${dist}MB`, durationMs: 0 });

// Report
console.log("\n  Results\n  -------\n");
const icons: Record<string, string> = { pass: "[PASS]", warn: "[WARN]", fail: "[FAIL]", skip: "[SKIP]" };
for (const r of results) {
  const t = r.durationMs > 0 ? ` (${(r.durationMs / 1000).toFixed(1)}s)` : "";
  console.log(`  ${icons[r.status]} ${r.name}${t}`);
  if (r.status === "fail" || r.status === "warn") {
    for (const line of r.detail.split("\n").slice(0, 3)) console.log(`        ${line}`);
  }
}

const p = results.filter((r) => r.status === "pass").length;
const w = results.filter((r) => r.status === "warn").length;
const f = results.filter((r) => r.status === "fail").length;
const s = results.filter((r) => r.status === "skip").length;
console.log(`\n  Summary: ${p} pass, ${w} warn, ${f} fail, ${s} skip\n`);
if (f > 0) process.exit(1);