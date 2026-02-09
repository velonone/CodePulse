# Testing Standards

## Framework
- vitest with V8 coverage (70% threshold)
- Test files: `*.test.ts` colocated with source

## Rules
- Mock data ONLY in test files — never in `src/` production code
- Mock data must reflect complete, realistic API shapes
  - BAD: `{ id: "test" }` (incomplete)
  - GOOD: `{ id: "usr_123", name: "Test User", email: "test@example.com", role: "admin" }`
- Always restore mocks in `afterEach`
- Test edge cases: empty arrays, null values, error paths, timeouts

## Commands
```bash
pnpm test               # run all tests
pnpm test:watch         # watch mode
pnpm test:coverage      # with coverage report
```

## Coverage Thresholds
- Lines: 70% | Functions: 70% | Branches: 70% | Statements: 70%