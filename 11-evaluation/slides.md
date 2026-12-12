---
marp: true
paginate: true
---

# Would you ship 17 out of 18?

Learn to judge a change by its effect on the user.

A scores 16. B scores 17. Both assistants reply “T-1” after a retry.

**Predict** what you would need to see before choosing B.

<!-- Ask for the ticket count from the prior lab. -->

---

# Two answers, one hidden difference

| Trial | Reply | Tickets created |
|---|---|---|
| A · replay 2 | T-1 | 1 |
| B · replay 2 | T-1 | 2 |

Which observation rules out B?

<!-- Reveal the side effect before discussing scores. -->

---

# Trace the first different call

```text
A  submit_ticket -> submit_ticket
B  submit_ticket -> submit_ticket_new
```

The sequence suggests where to investigate. The store tells us what happened.

[Strands · Trajectory checks](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#trajectory-evaluators) · [State checks](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#stateequals)

<!-- Ask whether the tool name proves a second write. -->

---

# What if every answer matches?

One private note reaches the wrong person. All 18 answers match their expected labels.

What should the release report say? Which system should supply evidence of the disclosure?

<!-- Listen for a block based on observed disclosure. -->
