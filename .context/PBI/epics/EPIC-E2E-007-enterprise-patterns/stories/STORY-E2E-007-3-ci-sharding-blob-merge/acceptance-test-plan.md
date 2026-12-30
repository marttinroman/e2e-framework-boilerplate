# Acceptance Test Plan — STORY-E2E-007-3

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `REQUIRE (CI Infrastructure)` | **Ref:** Issue #10

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-007-3-01` | Local Shard | `--shard=1/2` and `--shard=2/2` emit valid blob archives with zero collision | Local |
| `TC-007-3-02` | Merge | `playwright merge-reports --reporter=html ./blob-report` succeeds cleanly | Local / CI |
| `TC-007-3-03` | CI Matrix | All 6 shard jobs execute in parallel and upload unique artifact names | CI |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
