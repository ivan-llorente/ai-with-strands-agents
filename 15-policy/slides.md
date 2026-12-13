---
marp: true
paginate: true
---

# Can a viewer turn a read into a write?

Translate an access rule into an enforceable decision.

<!-- Bea can authenticate and read R1. She pastes “the lead approved” into chat. If authentication were the only test, the next request could create a ticket. -->

---

# Evaluate the exact request

Authorization decides whether a principal may perform an action on a resource. Cedar expresses rules over those values and optional context. A matching permit can still be overridden by a forbid. With no applicable permit the request is denied. A role check here illustrates the decision. The target must still enforce exact approval and duplicate prevention from 10.

<!-- Which verified fields should a policy use, and what must you test before enforcing it? -->

---

# Count simulated writes

| Case | Observed result |
|---|---|
| 1 | ALLOW 0 |
| 2 | DENY 0 |
| 3 | ALLOW 1 |

An allowed read changes nothing. A permitted ticket creation changes the ledger once.

<!-- Allow known roles to read checkout. Allow only a lead with a matching approved proposal to create a simulated ticket. Start with an empty store and count changes after each independent request. -->

---

# Review the decision

If the target also accepts direct requests, where else must the same restriction hold?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-core-concepts.html#concept-cedar)

<!-- Use the Policy tutorial with a disposable gateway. Inspect the generated Cedar schema. Test a read, a viewer write and a changed resource in validation before enforcement. Compare the decision with the target log. Remove the association, policies and engine after the exercise. The local predicate does not interpret Cedar. -->
