---
marp: true
paginate: true
---

# Can a different team own the reviewer?

Define a contract between independently hosted agents.

<!-- The reviewer now runs in a separate service. The handover waits for task A, but the reply belongs to a previous task B. A network success alone could attach the wrong decision. -->

---

# Correlate completion

Agent-to-Agent (A2A) lets an agent advertise capabilities through an agent card and exchange messages or tasks with other agents. A task may outlive its request. Check the returned task ID and terminal state before consuming a result. A tool lookup and a delegated task have different lifecycles.

<!-- Where does the client find a remote agent and which response represents completed work? -->

---

# Accept or hold

| Case | Observed result |
|---|---|
| 1 | ACCEPT A |
| 2 | HOLD mismatch |
| 3 | HOLD unavailable |

A completed answer for a different task cannot release this handover.

<!-- Send a JSON review request to a second local process. Accept only a matching completed task. Keep the report on hold for an unavailable worker or unrelated reply. -->

---

# Review the decision

When is polling an existing task safer than submitting a new one?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agent-to-agent/#what-is-agent-to-agent-a2a)

<!-- The subprocess is a contract test using simplified JSON, not an A2A server. Use the remote-agent example to locate the card and task response. For the AWS extension deploy the sample A2A server on Runtime, compare a normal task with an unavailable endpoint, then remove the training runtime. -->
