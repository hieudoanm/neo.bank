# api-gateway

Go API gateway — routing, JWT auth enforcement, rate limiting. Fronts the
Auth/Account/Transfer/Transaction services; owns no keyspace.

Independent Go module in the `go.work` workspace.

## Purpose

Entry point for all Open Bank API traffic — routes requests to backend
services, enforces JWT authentication, and applies rate limiting.

## Commands

```bash
cd works/api-gateway
go build ./... && go test ./...
gofmt -l . && go vet ./...
```

## Conventions

- Parameterised CQL only, own keyspace only
- Thin handlers, idempotent writes

## Validation

`gofmt`/`go vet`/`go test` clean; Cassandra-dependent tests skip when the
service is unavailable.

See [`docs/agent-rules/backend.md`](../../docs/agent-rules/backend.md).
