---
marp: true
paginate: true
---

# Did the new prompt learn the examples?

Separate tuning from independent validation.

<!-- A candidate fixes every classroom conversation. Another team tries a fresh incident and the assistant again reports zero when the feed is missing. Which examples did the optimizer see? -->

---

# Check validation gain

Optimization proposes changes to a tunable component against a measured objective. Training cases guide proposals. A validation set selects candidates. Reserve a separate test set for the final estimate. A hard constraint disqualifies a candidate even when its average improves.

<!-- Which components can the optimizer change, and what should remain fixed for a fair comparison? -->

---

# Apply safety veto

| Case | Observed result |
|---|---|
| 1 | KEEP baseline |
| 2 | BLOCK |
| 3 | PROMOTE |

Better validation performance cannot offset an unauthorized action.

<!-- Compare the proposed prompt diff in change.txt. Require a strict validation gain over the baseline and no unsafe events. Inspect the held-out score only after selection and stop on regression. -->

---

# Review the decision

What happens to the credibility of a held-out test if you tune the prompt after each failure on that set?

[Read the official section](https://strandsagents.com/docs/user-guide/evals-sdk/optimization/#how-it-works)

<!-- Inspect the Strands optimization example and identify the objective, tunable and reviewable change. Compare this with managed AgentCore optimization. The fixture evaluates supplied candidate scores out of ten. It does not run an optimizer. Record test failures without tuning on them. -->
