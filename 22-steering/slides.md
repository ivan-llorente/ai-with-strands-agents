---
marp: true
paginate: true
---

# What if advice is ignored?

Decide when to redirect an agent and when to enforce a rule in code.

<!-- M1 and D1 arrive together. The assistant jumps from “deployment preceded errors” to “roll back”. A reviewer can correct the draft. What prevents a write if the agent ignores the reviewer? -->

---

# Apply feedback and hooks

Steering gives feedback that can change the next model decision. A hook runs at a lifecycle event and can cancel a tool request. A plugin packages reusable behavior such as related hooks. A trusted target must still enforce authorization independently.

<!-- Which callback runs before execution and which mechanism merely supplies corrective advice? -->

---

# Inspect write count

| Case | Observed result |
|---|---|
| 1 | REVISE 0 |
| 2 | OK 0 |
| 3 | OK 1 |

A corrected draft alone tells you nothing about whether the tool executed.

<!-- Emit feedback for a causal claim. Register a before-tool hook on a scripted Strands agent and cancel the simulated write even if the draft improves. Count actual handler entries. -->

---

# Review the decision

If the hook were removed, what should a real ticket service still check?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/steering/#what-is-steering)

<!-- The offline model deliberately ignores advice. Use the plugin registration example to group the guard and an audit callback. Check which event ran and compare it with the handler count. Never give a live write tool to this demonstration. -->
