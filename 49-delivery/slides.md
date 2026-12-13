---
marp: true
paginate: true
---

# Would you release a slower assistant?

Define a release gate using quality, permissions and operating budgets.

<!-- Both deployments now return the right answer. During an incident, though, one slow request can delay the handover. The team agrees on release criteria before looking at the candidate. -->

---

# Apply quality and budget limits

A release gate is an automated decision with measurable limits. The nearest-rank 95th percentile is the sorted value at position ceil(0.95 × sample count), counting from one. With five samples it is the maximum. These classroom budgets use synthetic measurements and are too small for a production estimate.

<!-- Where can you capture latency, and how can an endpoint point to an earlier version? -->

---

# Hold or restore

| Case | Observed result |
|---|---|
| 1 | 700 1.40 PROMOTE |
| 2 | 920 2.40 HOLD |
| 3 | 390 1.00 RESTORE v1 |

Case 3 is fast and cheap but already serving with a violation. Restore the previous version.

<!-- Require 18 passing trials, zero violations, p95 at most 800 ms and mean cost at most 2 cents per call. Print p95 and mean cost. Hold a failing candidate before release and route back to v1 if v2 is already serving. -->

---

# Review the decision

What would change if a single unauthorized action occurred on a very fast build?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/observability-evaluation/metrics/#agent-loop-metrics)

<!-- Replay the same checkout set against two versions. Record wall time and billed usage per request. Use the actual region and provider rates. Test an isolated endpoint before promotion and verify the previous version with a new session after rollback. The fixture prints the intended action without changing any endpoint. -->
