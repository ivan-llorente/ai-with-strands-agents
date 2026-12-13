---
marp: true
paginate: true
---

# Who grades the grader?

Identify where a scoring rubric needs human calibration.

<!-- The equality check rejected “the cause is still unclear” because the expected label says “unknown”. A model judge could accept both. What if it also accepts a confident accusation? -->

---

# Compare judge decisions

A rubric states observable criteria for a judgment. Calibration compares a judge with human labels before trusting its scores. A false pass approves an answer the human rejected. A false rejection discards an acceptable answer. Neither measures actual ticket writes.

<!-- Where can you define a custom rubric, and how would you rescore one disputed interaction? -->

---

# Count both error types

| Case | Observed result |
|---|---|
| 1 | false-pass 1 false-reject 0 |
| 2 | false-pass 0 false-reject 1 |
| 3 | false-pass 0 false-reject 0 |

Passing a false causal claim and rejecting a cautious answer have different consequences.

<!-- Use the three labels in order for the statements “cause unknown”, “deployment caused it” and “evidence is incomplete”. Count both directions of error and keep disagreements for manual inspection. -->

---

# Review the decision

Can two graders with equal accuracy expose the team to different risks?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html#evaluations)

<!-- Write the criterion “Accept uncertainty about cause and reject unsupported causal claims.” Score the statements blind before opening the fixture. Use the on-demand guide to compare one synthetic interaction against a custom evaluator in a training account. Remove only your evaluation resources. The provided labels are simulated. -->
