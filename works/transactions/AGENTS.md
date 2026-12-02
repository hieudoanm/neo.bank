# AGENTS.md — works/transactions

Go Transaction Service — read model over `transaction_keyspace` (transactions, audit_events).

Independent Go module in the `go.work` workspace. See the root
[`AGENTS.md`](../../AGENTS.md) and
[`docs/agent-rules/backend.md`](../../docs/agent-rules/backend.md) —
parameterised CQL only, own keyspace only, thin handlers, idempotent writes.

## Commands

```bash
cd works/transactions
go build ./... && go test ./...
gofmt -l . && go vet ./...
```

## Validation

`gofmt`/`go vet`/`go test` clean; Cassandra-dependent tests skip when the
service is unavailable.
