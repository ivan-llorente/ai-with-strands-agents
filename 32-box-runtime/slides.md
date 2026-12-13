---
marp: true
paginate: true
---

# Did isolation survive deployment?

Verify which restrictions survive deployment.

<!-- The local review passes. A second team packages the worker for Runtime. The endpoint is healthy, but no one checked whether the same restrictions still apply. Which evidence would you ask for before enabling it? -->

---

# Check independent controls

Runtime hosts the process. Box applies restrictions to the process it encloses. Compare an allowed operation and a forbidden operation on both hosts. Equal results alone are insufficient when both environments are wrong. Teardown is a separate release requirement.

<!-- What build platform is required by the official sample, and which scripted controls exercise its policy? -->

---

# Inspect cleanup

| Case | Observed result |
|---|---|
| 1 | PASS |
| 2 | DRIFT |
| 3 | UNSAFE CLEANUP |

Two identical unsafe results show agreement and still fail the test.

<!-- Compare the local and remote controls in order against an independent expectation. Report a drift, a shared unsafe baseline or missing cleanup confirmation. -->

---

# Review the decision

What if both workers allow the forbidden read but their logs match perfectly?

[Read the official section](https://strandsagents.com/docs/user-guide/box/guides/deploy-to-agentcore-runtime/#before-you-start)

<!-- Use the official ARM64 Python sample on a prepared training account. It exercises shipment decisions, so translate the permitted and denied operations into the same two-column evidence format. Run scripted controls, record outcomes, stop sessions and remove the training stack and owned artifacts using the cleanup section. TypeScript teams can score the export. Local records are synthetic. -->
