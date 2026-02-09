# CLAUDE.md — Claude Code Project Rules

## Project
<!-- Replace with your project info -->
my-project — TypeScript ESM Project (Node 22+, pnpm 10+)

## Commands
```bash
pnpm onboard            # first-run bootstrap (human)
pnpm onboard:ai         # first-run bootstrap (AI agent, JSON output)
pnpm build              # TypeScript compile
pnpm lint               # oxlint (type-aware)
pnpm lint:css           # Stylelint (CSS)
pnpm test               # vitest
pnpm test:coverage      # with V8 coverage (70% threshold)
pnpm qa                 # full quality pipeline (lint + test + coverage)
pnpm qa:full            # auto-fix + full pipeline
pnpm fix                # auto-fix all fixable issues
pnpm health             # full system diagnostics
pnpm health:fast        # quick diagnostics (skip build/test)
pnpm dead-code          # find unused exports (knip)
```

## Production-Grade Standards (ENFORCED)
- NO mock/placeholder/fake data in `src/` files — tests only
- NO `any` without justification comment
- NO empty catch blocks — handle every error meaningfully
- NO `console.log` for debugging — use logging infrastructure
- NO hardcoded secrets/API keys/tokens
- NO TODO/FIXME without tracking issue number
- Every external API call: timeout + retry + error handling
- Test mocks must reflect complete, real API data shapes
- Validate all external input with Zod at system boundaries

## Naming
- Files: kebab-case | Classes: PascalCase | Functions: camelCase
- Import paths: `.js` suffix (NodeNext)

## Security Red Lines
- No `eval()` or `Function()` constructor
- Validate file paths before filesystem access
- Validate URLs before network requests (SSRF protection)
- No hardcoded credentials in any file

## Detailed Rules
See `.clinerules/` for full specifications (5 files covering coding, testing, security, git, production standards).