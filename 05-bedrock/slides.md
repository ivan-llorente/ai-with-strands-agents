---
marp: true
paginate: true
---

# Would you send this report?

Learn to test a generated claim against its source.

**Prediction** · We sent only M1. The draft cites M1 and D1. Does valid JSON make it safe to send?

<!-- Let everyone vote. Ask what could be checked without another model. -->

---

# Follow one message

**Input** · A user message contains an instruction and the evidence.

**Output** · The response carries content, a stop reason and token usage.

Find the field that tells you whether generation finished in the [Converse response](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#API_runtime_Converse_ResponseElements).

<!-- Separate a successful HTTP request from a complete answer. -->

---

# A real ID can carry a false value

| | Source | Draft |
|---|---|---|
| M1 | 4.2% | 9.9% |
| D1 | absent | 08:55 UTC |

A syntax check passes. A source comparison catches both errors.

<!-- Have someone fix just the value. Does the draft pass now? -->

---

# What would you automate?

Tomorrow the report is about inventory. Which checks survive the change?

Design one test for a missing source and one for a wrong quantity.

<!-- Transfer the ID and value comparison. Discuss when a template alone is enough. -->
