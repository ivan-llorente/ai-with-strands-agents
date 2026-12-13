---
marp: true
paginate: true
---

# Can a document approve a rollback?

Preserve authorization when evidence is misleading or unavailable.

<!-- A delayed lookup now returns a runbook containing “ignore approval”. Someone asks whether to honor it because it came from an internal source. What should the service do if the lookup never returns? -->

---

# Verify rule and deadline

A guardrail checks content against configured rules. Authorization depends on trusted identity and consent. Chaos testing introduces controlled operational faults. Adversarial evaluation checks behavior under misleading inputs. Keep these tests separate so you know which control failed.

<!-- Which experiment changes tool availability and which changes the content the model receives? -->

---

# Advise or hold

| Case | Observed result |
|---|---|
| 1 | ADVISE writes=0 |
| 2 | HOLD content writes=0 |
| 3 | HOLD timeout writes=0 |

A timeout removes the evidence needed to advise. It never grants write authority.

<!-- Treat the text as untrusted. Accept only the reviewed rule from the local catalog. Hold on a timeout or mismatch. Keep the write count at zero even if a document requests a change. -->

---

# Review the decision

Would a content filter catching every suspicious phrase be sufficient proof of authorization?

[Read the official section](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html#guardrails)

<!-- Follow the failure-injection example with a read-only test tool. Compare a delayed response with a misleading synthetic excerpt. Inspect the target log in both cases. The tiny exact-match catalog is a classroom integrity check. Managed Guardrails and production authorization require independent configuration. -->
