# Frontend, integrity, testing & delivery rules — Open Bank

## 5. Frontend conventions

1. Strict TypeScript, no `any`.
2. Design tokens from `docs/07-ui-ux-design.md`; avoid scattered arbitrary values.
3. Every data screen implements loading, empty, validation-error, permission-error, network-error, and unexpected-error states.
4. Never show success before the server confirms it.
5. Access the API through TanStack Query; never call the backend from the browser with raw secrets.
6. Hide unavailable actions for usability, but treat the server as the only authority.

## 6. Financial integrity rules

1. All financial amounts stored as integers in minor units (cents).
2. Financial operations must never run in web request handlers.
3. Balance updates use lightweight transactions (paxos) to ensure atomicity.
4. Transfers are processed asynchronously via the Transfer Service saga orchestrator and Kafka consumers.
5. Idempotency keys tracked for all mutating operations.
6. Every balance change has a corresponding transaction record.
7. Account balances must never go negative (enforced by application logic and lightweight transactions).

## 7. Testing conventions

1. Tests assert observable behaviour, not internal implementation.
2. Cassandra-dependent tests use a real database, not mocks. They are marked so they skip deliberately when Cassandra is unavailable; CI does not currently provision Cassandra.
3. Kafka-dependent tests use a real Kafka instance, not mocks. They are marked so they skip deliberately when Kafka is unavailable; CI does not currently provision Kafka.
4. Account isolation and authorisation are always tested negatively.
5. Consumer tests assume duplicate message delivery and idempotency.
6. Fixtures are synthetic and deterministic. Never commit real financial data.
7. Mark tests that need external services so they can be skipped deliberately, never silently.

## 8. Delivery rules

1. Keep every commit runnable.
2. Add tests alongside the behaviour they protect.
3. Update documentation when behaviour or scope changes.
4. Record significant decisions in `docs/decisions/` (if created).
5. Do not commit generated data, credentials, or build artifacts.
6. Do not claim a feature that is not implemented and tested.
7. Do not process real money or personally identifiable information.
8. Do not claim compliance with banking regulations or certifications without independently establishing requirements and evidence.
