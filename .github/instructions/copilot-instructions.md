# GitHub Copilot Instructions

## Project Context
TypeScript ESM project (strict mode, Node.js 22+, pnpm 10+).
Build: tsc | Lint: oxlint | Test: vitest | Format: oxfmt.

## Code Generation Rules
- Generate TypeScript ESM code (import/export, `.js` suffix in paths)
- Use strict typing — avoid `any` unless absolutely necessary
- All functions must handle errors explicitly (no empty catch blocks)
- No `console.log` — use logging infrastructure
- No mock/placeholder data in `src/` files (tests only)
- Validate all external input (Zod at boundaries)
- No hardcoded secrets, API keys, or tokens

## Testing
- Framework: vitest with V8 coverage (70% threshold)
- Test files: `*.test.ts` colocated with source
- Mocks must reflect complete, realistic data shapes

## Style
- Files: kebab-case | Classes: PascalCase | Functions: camelCase
- Max 500 LOC per file (guideline)

## Quality Commands
- `pnpm qa` — full quality check before committing
- `pnpm fix` — auto-fix all fixable issues

## Full Rules
See `.clinerules/` for comprehensive standards.