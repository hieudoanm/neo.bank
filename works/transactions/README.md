# transactions

Go Transaction Service — read model over `transaction_keyspace`
(transactions, audit_events).

Independent Go module in the `go.work` workspace.

## Purpose

Provides transaction history and read-model queries for the Open Bank
platform, backed by Cassandra.

## Commands

```bash
cd works/transactions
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
