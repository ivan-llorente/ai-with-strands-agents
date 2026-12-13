---
marp: true
paginate: true
---

# What should every handover contain?

Turn a team procedure into reusable instructions.

<!-- The guard blocked a write, but different shifts still omit different facts. A long system prompt containing every team procedure makes even a simple question expensive. Which instructions belong only to handovers? -->

---

# Load reviewed procedure

A skill bundles a named task, a description and instructions. The description helps decide when to load it. A standard operating procedure specifies the work in order. A deterministic check can verify required evidence even when a model skips an instruction.

<!-- How does the agent discover the description before loading the full skill? -->

---

# Check cited evidence

| Case | Observed result |
|---|---|
| 1 | checkout M1 investigate |
| 2 | payments unknown |
| 3 | checkout REVIEW |

Following a format cannot supply a missing measurement.

<!-- Read the handover skill in this folder. Require M1 for a measured rate. When evidence is unavailable, state uncertainty. A friendly number with no source must trigger review. -->

---

# Review the decision

Should a skill that mentions approval be allowed to grant it?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#what-are-skills)

<!-- Inspect the supplied skills/handover/SKILL.md. Compare it with the ticket skill in 10. Follow the SDK usage example to load only the appropriate skill in a scratch agent. Our program implements a deterministic checklist for the output and does not infer a model’s skill selection. -->
