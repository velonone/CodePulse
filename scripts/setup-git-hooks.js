// Automatically install git hooks on `pnpm install`
import { existsSync, mkdirSync, copyFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const hooksSrc = join(root, "git-hooks");
const gitDir = join(root, ".git");

if (!existsSync(gitDir)) {
  // Not a git repo yet, skip
  process.exit(0);
}

const hooksDir = join(gitDir, "hooks");
if (!existsSync(hooksDir)) {
  mkdirSync(hooksDir, { recursive: true });
}

const hooks = ["pre-commit"];
for (const hook of hooks) {
  const src = join(hooksSrc, hook);
  const dest = join(hooksDir, hook);
  if (existsSync(src)) {
    copyFileSync(src, dest);
    try {
      chmodSync(dest, 0o755);
    } catch {
      // Windows doesn't support chmod, but git hooks still work
    }
    console.log(`[setup] Installed git hook: ${hook}`);
  }
}