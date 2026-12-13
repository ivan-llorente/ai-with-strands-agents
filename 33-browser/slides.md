---
marp: true
paginate: true
---

# Which number did the customer see?

Choose between checking a rendered page and recomputing a value.

<!-- The policy checks passed, yet a screenshot still shows a healthy payments feed. Is the dashboard calculation wrong or is the incoming data actually zero? -->

---

# Recompute from counts

A browser observes the rendered user experience. A code interpreter can recompute a metric from a data file in an isolated session. Save the displayed text before recalculating independently. Compare the same service and time range. No observations means the denominator is unavailable.

<!-- Which managed tool can inspect a rendered page and which can execute a calculation on the underlying data? -->

---

# Compare representations

| Case | Observed result |
|---|---|
| 1 | payments unknown MISMATCH |
| 2 | inventory 0.0% MATCH |
| 3 | checkout 4.2% MATCH |

Missing telemetry and zero errors may look identical on a faulty dashboard.

<!-- Compare a captured dashboard label with an independent calculation. Handle a missing feed and an actual zero separately. Retain the mismatch as evidence for the patch reviewer. -->

---

# Review the decision

If the dashboard and raw file cover different minutes, can their disagreement prove a calculation defect?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-tool.html#browser-tool)

<!-- Open dashboard.html locally and compare each row with cases.json. For managed practice use a disposable training page reachable from AgentCore Browser and a synthetic data copy in Code Interpreter. Record the displayed text and calculated result separately. Stop both sessions. This local lab checks supplied captures without invoking either service. -->
