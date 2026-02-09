# Security Standards

## Red Lines (Non-Negotiable)
- NO hardcoded secrets, API keys, or tokens in any file
- NO `eval()` or `Function()` constructor
- NO string interpolation in database queries (use parameterized)
- Validate all file paths before filesystem access
- Validate all URLs before network requests (SSRF protection)

## Input Validation
- All external input validated with Zod at system boundaries
- Never trust: user input, API responses, config files, URL parameters
- Sanitize HTML output to prevent XSS

## Dependencies
- Run `pnpm audit` regularly
- Pin critical dependencies
- Review dependency changes in PRs
- Use `pnpm.overrides` to fix known vulnerable transitive deps

## Environment Variables
- Validate at startup, fail fast with clear error messages
- Never log sensitive values
- Use `.env.example` with placeholder values (e.g., `sk-...`)