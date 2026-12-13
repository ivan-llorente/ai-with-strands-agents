---
marp: true
paginate: true
---

# Is yesterday’s yes still valid?

Preserve the scope of consent across a pause.

<!-- The handover is complete but the lead closes the laptop during review. A queued task resumes with a different title. What exactly did the lead approve? -->

---

# Bind consent to request

An interrupt pauses execution and gives the host a request identifier. A response resumes that specific request. Bind the verified reviewer, proposal version and content to the pending record. Consume the record once. A changed proposal requires a new decision.

<!-- How does the SDK represent a pending interruption and what state is required to resume it? -->

---

# Consume once

| Case | Observed result |
|---|---|
| 1 | ACCEPT USED |
| 2 | REVIEW REVIEW |
| 3 | UNKNOWN UNKNOWN |

The first valid response changes state. The second must find that approval spent.

<!-- Start with pending request A1 for a lead to investigate. Validate the response ID, title and consent. Send the same response twice and count accepted operations. -->

---

# Review the decision

Two workers receive the reply simultaneously. What must be atomic in a shared store?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/interrupts/#hooks)

<!-- Use the SDK hook example to identify the interrupt ID and the response that resumes it. Compare with lesson 10’s blocking input. This exercise replays the host side of that exchange. It assumes a verified lead and a single worker. Production also needs durable, atomic consumption and target idempotency. -->
