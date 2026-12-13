---
marp: true
paginate: true
---

# Which tools did we just give the agent?

Choose between a preconfigured agent and explicit assembly.

<!-- After adding approval logic the team wants a shorter setup. A preassembled agent saves configuration work, but a new tool could silently expand the review scope. Can we tell which capabilities are present before the first prompt? -->

---

# Inspect harness tools

The Harness SDK provides the agent loop and building blocks. Strands Harness composes an SDK Agent with defaults for context, tools and persistence. Inspect the returned agent. Restrict its built-in tools explicitly and examine the actual registry. AgentCore Harness is a separate AWS-managed option.

<!-- Which factory option selects built-in tools and what type does the factory return? -->

---

# Compare with allowlist

| Case | Observed result |
|---|---|
| 1 | SDK 0 HARNESS 0 OK |
| 2 | SDK 0 HARNESS 1 REVIEW |
| 3 | SDK 0 HARNESS 1 OK |

Count and identity answer different questions. One unexpected tool still warrants review.

<!-- Build one bare agent and one configured harness. Inspect registration of the read tool without executing it. Compare the full lists on standard error. Disable persistent features so each run starts clean. -->

---

# Review the decision

If both versions register read, does that prove they enforce the same workspace boundary?

[Read the official section](https://strandsagents.com/docs/user-guide/harness/composing-with-sdk/#the-composition-model)

<!-- These are real SDK and Harness objects. The lab checks only the named capability. Automatic context management can add helper tools and the two SDKs may initialize them at different times. Before any paid inference, compare the policy for the requested tool with the actual registry. -->
