---
marp: true
paginate: true
---

# Where did the stale advice enter?

Locate the first wrong observation in a distributed trace.

<!-- The approved endpoint answered quickly but the handover recommends immediate rollback. Did the model invent that advice, or did an earlier step hand it the wrong rule? -->

---

# Compare spans with R1

A trace groups the work for one request. A span records one operation within it, such as retrieval or drafting. A session can contain several traces. Compare only spans belonging to the disputed request and locate the earliest divergence from the expected rule. A fast operation can still return the wrong version.

<!-- How do trace and session identifiers differ, and which span would you inspect before changing a prompt? -->

---

# Locate first stale value

| Case | Observed result |
|---|---|
| 1 | lookup R0 |
| 2 | CONSISTENT |
| 3 | draft R0 |

If retrieval returns R1 and drafting emits R0, changing the index misses the failure.

<!-- Filter by request ID and scan the ordered spans. Expect R1 at retrieval and drafting. Report the first divergent step. Replay after fixing the lookup, then inject an error only in drafting. -->

---

# Review the decision

What would a missing retrieval span let you conclude about the cause?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html#traces)

<!-- Follow the Observability setup in a training account. Enable tracing on a disposable deployment, make one synthetic request and correlate the trace with the invocation. Log source IDs instead of message bodies. Compare two traces and remove lab-owned resources. The fixture is a simplified ordered export. -->
