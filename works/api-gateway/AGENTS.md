# AGENTS.md — works/api-gateway

Go API gateway: routing, JWT auth enforcement, rate limiting. Fronts the Auth/Account/Transfer/Transaction services; owns no keyspace.

Independent Go module in the `go.work` workspace. See the root
[`AGENTS.md`](../../AGENTS.md) and
[`docs/agent-rules/backend.md`](../../docs/agent-rules/backend.md) —
parameterised CQL only, own keyspace only, thin handlers, idempotent writes.

## Commands

```bash
cd works/api-gateway
go build ./... && go test ./...
gofmt -l . && go vet ./...
```

## Validation

`gofmt`/`go vet`/`go test` clean; Cassandra-dependent tests skip when the
service is unavailable.
