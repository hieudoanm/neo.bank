# AGENTS.md — works/auth

Go Auth Service: registration, login, JWT issuance, refresh tokens. Owns `auth_keyspace` (users, refresh_tokens, audit_events).

Independent Go module in the `go.work` workspace. See the root
[`AGENTS.md`](../../AGENTS.md) and
[`docs/agent-rules/backend.md`](../../docs/agent-rules/backend.md) —
parameterised CQL only, own keyspace only, thin handlers, idempotent writes.

## Commands

```bash
cd works/auth
go build ./... && go test ./...
gofmt -l . && go vet ./...
```

## Validation

`gofmt`/`go vet`/`go test` clean; Cassandra-dependent tests skip when the
service is unavailable.
