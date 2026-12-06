# Backend conventions — Open Bank

## 4. Backend conventions

### Structure

Each service lives in `works/<service>/` and is an independent Go module. It owns its binary, its CQL migrations, and its Cassandra keyspace.

- `cmd/api/main.go` — HTTP API server entry point.
- `cmd/consumer/main.go` — Kafka consumer entry point.
- `cmd/migrate/main.go` — Cassandra migration runner.
- `internal/api/` — routes, middleware, handlers. Keep handlers thin.
- `internal/core/` — configuration, logging, errors, security.
- `internal/db/` — Cassandra connection and CQL migrations for this service's own keyspace.
- `internal/repositories/` — explicit CQL queries and row mapping only.
- `internal/services/` — business operations coordinating repositories.
- `internal/models/` — Go structs for domain entities.
- `internal/consumer/` — Kafka consumer logic.
- `internal/producer/` — Kafka producer logic.

Kubernetes manifests for each service are planned under `infrastructure/kubernetes/<service>/` (not yet committed). Health endpoints are served per service: gateway exposes `GET /healthz` and `GET /readyz` at the root, outside `/api/v1`.

Never import route handlers into business logic. Never expose database rows directly as API responses. Never read or write another service's keyspace; cross-service calls go through the gateway, explicit service APIs, or Kafka topics (`transfers`, `transfers.dlq`).

### Database rules

1. All values are passed as parameterised CQL queries. Never interpolate user input into CQL.
2. Dynamic identifiers come only from trusted allowlists.
3. Use lightweight transactions (paxos) for balance updates to ensure atomicity.
4. Every account-scoped query filters by account_id verified by the application layer, never by a raw client value.
5. Every schema change ships as a reviewed, versioned CQL migration in the owning service's migrations directory.
6. Connection pooling is bounded; do not share one connection across unrelated tasks.
7. Each service accesses only its own keyspace. No shared or cross-service keyspace access.

### API rules

1. Base path is `/api/v1`.
2. Responses use the error envelope from `docs/06-api-specification.md`.
3. UUIDs identify resources; timestamps are ISO 8601 UTC (`...Z`).
4. Unknown request fields are rejected on writes.
5. List endpoints use cursor pagination, deterministic ordering, and page size limits.
6. Never return stack traces, CQL, credentials, or sensitive data in responses/logs.

### Security rules

1. Deny by default. Authenticate before authorising.
2. `404` is preferred over disclosing another account's resource (not `403` to avoid information leakage).
3. Validate and bound every input before processing.
4. Never treat possession of an account ID as authorisation.
5. Keep secrets out of the repository, logs, and frontend bundles.
6. All CQL queries use parameterised queries.
7. Passwords hashed with Argon2id before storage.
8. JWT tokens validated on every protected endpoint.
9. Every authorisation path needs a negative test.
