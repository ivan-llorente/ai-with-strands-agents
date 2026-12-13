---
marp: true
paginate: true
---

# Which timestamp belongs to the chart?

Reconcile conflicting visual and structured sources.

<!-- Bea attaches a dashboard image to the review. The green badge reads 0%. The current feed says 4.2%. Before asking a model to reconcile them, identify the service and capture time on the image. -->

---

# Align observation times

Multimodal input combines content such as an image and text. Faithfulness means a claim follows from its source. A faithful description of an old chart can still mislead the current shift. Compare the same service, date and observation window before comparing values.

<!-- Which content carries the image, and what would a faithfulness evaluator check? -->

---

# Cite or hold

| Case | Observed result |
|---|---|
| 1 | OLD M1 4.2% |
| 2 | MATCH M1 4.2% |
| 3 | HOLD |

An older 0% can be accurate for its own window. A simultaneous disagreement needs investigation.

<!-- Inspect dashboard.svg and transcribe its labels. Treat cases.json as three manual transcriptions on the same UTC day. Compare each to checkout M1 at 09:10. Flag earlier captures as old and hold conflicts. Cite M1 when reporting its rate. -->

---

# Review the decision

How should your answer change if the capture has no timezone?

[Read the official section](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/multimodal_faithfulness_evaluator/#when-to-use)

<!-- Pass the image exported as PNG and the measurement as distinct inputs to a supported model using the invocation example. Ask for the two timestamps separately. Compare the transcription with yours before scoring the answer. The deterministic exercise begins after transcription. -->
