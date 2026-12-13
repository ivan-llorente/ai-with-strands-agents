---
marp: true
paginate: true
---

# Did the write survive the crash?

Decide what to restore after a failure and what to remember for later.

<!-- The archived result is back. The lead approves an investigation ticket and a worker crashes before saving the reply. A checkpoint says the call was pending. Does that prove the ticket was never created? -->

---

# Check target receipt

A checkpoint restores progress within a task. Long-term memory carries facts across tasks. Neither guarantees exactly one write. Reconcile a stable operation ID with the target’s durable record before retrying. When the target cannot confirm its state, hold the request.

<!-- Which state resumes a particular conversation and which state follows a user? -->

---

# Reuse or pause

| Case | Observed result |
|---|---|
| 1 | REUSE T-1 |
| 2 | CREATE T-1 |
| 3 | HOLD |

No reply from the target is weaker evidence than confirmation that no ticket exists.

<!-- Serialize and reload a checkpoint. Look up its operation in the target snapshot. Distinguish an existing receipt, a confirmed absence with valid approval and an unavailable ledger. -->

---

# Review the decision

If the target created the ticket after the check but before retry, what operation must it implement atomically?

[Read the official section](https://strandsagents.com/docs/user-guide/harness/configure/checkpoints-and-memory/#checkpoints-resume-one-conversation)

<!-- Compare the restored operation with the replay in lesson 10. Run a second process against the saved target fixture. In a production implementation use an atomic conditional write keyed by the operation ID. The JSON round trip models recovery without crash durability or locking. -->
