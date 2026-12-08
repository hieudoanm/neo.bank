# app

React + TypeScript frontend (Vite + Vitest + Playwright) for Open Bank.
Strict TypeScript, no `any`; TanStack Query for all API access; every data
screen implements loading/empty/error states.

## Purpose

The Open Bank web application — a banking frontend providing account
management, transfers, transaction history, and authentication flows.

## Commands

```bash
pnpm install && pnpm dev
pnpm typecheck && pnpm lint && pnpm test
pnpm test:e2e   # Playwright
pnpm build      # → dist/
```

## Conventions

- Strict TypeScript, no `any`
- TanStack Query for all API access
- Every data screen implements loading/empty/error states

## Validation

`tsc --noEmit` + ESLint + Vitest clean; coverage ≥80% for new/changed code.

See the root [`AGENTS.md`](../../AGENTS.md) and
[`docs/agent-rules/rules.md`](../../docs/agent-rules/rules.md).
