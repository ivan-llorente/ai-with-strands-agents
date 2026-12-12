---
marp: true
paginate: true
---

# Which policy can we quote?

Learn to separate a search failure from an unsupported answer.

A shopper asks about returning unopened headphones. Search finds a 30-day rule and a 14-day rule.

**Predict** what you need to verify before answering.

<!-- Ask the room to name the two missing metadata fields. -->

---

# Check eligibility before relevance

| Source | Audience | Status |
|---|---|---|
| R1 · 30 days | Public | Retired |
| S1 · Exceptions | Staff | Active |
| R2 · 14 days | Public | Active |

Which passage may reach a customer-facing model?

<!-- R2 alone survives both checks. -->

---

# Change only the wording

“Can I return unopened headphones?” retrieves R2.

“Can I send back unopened headphones?” retrieves nothing.

Where did the second request fail?

[AWS · Retrieval and generation](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html#kb-how-it-works)

<!-- The model never ran. Add a paraphrase test before changing the prompt. -->

---

# A citation can still mislead

R2 covers unopened items. The shopper says the box is open.

A draft says “Yes, you qualify” and cites R2.

Which words in R2 support that promise? What should the customer hear instead?

<!-- Ask for an explicit statement of uncertainty and human review. -->
