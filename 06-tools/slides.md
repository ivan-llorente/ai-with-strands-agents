---
marp: true
paginate: true
---

# Who runs the tool?

Learn to distinguish a model request from an executed lookup.

**Predict** · A model asks for deployments. The host registered only metrics. What evidence could appear?

<!-- Run the starter. Look for a missing RESULT rather than relying on SDK error wording. -->

---

# Describe a capability

**Name** · deployments

**Input** · service, a string

**Purpose** · Read the latest deployment time for a named service.

Which field tells the model when to ask? Which line actually retrieves the time?

[Strands · Custom tool example](https://strandsagents.com/docs/user-guide/sdk/tools/custom-tools/#basic-example)

<!-- Point to the decorator or Zod schema, then the function body. -->

---

# One request, two possible outcomes

| Service | Valid string? | Lookup result |
|---|---|---|
| checkout | Yes | 08:55 UTC D1 |
| catalog | Yes | unknown |

A valid argument can still refer to missing data.

<!-- Ask whether unknown means the service has never been deployed. -->

---

# One turn can request multiple tools

Our fixture asks for one tool per turn. A live model could ask for two at once.

If a service allows only one read, where should we enforce that rule?

[Strands · Invocation limits](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#invocation-limits)

<!-- Enforce the budget at dispatch or in the service. Contrast with a limit on turns. -->
