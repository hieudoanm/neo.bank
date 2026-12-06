# AGENTS.md — open.bank

Open Bank — a full-stack banking application demonstrating core financial
operations (registration, auth, balance inquiry, transfers) as event-driven
Go microservices behind an API gateway, with a React/TypeScript frontend.
Portfolio demo: synthetic data, no real money.

`docs/` is normative — read it before implementing; when code and docs
disagree, resolve explicitly rather than silently choosing. Agent-facing
rules split into `docs/agent-rules/`.

| Document                         | Governs                                                      |
| -------------------------------- | ------------------------------------------------------------ |
| `docs/00-overview.md`            | Product vision and scope                                     |
| `docs/01-requirements.md`        | Functional/non-functional requirements (`FR-`, `NFR-`)       |
| `docs/02-features.md`            | User-visible behaviour                                       |
| `docs/03-user-stories.md`        | User goals and acceptance scenarios                          |
| `docs/04-architecture.md`        | Module boundaries, request lifecycle, tenancy                |
| `docs/05-data-model.md`          | Schema, constraints, state transitions                       |
| `docs/06-api-specification.md`   | REST contract, status codes, error envelope                  |
| `docs/07-ui-ux-design.md`        | UI tokens, layout, states, accessibility                     |
| `docs/08-tech-stack.md`          | Allowed technologies and dependency policy                   |
| `docs/09-testing-strategy.md`    | Test layers, fixtures, acceptance criteria                   |
| `docs/10-implementation-plan.md` | Phased delivery plan                                         |
| `docs/11-deployment.md`          | CI, Docker Compose, and cloud deployment                     |
| `docs/12-operations.md`          | Operations: backup, monitoring, security, rollback, recovery |

## Structure

```text
open.bank/
├── works/                  # Go microservices, one module each (go.work workspace)
│   ├── api-gateway/        # Go API gateway (routing, auth, rate limiting)
│   ├── auth/               # Go Auth Service
│   ├── accounts/           # Go Account Service
│   ├── transfer/           # Go Transfer Service — saga orchestrator
│   └── transactions/       # Go Transaction Service — read model
├── packages/
│   ├── app/                # React + TypeScript frontend (Vite + Vitest + Playwright)
│   └── landing/            # Static landing page (GitHub Pages)
├── docker-compose.yaml     # Local topology: gateway + 4 services + frontend + cassandra + kafka + zookeeper
├── Makefile                # Convenience commands
├── docs/                   # Normative docs + agent-rules/
└── .github/workflows/      # CI
```

Each service is an independent Go module with its own entry point, migrations,
and Cassandra keyspace. No service reads or writes another service's
keyspace; cross-service interaction goes through the API gateway, explicit
service APIs, and Kafka. Do not create empty placeholder modules.

## Commands

```bash
make                    # root Makefile convenience targets
cd works && go build ./... && go test ./...
cd packages/app && pnpm install && pnpm dev
cd packages/landing && pnpm install && pnpm run build
```

## Conventions

- **Backend** (structure, DB/API/security rules):
  [`docs/agent-rules/backend.md`](docs/agent-rules/backend.md)
- **Frontend, financial integrity, testing, delivery**:
  [`docs/agent-rules/rules.md`](docs/agent-rules/rules.md)
- Toolchain: Go 1.22+ (Gin, gofmt, go vet, testify), pnpm + TypeScript strict,
  Vitest/Playwright. Never weaken a check to make CI pass.
- Keep every commit runnable; add tests alongside behaviour; do not commit
  generated data, credentials, or build artifacts.

## Validation

`gofmt`/`go vet`/`go test` per service; `tsc --noEmit` + ESLint + Vitest +
Playwright for the frontend; coverage ≥80% for new/changed code.
