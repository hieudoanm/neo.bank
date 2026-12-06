# open.bank

[![CI](https://github.com/hieudoanm/open.bank/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/hieudoanm/open.bank/actions/workflows/ci.yaml?branch=master) [![License: GPLv3](https://img.shields.io/badge/license-GPLv3-blue.svg)](LICENSE)

Topics: `banking`, `microservices`, `go`, `event-driven`, `nextjs`

A full-stack banking application demonstrating core financial operations —
account registration, authentication, balance inquiry, and fund transfers —
built as an event-driven microservices system.

![open.bank — a full-stack banking application](assets/branding/png/og.png)

**Live demo:** <https://hieudoanm.github.io/open.bank/>

## Features

- **Account registration & auth** — JWT issuance with refresh tokens via the
  Auth service.
- **Balance inquiry** — Cassandra-backed account balances with LWT/paxos
  updates.
- **Fund transfers** — an event-driven debit/credit saga orchestrated by the
  Transfer service over Kafka (`transfers`, `transfers.dlq` topics).
- **Transaction read model** — Kafka projections power query-side transaction
  history.
- **API gateway** — routing, JWT enforcement, rate limiting and CORS in front
  of all services.
- **Production-shaped infra** — Docker Compose for local dev; cloud deployment
  (Terraform + Kubernetes) is planned — see `docs/11-deployment.md`.

## Architecture

![High-level architecture](docs/04-architecture/svg/01-high-level-architecture.svg)

The frontend talks only to the API Gateway; the Transfer Service orchestrates
the debit/credit saga over Kafka (`transfers`, `transfers.dlq`), and each
service owns its own Cassandra keyspace.

- **Backend**: Go 1.22+ microservices (Gin, Cassandra via gocql, Kafka).
- **Frontend**: React 19 + TypeScript, TanStack Query, Tailwind/daisyUI.
- **Infra**: Docker Compose for local development; Terraform + Kubernetes
  cloud deployment is planned (see `docs/11-deployment.md`).

## Repository layout

```text
works/                 # Go microservices, one module each
  api-gateway/         # Routing, JWT auth enforcement, rate limiting, CORS
  auth/                # Registration, login, JWT issuance, refresh tokens
  accounts/            # Account balances (LWT/paxos updates)
  transfer/            # Transfer saga orchestrator
  transactions/        # Transaction read model (Kafka projection)
packages/
  app/                 # React + TypeScript SPA
  landing/             # Static landing page (deployed to GitHub Pages)
docker-compose.yaml    # Local topology: gateway + services + frontend + cassandra + kafka
docs/                  # Normative project documentation (start at docs/README.md)
scripts/               # Coverage enforcement and install helpers
.github/workflows/     # CI
```

## Get Started

One-command setup — creates `.env` with a generated development RSA key pair
and starts the full stack:

```sh
./scripts/install.sh
```

Or manually:

```sh
cp .env.example .env   # fill in JWT keys (see comments in the file)
docker compose up --build
```

The frontend is served at <http://localhost:3000>; the API gateway listens on
<http://localhost:8080> (`/healthz`, `/readyz` at the root, API under `/api/v1`).

## Usage

```sh
make build       # build all backend modules and the frontend
make test        # backend coverage-gated tests + frontend vitest
make typecheck   # go vet + tsc --noEmit
make lint        # gofmt + go vet + frontend ESLint
```

Backend tests currently use fakes and require no external services; real
Cassandra/Kafka integration tests are planned per `docs/09-testing-strategy.md`.

## Documentation

`docs/` contains the normative specifications: requirements, features, data
model, API specification, UI/UX design, tech stack, testing strategy, and
deployment/operations guides. Read [`AGENTS.md`](AGENTS.md) for contributor
conventions — financial integrity rules (idempotent transfers, saga
compensation, no double-spend) are non-negotiable.

## Contributing

Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) and `AGENTS.md` first —
backend structure, database rules, API rules and testing conventions are
documented there.

## License

This project is licensed under the [GPL-3.0 License](LICENSE).
