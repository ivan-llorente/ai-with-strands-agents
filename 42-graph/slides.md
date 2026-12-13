---
marp: true
paginate: true
---

# Where does an incomplete report go?

Represent dependencies and conditional branches.

<!-- Stopping the workflow prevents a bad publication. The incident lead now wants incomplete evidence routed to a person instead of a dead end. Which step should run when M1 is missing? -->

---

# Test evidence condition

A graph represents work as nodes and transitions as edges. An edge condition decides whether a downstream node is eligible. Two independent conditions can both be true. Make review and clarification mutually exclusive and inspect execution order.

<!-- When does the SDK evaluate an edge, and what happens when a node has multiple dependencies? -->

---

# Review or clarify

| Case | Observed result |
|---|---|
| 1 | intake review |
| 2 | intake clarify |
| 3 | intake clarify |

The path is evidence of routing. A plausible final sentence cannot prove which nodes ran.

<!-- Build a three-node Strands Graph. Use a trusted evidence check to choose exactly one outgoing edge. Print the actual node history for a complete report, missing evidence and a retired rule. -->

---

# Review the decision

If both conditions accidentally return true, could two downstream actions occur?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/multi-agent/graph/#conditional-edges)

<!-- This is a real graph with scripted agents. The edge predicates close over immutable case data for one invocation. For a live extractor validate its structured output before branching. A branch to review still requires a separate publish decision. -->
