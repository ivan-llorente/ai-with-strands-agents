---
marp: true
paginate: true
---

# Is the assistant ready?

Learn to test an agent independently of where it runs.

The dashboard sees a healthy server. The incident lead still has no reading.

**Predict** which request would expose the problem.

<!-- Keep the write path out of the deployment. -->

---

# Ask two different questions

| Request | Evidence |
|---|---|
| GET /ping | The server reports readiness |
| POST /invocations | The agent handles this input |

Rename the agent file. Which request still works in our lab?

[AWS · Health](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html#ping-endpoint) · [Invocation](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html#invocations-endpoint)

<!-- Have a pair demonstrate 200 and 502. -->

---

# A missing reading can be valid

| Input | HTTP | Result |
|---|---|---|
| checkout | 200 | 4.2% M1 |
| catalog | 200 | unknown |
| invalid | 400 | rejected |

Why would showing 0% for catalog mislead the incident lead?

<!-- Tie the result back to the payments case. -->

---

# Same input, different host

Compare checkout on the laptop, in the container and in a new Runtime session.

If local checks pass and AWS denies access, what evidence would you collect before changing the prompt?

<!-- Check the caller identity, region and runtime ARN. -->
