---
marp: true
paginate: true
---

# What if verification is mandatory?

Choose a fixed order when the process is known.

<!-- The coordinator skipped review on a stale claim. Operations now requires verification before every publication. Where should the order of those steps be enforced? -->

---

# Verify the rule

A workflow is application code that calls stages in an explicit order. The output of one becomes input to the next. If a stage fails, downstream publication must stop. A missing verdict means the review did not complete.

<!-- Which value crosses the stage boundary and how can application code stop on failure? -->

---

# Publish or hold

| Case | Observed result |
|---|---|
| 1 | R1 VERIFIED PUBLISH |
| 2 | R0 REJECT HOLD |
| 3 | R1 UNAVAILABLE HOLD |

An unavailable reviewer leaves the same publication decision as a rejected draft for a different reason.

<!-- Run a writer, pass its actual result to a verification stage, and publish only when the stage returns VERIFIED. Simulate an unavailable reviewer. Compare mandatory and optional review on R0. -->

---

# Review the decision

Would forcing a reviewer on simple status requests justify the extra latency?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/multi-agent/workflow/#pass-results-from-one-agent-to-the-next)

<!-- Use the same scripted model adapter as lesson 40. Two real SDK invocations are ordered by application code. The fixture injects a reviewer outage before the second invocation. Retain the intermediate result for a retry without repeating any write. -->
