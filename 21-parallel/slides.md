---
marp: true
paginate: true
---

# Can the agent start two reads at once?

Recognize independent reads and respect a shared call limit.

<!-- The provider can request both metrics and deployments. Waiting for a slow metrics read delays the incident lead. Starting both blindly could spend two calls when only one remains. -->

---

# Admit independent calls

Independent reads need no result from each other. Concurrent execution lets their waiting time overlap. Admission happens before scheduling. Reserve the shared budget once, then correlate each result with its original source. Completion order can differ from presentation order.

<!-- Which executor overlaps calls, and which ordering guarantee matters for reporting? -->

---

# Restore source order

| Case | Observed result |
|---|---|
| 1 | M1 D1 |
| 2 | M1 |
| 3 | STOP |

Finishing first gives a source no extra authority. Compare elapsed time separately.

<!-- Discover M1 and D1 from the delay map. Admit reads in source order. Time sequential and concurrent runs separately. Print stable source order and inspect elapsed time separately from the result. -->

---

# Review the decision

Would you still start both jobs if the second were a rollback requiring evidence from the first?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/tools/executors/#concurrent-executor)

<!-- In the Strands executor examples compare the sequential and concurrent settings. Trace start and finish events using the same two independent read tools from lesson 06. Our lab exercises real timers with synthetic latencies. Measure several runs and report ranges instead of asserting an exact duration. -->
