# Git Workflow

## Commit Convention
```
type(scope): short description

Types: feat | fix | refactor | test | docs | chore | perf | security
```

## Pre-Commit Automation
- oxfmt auto-formats staged JS/TS files
- Stylelint auto-fixes staged CSS files
- All automated via `git-hooks/pre-commit`

## Before Committing
1. Run `pnpm qa` to verify everything passes
2. Or `pnpm qa:full` to auto-fix first then verify

## Branch Strategy
- `main` — production-ready code
- `develop` — integration branch (optional)
- `feature/*` — new features
- `fix/*` — bug fixes

## PR Rules
- All CI checks must pass
- At least one approval review
- Squash merge preferred for clean history