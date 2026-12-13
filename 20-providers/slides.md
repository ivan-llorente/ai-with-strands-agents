---
marp: true
paginate: true
---

# Can we switch models without changing the report?

Recognize which behavior depends on the provider.

<!-- The dashboard now rejects invented readings. Procurement asks whether another model can generate the same handover. The second provider uses a different response envelope and may lack tool support. -->

---

# Check required features

A provider adapter translates between the SDK and a model service. A capability is a feature the selected provider and model actually support. Separate capability negotiation from validation. A valid JSON body can still be an incomplete response if the provider stopped early.

<!-- Where would you check whether your chosen model can stream or use tools? -->

---

# Normalize evidence

| Case | Observed result |
|---|---|
| 1 | MATCH |
| 2 | UNSUPPORTED |
| 3 | INCOMPLETE |

A missing field cannot be repaired by silently choosing a default rate.

<!-- Normalize two fictional provider envelopes to the M1 contract. Reject unsupported tool requests before accepting a candidate. Compare both values and completion flags. -->

---

# Review the decision

If one provider truncates a valid-looking JSON object, which signal should prevent publication?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/model-providers/#provider-capabilities)

<!-- Pick two real rows from the provider table. Record the model IDs, region and supported options. Keep the lesson 19 schema and prompt fixed. Compare saved results or run only approved providers. The A and B fixtures illustrate translation without asserting a real provider’s capabilities. -->
