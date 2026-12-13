---
marp: true
paginate: true
---

# Can a perfectly formatted report be false?

Separate schema validity from factual accuracy.

<!-- Alex’s preferred bullet format works for people. The dashboard needs an exact number and source. A model returns 9.9 with a valid M1 label. Would parsing that response be enough to publish it? -->

---

# Validate structure

A schema constrains the shape and types of a response. Structured generation asks a model for that shape. Validation checks the candidate. A separate evidence check compares its content with the source of truth. Reject unknown fields here so unreviewed claims cannot reach the dashboard.

<!-- Which argument requests a structured response, and where must the application check its meaning? -->

---

# Verify against M1

| Case | Observed result |
|---|---|
| 1 | ACCEPT |
| 2 | EVIDENCE |
| 3 | SCHEMA |

A numeric 9.9 parses correctly but contradicts the measurement. A quoted number fails earlier.

<!-- Require exactly source and rate. Reject a string in place of a number. Only after schema validation compare the source and value to M1. Preserve distinct reasons for rejection. -->

---

# Review the decision

Would the same equality test work if the service reported a fraction instead of a percentage?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/agents/structured-output/#request-structured-output)

<!-- Take a live response from lesson 05 or a saved draft. Map it to the same fields before validation. Follow the structured output example to request your schema from a supported provider. Check the returned structured object before formatting. The offline exercise starts after generation. -->
