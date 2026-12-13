# 03 · Who decides the next step?

[Previous · Evidence for a language model](../02-evidence/README.md) · [Agent loop slides](../slides/03-agent-loop.pdf) · [Framework, SDK and harness slides](../slides/03-framework-sdk-harness.pdf)

The handover now has a checked measurement. The incident lead also wants to know what changed before the errors were reported. The deployment log you saw in orientation is still missing from the prompt.

So far, you’ve chosen every record yourself. This is the first time we’ll consider letting a model choose what to look up next. We’ll use a simulation to see which decisions the application must still control.

## Learning goal

Read a sequence of events and tell which action the model requested, which action the application ran and why it stopped.

## What you will learn

- Distinguish a single model call, a fixed workflow and a model-driven loop.
- Trace a tool request from the model through the host to the result.
- Recognize the difference between a final answer and a forced stop.

> [!TIP]
> In this section we’ll introduce an **agent** for the first time. Think back to the missing deployment time. Who should decide to look it up? We’ll trace that choice on paper, meet the Strands `Agent` class, then use a scripted simulation to see exactly what the host does.

## Exercise outcome

Annotate three simulated runs. Mark each tool request, each execution and the reason the run ended.

## From a prompt to a tool request

In the previous exercise, the prompt contained a measurement but lacked deployment history. A **tool** is a callable operation that can retrieve that missing record. A **host** is the program that receives and checks the request. The **agent loop** repeats the exchange until the model answers or the host stops it.

At 09:15 someone asks, “Checkout errors are up. Should we roll back?” You have a metrics tool and a deployment log. Before writing any code, decide which question to ask first. Would your second question change if the metrics service were offline?

## Three designs for the same problem

**One model call.** You paste both records into a prompt and ask for a handover. The model may phrase its response differently each time. That variation tells us nothing about who chose the evidence. You did.

**A workflow.** Your program fetches metrics, fetches deployments and asks a model for a summary. You could add conditional branches. The code still specifies the possible routes and the rule for choosing each one.

**A model-driven agent.** You supply a goal and describe available tools. The model can ask for metrics, examine the result and decide whether deployment history would help. The surrounding software checks each request and decides whether to execute it. A workflow can delegate one step to an agent.

For this course, an agent is a system in which a model can choose the next step toward a goal using the evidence available so far. Persistent memory is optional. A single turn can finish without a tool call.

## Read the trace

Open the official [Strands agent loop guide](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#how-the-loop-works). Locate the transition from a tool result back to the model. In the diagram below, find the arrow that carries the checkout metrics (M1) across that boundary.

```mermaid
sequenceDiagram
    participant U as Incident lead
    participant H as Host
    participant M as Model
    participant T as Tools
    U->>H: Should we roll back?
    H->>M: Goal and available tools
    M-->>H: Request checkout metrics
    H->>T: Read metrics
    T-->>H: 4.2% errors (M1)
    H->>M: Add the checkout metrics (M1) to the conversation
    M-->>H: Request deployment history
    alt Tool budget remains
        H->>T: Read deployments
        T-->>H: Release at 08:55 UTC (D1)
        H->>M: Add the deployment log (D1) to the conversation
        M-->>H: Investigate, cause unknown
        H-->>U: Report both observations
    else Budget exhausted
        H-->>U: Stop before reading the deployment log (D1)
    end
```

| Step | Actor | Event |
|---|---|---|
| 1 | User | Asks whether to roll back checkout. |
| 2 | Model | Requests checkout metrics. |
| 3 | Host | Checks access and runs the metrics tool. |
| 4 | Tool | Reports 42 errors in 1,000 requests at 09:10 UTC (M1). |
| 5 | Model | Requests the deployment history. |
| 6 | Host | Runs the authorized lookup and appends the result, a deployment at 08:55 UTC (D1). |
| 7 | Model | Reports the error rate and recommends investigating the cause. |

The tool computes 42 / 1,000 × 100 = 4.2%. Runbook R1 sets an investigation threshold above 2%. A deployment happened before the reading. To test whether the release contributed, compare errors across versions over the same time window. A rollback still needs approval from an incident lead.

## What does the harness do?

**Pause for the [six-slide walkthrough](../slides/03-framework-sdk-harness.pdf).** Imagine replacing our scripted chooser with a model. Someone still needs to keep the messages, execute tools and decide when to stop. Those jobs make up the harness.

| Term | Question it answers | Official section to inspect |
|---|---|---|
| Framework | How do we structure the application and which jobs does the framework take on? | [Compare loop controls across frameworks](https://strandsagents.com/docs/user-guide/migrate/choosing-an-agent-foundation/#what-each-option-gives-you) |
| SDK | Which classes and functions can we import to implement that design? | [Python Agent](https://strandsagents.com/docs/user-guide/sdk/quickstart/python/#run-your-first-agent) or [TypeScript Agent](https://strandsagents.com/docs/user-guide/sdk/quickstart/typescript/#run-your-first-agent) |
| Harness | What software actually coordinates the model, tools and context during execution? | [Agent = model + harness](https://strandsagents.com/docs/learning/how-agents-really-work/#agent--model--harness) |

These terms overlap. A framework can provide a harness through its SDK. Compare [Strands Harness and the Harness SDK](https://strandsagents.com/docs/user-guide/sdk/quickstart/overview/#strands-harness-or-the-strands-harness-sdk). Then inspect [the preassembled agent’s defaults](https://strandsagents.com/docs/user-guide/harness/quickstart/#the-agent-you-get). Would a read-only incident assistant need all those tools?

Consider the following illustration in Python. It requires the SDK and a configured model provider. A real invocation may incur charges. Use the offline lab below for this session.

```python
from strands import Agent

agent = Agent()
agent("Summarize this observation in one sentence. Checkout reported 4.2% errors.")
```

- **[Who keeps the history?](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#messages-and-conversation-history)** The agent object holds conversation messages during the session. A new process needs an explicit way to restore them. Context management determines what actually reaches the model.
- **[Who runs the loop?](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#tool-execution)** The SDK coordinates model calls and tool results. The model can request a tool. Execution belongs to the host or a connected service.
- **[Who stops it?](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#stop-reasons)** A final model response normally ends the turn. Application limits, cancellation and errors can also end a run. In our lab the host explicitly limits tool calls.

A limit on tool calls alone cannot bound the duration of a slow request. In a deployed service, also set timeouts and handle cancellation.

**Find the real API.** Open the [Python quickstart](https://strandsagents.com/docs/user-guide/sdk/quickstart/python/#run-your-first-agent) or [TypeScript quickstart](https://strandsagents.com/docs/user-guide/sdk/quickstart/typescript/#run-your-first-agent). Identify the line that creates an agent and the line that sends a request. Read only for now. The local lab uses neither credentials nor paid inference.

## Try it

[Run the lab](lab.md). Predict which rows disappear when the checkout metrics (M1) are unavailable. Then explain whether a confident answer could compensate for missing evidence.

<details>
<summary>Worked example · trace a missing reading</summary>

In the original simulation, the metrics tool runs once and returns unknown. The chooser ends the turn without requesting deployment history. A real model could choose another path. Compare the [lab solution](lab.md#working-solution) after trying the extension.

</details>

## Completion checklist

- [ ] I can say who selects the next lookup in each design.
- [ ] I can identify the actor that requested the measurement and the actor that calculated it.
- [ ] I can explain why the limited run has two requests but only one result.

Bring the three annotated traces from the lab to lesson 04. You will place the host, model and tools on an architecture diagram.

[Continue after the lab · Strands and AgentCore](../04-architecture/README.md)
