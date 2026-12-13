---
marp: true
paginate: true
---

# Who ends a chain of handoffs?

Bound model-directed handoffs.

<!-- Our graph handled known cases. A new incident crosses team boundaries and the reviewer wants to choose the next owner. What happens when the writer and reviewer keep sending the task back? -->

---

# Choose handoff

In a swarm the active agent can choose the next specialist. Limit the total work and inspect who actually ran. A successful handoff means control moved. It does not mean the recipient finished. Python uses a handoff tool here and TypeScript uses a structured routing decision.

<!-- How do handoff mechanisms differ across the SDKs and what bounds the work? -->

---

# Inspect visit budget

| Case | Observed result |
|---|---|
| 1 | writer |
| 2 | writer reviewer |
| 3 | writer |

Cases 1 and 3 visit the same writer. Check termination status to distinguish success from exhaustion.

<!-- Use a real two-agent swarm with scripted routing. First finish locally, then delegate once. Finally interrupt the review by exhausting the step budget before it can begin. Record observed nodes rather than inferring them from the request. -->

---

# Review the decision

How would you distinguish a paused reviewer awaiting input from a swarm stopped by its budget?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/multi-agent/swarm/#how-swarms-work)

<!-- Compare the SDK-specific termination status and node history. In the final case the reviewer never starts. For a human pause inside a running reviewer, use the multi-agent interrupt guide and persist the pending ID. A budget stop has no approval to resume. -->
