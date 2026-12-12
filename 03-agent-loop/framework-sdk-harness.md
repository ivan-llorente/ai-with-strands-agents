---
marp: true
paginate: true
---

# Who runs the agent loop?

Our checkout assistant asked for deployment history. Its tool budget is empty.

**Predict** what happens next. Which line in the trace would prove that the lookup ran?

By the end, you’ll be able to explain the roles of a framework, an SDK and a harness using this decision.

<!-- Ask for a show of hands before showing the log. Allow one minute. -->

---

# A request can end without a result

```text
REQUEST metrics
RESULT unknown
REQUEST deployments
STOP tool budget reached
```

The chooser requested deployment history. The host checked the budget and stopped before running the tool.

**Find the evidence.** Which result is missing?

[Strands · Tool execution](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#tool-execution)

<!-- This trace comes from the modified offline exercise. Ask learners to find the budget check in run(). -->

---

# A framework organizes the application

Our program needs a place to register tools, keep messages and control retries.

A framework provides a structure for connecting these pieces. With a custom loop, our team decides how to implement each step.

**Try it.** Pick the “Loop controls” row. Which responsibilities would our team own if we wrote the loop ourselves?

[Strands · What each option gives you](https://strandsagents.com/docs/user-guide/migrate/choosing-an-agent-foundation/#what-each-option-gives-you)

<!-- Ask what would happen if the team forgot to limit repeated calls. -->

---

# An SDK gives us code to use

A software development kit packages the classes and functions developers use to build an application.

```python
from strands import Agent
agent = Agent()
```

The import makes the class available. The next line creates an instance. We have yet to send a question.

**Find the call** that sends the first message in [Python](https://strandsagents.com/docs/user-guide/sdk/quickstart/python/#run-your-first-agent) or [TypeScript](https://strandsagents.com/docs/user-guide/sdk/quickstart/typescript/#run-your-first-agent).

<!-- Read the examples only. Model requests require provider setup and may cost money. -->

---

# The harness coordinates each turn

The harness supplies context to the model, handles tool requests and feeds observations back into the conversation.

In our simulation, `run()` plays this role. It can stop a request even when `choose()` asks to continue.

A framework can supply a harness through its SDK. The three terms describe different aspects of the same application.

[Strands · Model and harness](https://strandsagents.com/docs/learning/how-agents-really-work/#agent--model--harness)

<!-- Ask learners to point to the exact line that would execute the second tool. -->

---

# What changes when we move to AWS?

**Case A** · The team deploys its own Strands application to AgentCore Runtime.

**Case B** · The team configures AgentCore Harness to manage the loop.

For each case, identify who operates the loop and who decides which tools the assistant may use.

[Strands · Choose a starting point](https://strandsagents.com/docs/user-guide/sdk/quickstart/overview/#strands-harness-or-the-strands-harness-sdk) · [AWS · Core services](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html#core-services-in-agentcore)

<!-- A runs the team's loop on managed infrastructure. B uses the AWS-managed loop. In both, the team specifies capabilities and enforces access rules. Strands Harness and AgentCore Harness are separate products. -->
