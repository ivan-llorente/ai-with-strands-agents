---
marp: true
paginate: true
---

# Which instruction fell out of view?

Recognize when trimming or summarizing history changes a decision.

<!-- The assistant remembers how to investigate. After a dozen dashboard updates it stops mentioning lead approval. Can a rule still exist in storage while being absent from the model request? -->

---

# Trim or summarize

The context window bounds the input the model can use in one request. A sliding window keeps recent messages. A summary compresses earlier information but can omit a condition. A pinned rule must come from a trusted source. Neither history strategy replaces authorization at the target.

<!-- When will the context manager reduce history and how does it estimate remaining space? -->

---

# Recover approval condition

| Case | Observed result |
|---|---|
| 1 | window 0 summary 1 |
| 2 | window 0 summary 0 |
| 3 | window 1 summary 0 |

A summary helps only when it preserves the condition that limits the action.

<!-- Keep the last two messages, then compare with a trusted summary plus the latest message. Look for the full approval condition in each representation. Change only the summary to demonstrate lossy compression. -->

---

# Review the decision

If a user writes the same words as a policy, what provenance check is still necessary?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/context-management/built-in-modes/#automatic-context-management)

<!-- The two-message limit is a teaching stand-in for a token budget. Compare the automatic and agentic strategies in the SDK guide. Inspect the actual messages handed to a provider in a controlled trace. Report whether the rule is visible separately from whether the tool enforces it. -->
