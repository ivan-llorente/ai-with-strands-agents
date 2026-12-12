---
marp: true
paginate: true
---

# Would you create this ticket?

Learn to decide whether an action is permitted and whether it already happened.

The handover says “Lead approved.” A viewer asks the assistant to submit.

**Predict** what the application should do.

<!-- Require trusted identity. A remembered sentence is evidence of text only. -->

---

# Approve one exact proposal

**Preview** · Investigate checkout M1 under R1

**Requested action** · Different action

The lead answered yes. Does that decision cover the second title?

[Strands · Before-tool hooks](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/#registering-individual-hook-callbacks)

<!-- Run --lead --changed and type yes. Ask which comparison failed. -->

---

# Two accepted calls, one ticket

| Request | Action | Result |
|---|---|---|
| First | Create and store | T-1 |
| Second | Reuse the stored result | T-1 |

Count creations separately from attempts.

[AWS · Idempotency implementation](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_prevent_interaction_failure_idempotent.html#implementation-steps)

<!-- Ask what would happen if the operation key changed on every retry. -->

---

# What survives a restart?

The server created the ticket before the connection dropped. A different worker receives the retry.

Where must the approval and operation record live for the decision to hold?

<!-- Discuss durable storage, atomic checks, expiry and downstream idempotency. -->
