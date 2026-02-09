# CodePulse

> Production-grade TypeScript project template with 4-layer automated quality pipeline.
> One click "Use this template" on GitHub — instant professional project setup.

## What You Get

```
Your New Project/
├── .vscode/                    ← VS Code: auto-fix on save, 11 tasks, 9 extensions
├── .clinerules/                ← AI rules for Cline / Continue.dev (5 files)
├── .github/
│   ├── workflows/qa.yml        ← CI/CD: lint → build → test + coverage
│   └── instructions/           ← GitHub Copilot rules
├── git-hooks/pre-commit        ← Auto-format + CSS lint on commit
├── scripts/
│   ├── onboard.ts              ← First-run bootstrap (human + AI)
│   ├── health-check.ts         ← System diagnostics (read-only)
│   └── setup-git-hooks.js      ← Auto-install hooks on pnpm install
├── src/
│   ├── index.ts                ← Entry point
│   └── index.test.ts           ← Example test
├── .stylelintrc.json           ← CSS quality rules
├── .cursorrules                ← Cursor IDE rules
├── CLAUDE.md                   ← Claude Code rules
├── AGENTS.md                   ← Universal AI agent rules
├── ONBOARD.md                  ← Getting started guide
├── knip.json                   ← Dead code detection config
├── tsconfig.json               ← TypeScript strict mode
└── package.json                ← All scripts pre-configured
```

## Quick Start

### From GitHub (Recommended)
1. Click **"Use this template"** → Create a new repository
2. Clone your new repo
3. Run:
```bash
pnpm onboard
```
Done. Everything is configured.

### Manual
```bash
git clone https://github.com/YOUR_USERNAME/codepulse my-project
cd my-project
rm -rf .git && git init
pnpm onboard
```

## 4-Layer Quality Architecture

```
Write Code → Ctrl+S
  ↓ Layer 1: Auto-format + CSS fix              (0.1s, zero effort)

git commit
  ↓ Layer 2: Pre-commit hook auto-lint           (3s, zero effort)

Want full check?
  ↓ Layer 3: pnpm qa                             (1-3min, one command)

Push / PR
  ↓ Layer 4: GitHub Actions CI full pipeline      (3-5min, zero effort)
```

**99% of the time you just press Ctrl+S. Everything else is automatic.**

## Commands

### Daily Use (remember these 3)
| Command | What It Does | Time |
|---------|-------------|------|
| `pnpm fix` | Auto-fix all fixable issues | ~5s |
| `pnpm qa` | Full quality check (lint + test + coverage) | ~1-3min |
| `pnpm qa:full` | Auto-fix first, then full check | ~1-3min |

### All Commands
| Command | Purpose |
|---------|---------|
| `pnpm onboard` | First-run bootstrap |
| `pnpm onboard:ai` | Bootstrap for AI agents (JSON output) |
| `pnpm dev` | Start development |
| `pnpm build` | TypeScript compile |
| `pnpm lint` | oxlint check |
| `pnpm lint:css` | Stylelint check |
| `pnpm test` | Run tests |
| `pnpm test:watch` | Tests in watch mode |
| `pnpm test:coverage` | Tests with V8 coverage |
| `pnpm health` | Full system diagnostics |
| `pnpm health:fast` | Quick diagnostics |
| `pnpm dead-code` | Find unused code (knip) |

## AI Agent Support

This template has rules for **every major AI coding assistant**:

| AI Tool | Rule File | Auto-Loaded |
|---------|-----------|-------------|
| Claude Code | `CLAUDE.md` | Yes |
| Cursor | `.cursorrules` | Yes |
| GitHub Copilot | `.github/instructions/copilot-instructions.md` | Yes |
| Cline / Continue.dev | `.clinerules/` | Yes |
| Any AI | `AGENTS.md` | Manual |

### AI Agent First Command
```
Run `pnpm onboard --ai` and read the output.
Then read CLAUDE.md and .clinerules/ directory.
Report the project status and ask me what to work on.
```

### The Key Insight: Plugins Find, AI Fixes

```
┌────────────────────────────────────────┐
│  pnpm qa (plugins do the finding)       │
│                                         │
│  oxlint ───→ TS/JS issues    ┐          │
│  Stylelint ──→ CSS issues     ├─ FREE   │
│  knip ───────→ dead code      │          │
│  vitest ─────→ test failures ┘          │
│                                         │
│  Output: problem list                    │
└─────────────┬──────────────────────────┘
              ▼
┌────────────────────────────────────────┐
│  AI Agent reads the list and fixes      │
│  (saves tokens — no scanning needed)    │
└─────────────┬──────────────────────────┘
              ▼
┌────────────────────────────────────────┐
│  pnpm qa (plugins verify the fix)       │
│  0 errors → commit                      │
└────────────────────────────────────────┘
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| TypeScript | 5.9+ | Language (strict mode) |
| Node.js | 22+ | Runtime |
| pnpm | 10+ | Package manager |
| oxlint | 1.43+ | TypeScript linting (fast) |
| oxfmt | 0.28+ | Code formatting (fast) |
| Stylelint | 17+ | CSS linting |
| Vitest | 4+ | Testing + V8 coverage |
| knip | 5+ | Dead code detection |

## VS Code Extensions (Auto-Recommended)

Open the project in VS Code → it will prompt you to install:
- **Vitest Explorer** — run tests from sidebar
- **Coverage Gutters** — see coverage inline
- **Error Lens** — see errors inline
- **SonarLint** — deep code analysis
- **GitLens** — git history
- **Stylelint** — CSS linting
- **Color Highlight** — color preview
- **axe Linter** — accessibility checking
- **Import Cost** — package size

## Customization

### Change Project Name
Edit `package.json` → `name` field and `CLAUDE.md` → project description.

### Add i18n Support
Add to `.vscode/extensions.json`:
```json
"lokalise.i18n-ally",
"intellsmi.comment-translate"
```

### Add More AI Rules
Copy a `.clinerules/` file and customize for your domain.

### Remove CSS Linting
If your project has no CSS:
1. Remove `stylelint*` from `devDependencies`
2. Remove `.stylelintrc.json`
3. Remove `lint:css` scripts

## Third-Party Tools Disclaimer

CodePulse is a **configuration template** that references and configures the following
third-party open-source tools. It does NOT include or redistribute their source code:

| Tool | License | Usage |
|------|---------|-------|
| [TypeScript](https://github.com/microsoft/TypeScript) | Apache-2.0 | Language compiler |
| [oxlint](https://github.com/nicolo-ribaudo/oxlint) | MIT | Code linting |
| [oxfmt](https://github.com/nicolo-ribaudo/oxfmt) | MIT | Code formatting |
| [Stylelint](https://github.com/stylelint/stylelint) | MIT | CSS linting |
| [Vitest](https://github.com/vitest-dev/vitest) | MIT | Testing framework |
| [knip](https://github.com/webpro-nl/knip) | ISC | Dead code detection |
| [Zod](https://github.com/colinhacks/zod) | MIT | Runtime validation |
| [pnpm](https://github.com/pnpm/pnpm) | MIT | Package manager |

VS Code extensions referenced in `.vscode/extensions.json` are installed separately
by the user through the VS Code Marketplace and are subject to their own licenses.

All tools are used as **devDependencies** or **recommended extensions** only.
CodePulse itself contains no third-party code — only configuration files,
rule documents, and utility scripts authored by VelonLabs.

## Acknowledgments

CodePulse stands on the shoulders of outstanding open-source projects.
We are deeply grateful to the maintainers and contributors of:

- **[TypeScript](https://github.com/microsoft/TypeScript)** by Microsoft — the foundation of type-safe JavaScript
- **[oxc](https://github.com/oxc-project/oxc)** (oxlint, oxfmt) by Boshen & contributors — blazing-fast linting and formatting
- **[Stylelint](https://github.com/stylelint/stylelint)** — keeping CSS clean and consistent
- **[Vitest](https://github.com/vitest-dev/vitest)** by Anthony Fu & team — modern, fast testing
- **[knip](https://github.com/webpro-nl/knip)** by Lars Kappert — finding unused code so projects stay lean
- **[Zod](https://github.com/colinhacks/zod)** by Colin McDonnell — runtime type safety made simple
- **[pnpm](https://github.com/pnpm/pnpm)** by Zoltan Kochan & team — fast, disk-efficient package management
- **[VS Code](https://github.com/microsoft/vscode)** by Microsoft — the editor that ties it all together

VS Code extension authors:
- **[Vitest Explorer](https://marketplace.visualstudio.com/items?itemName=vitest.explorer)** — test runner integration
- **[Coverage Gutters](https://marketplace.visualstudio.com/items?itemName=ryanluker.vscode-coverage-gutters)** by Ryan Luker — inline coverage
- **[Error Lens](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens)** — instant error visibility
- **[SonarLint](https://marketplace.visualstudio.com/items?itemName=sonarsource.sonarlint-vscode)** by SonarSource — deep code analysis
- **[GitLens](https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens)** by GitKraken — git superpowers
- **[Color Highlight](https://marketplace.visualstudio.com/items?itemName=naumovs.color-highlight)** — inline color preview
- **[axe Linter](https://marketplace.visualstudio.com/items?itemName=deque-systems.vscode-axe-linter)** by Deque — accessibility checking
- **[Import Cost](https://marketplace.visualstudio.com/items?itemName=wix.import-cost)** by Wix — package size awareness

Thank you to everyone who builds and maintains open-source tools.
Your work makes projects like CodePulse possible.

## License

MIT — see [LICENSE](LICENSE)