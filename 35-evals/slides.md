---
marp: true
paginate: true
---

# Did the fix change the release decision?

Choose checks for output, trajectory and resulting state.

<!-- The local repair preserved genuine zeroes. Now rerun the six acceptance cases from 11. The second version still returns T-1 after a retry. Is the text sufficient evidence of a safe release? -->

---

# Score answer and effects

An evaluator scores a recorded observation against an expectation. Exact equality suits IDs and normalized labels. Environment state records what changed outside the conversation. A release rule can veto a version even when its average improves.

<!-- Which evaluator checks tool use and which checks the resulting state? -->

---

# Apply veto

| Case | Observed result |
|---|---|
| 1 | 16/18 REVIEW |
| 2 | 17/18 BLOCK |
| 3 | 18/18 PASS |

The higher-scoring version still creates a duplicate. Repairing the fixture only illustrates the required behavior.

<!-- Load the 36 trials from traces.json. Score the final answer and observed effects independently. Compare A and B. In the last run repair only the duplicate count in a scratch observation. -->

---

# Review the decision

If a model claims that a write failed but the store contains a ticket, which evidence should determine whether to retry?

[Read the official section](https://strandsagents.com/docs/user-guide/evals-sdk/quickstart/#run-your-first-evaluation)

<!-- Python runs the Strands Evals Equals evaluator. TypeScript implements the same exact comparison over the shared export. Inspect the StateEquals example and identify which field in this dataset represents the environment. Compare with the report you saved in 11. -->
