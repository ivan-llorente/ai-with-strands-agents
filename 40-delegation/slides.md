---
marp: true
paginate: true
---

# Does a specialist catch a mistake?

Delegate a bounded question while retaining ownership of the answer.

<!-- The optimized writer can still cite a retired rule. A runbook specialist offers to check every handover. Before paying for another model call, what specific error must it catch? -->

---

# Ask scoped specialist

In agents as tools, the coordinator decides whether to call a specialist and owns the final answer. The specialist receives a scoped task. A call alone is weak evidence. Record what the specialist returned and compare it with a single-agent baseline.

<!-- Which agent regains control after the tool call, and how much history reaches the specialist? -->

---

# Verify review result

| Case | Observed result |
|---|---|
| 1 | R0 UNCHECKED |
| 2 | R0 REJECT |
| 3 | R1 VERIFIED |

An unchecked draft and a rejected draft can both contain R0. Inspect the review.

<!-- Wrap a scripted reviewer in a real Strands tool. Pass only the rule ID. Compare a coordinator that skips the tool with one that delegates the same R0 claim. Print the observed review separately from the draft. -->

---

# Review the decision

What happens to accuracy if the specialist uses the same stale source as the writer?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agents-as-tools/#the-concept-agents-as-tools)

<!-- The two SDK agents use deterministic model events. Inspect the specialist input and tool log. The host publishes only verified rules. With an approved model compare reviewer calls, latency and independent evidence on the same handovers before retaining the specialist. -->
