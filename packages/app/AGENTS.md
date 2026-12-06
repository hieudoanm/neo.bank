# AGENTS.md — packages/app

React + TypeScript frontend (Vite + Vitest + Playwright) for Open Bank.
Strict TypeScript, no `any`; TanStack Query for all API access; every data
screen implements loading/empty/error states. See the root
[`AGENTS.md`](../../AGENTS.md) and
[`docs/agent-rules/rules.md`](../../docs/agent-rules/rules.md).

## Commands

```bash
pnpm install && pnpm dev
pnpm typecheck && pnpm lint && pnpm test
pnpm test:e2e   # Playwright
pnpm build      # → dist/
```

## Validation

`tsc --noEmit` + ESLint + Vitest clean; coverage ≥80% for new/changed code.
