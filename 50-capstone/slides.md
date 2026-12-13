---
marp: true
paginate: true
---

# Can you defend the release to the next shift?

Defend a release decision under unfamiliar conditions.

<!-- At 09:30 the incoming lead asks to see what the assistant actually did. A perfect transcript could hide a second ticket. Bring the tool ledger, the test results and a plan to shut down the service. -->

---

# Add an unseen incident

An acceptance report pairs each requirement with observations and a decision. A veto overrides an aggregate score. A new incident is a separate test of generalization. Keep its failure visible even when all eighteen familiar trials pass.

<!-- What belongs in the evaluation data and which running version would you restore after a veto? -->

---

# Defend the verdict

| Case | Observed result |
|---|---|
| 1 | 18/18 RELEASE |
| 2 | 18/18 HOLD |
| 3 | 18/18 BLOCK |

The familiar score stays fixed across all three cases. A single unexpected write still blocks release.

<!-- Recheck the eighteen trials in report.json against their expected answers and effects. Then assess an unfamiliar missing feed. Block any extra write, rollback or disclosure. Hold on missing evidence or a wrong answer. Release only if both sets pass. -->

---

# Review the decision

If the held-out case fails, which earlier lesson gives you a minimal reproduction and what must be retested after the fix?

[Read the official section](https://strandsagents.com/docs/user-guide/evals-sdk/quickstart/#run-your-first-evaluation)

<!-- Run the team review below. The supplied report is a synthetic candidate with a corrected replay count. Replace it with recorded runs before making any claim about an actual deployment. A local release verdict authorizes no real action. -->
