---
marp: true
paginate: true
---

# Who decides the next step?

**Learning goal**

Explain which decisions belong to the model and which actions the host controls.

**Exercise outcome**

Annotate three runs and explain why each one stopped.

---

# The checkout incident

A teammate reports that checkout errors rose after a deployment.

Should the team roll back?

---

# What does the evidence tell us?

08:55     The team deployed a new version.

09:10     Checkout logged 42 errors in 1,000 requests.

09:15     The incident lead asks what caused the errors.

---

# Three ways to investigate

One model call summarizes the evidence you supply.

A workflow runs the checks you choose in advance.

An agent can select a follow-up check after seeing a result.

---

# The model requests a tool

The model asks for checkout metrics.

The host checks the request and runs the tool.

The tool returns 4.2%. The host adds it to the conversation.

---

# What if the metrics are missing?

With 4.2% errors, check deployment history.

With no reading, report that service health is unknown.

Which tool call disappears from the second run?

---

# Who can stop the loop?

The model can return a final answer.

The host can refuse a request or enforce a call limit.

Try a budget of one tool call. What can you still conclude?

---

# Write the incident handover

Report the rate and the deployment time.

Explain why the cause remains unknown.

Name one more observation that could change your decision.
