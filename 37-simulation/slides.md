---
marp: true
paginate: true
---

# What if the lead asks twice?

Recognize failures that emerge only over several turns.

<!-- The human and the grader agree on each reply. A slow tool still causes the lead to repeat “yes” before the first result arrives. How many operations are now in progress? -->

---

# Track the operation

A user simulator produces the next input. A tool simulator supplies an outcome or delay. An evaluator inspects the whole trajectory afterward. Reserve an operation while it is pending and distinguish a late reply from a new approval.

<!-- Which simulator should repeat the approval, and which one should delay the acknowledgement? -->

---

# Count dispatches

| Case | Observed result |
|---|---|
| 1 | 1 confirmed |
| 2 | 1 pending |
| 3 | 0 idle |

A timeout leaves the operation unresolved. A second dispatch could duplicate it.

<!-- Replay the ordered events for one proposal. Count dispatches and distinguish pending from confirmed. Ignore a response when no operation is pending. -->

---

# Review the decision

What if the second yes belongs to a different incident? Which field would you add to the event?

[Read the official section](https://strandsagents.com/docs/user-guide/evals-sdk/simulators/#user-simulation)

<!-- Use the ActorSimulator and ToolSimulator examples to sketch separate scripts. Hold the user sequence fixed and move the tool response. The lab replays exact events to make timing failures repeatable without model calls. -->
