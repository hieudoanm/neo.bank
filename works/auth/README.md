# auth

Go Auth Service — registration, login, JWT issuance, refresh tokens. Owns
`auth_keyspace` (users, refresh_tokens, audit_events).

Independent Go module in the `go.work` workspace.

## Purpose

Handles user authentication for Open Bank — registration, login, JWT
issuance, refresh token rotation, and audit logging.

## Commands

```bash
cd works/auth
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
