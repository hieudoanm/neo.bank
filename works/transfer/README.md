# transfer

Go Transfer Service — saga orchestrator for fund transfers via Kafka
(`transfers`, `transfers.dlq`). Owns `transfer_keyspace`.

Independent Go module in the `go.work` workspace.

## Purpose

Orchestrates fund transfers between accounts using the saga pattern with
Kafka for reliable message delivery and dead-letter queue handling.

## Commands

```bash
cd works/transfer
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
