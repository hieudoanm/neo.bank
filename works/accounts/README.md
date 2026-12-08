# accounts

Go Account Service — account CRUD, balance reads. Owns `account_keyspace`
(accounts, accounts_by_user, processed_commands, audit_events).

Independent Go module in the `go.work` workspace.

## Purpose

Manages bank account lifecycle: creation, reads, updates, balance queries,
and audit event recording for the Open Bank platform.

## Commands

```bash
cd works/accounts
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
