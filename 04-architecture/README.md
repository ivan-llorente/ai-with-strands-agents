# 04 · Where do Strands and AgentCore fit?

[Previous · The agent loop](../03-agent-loop/README.md)

The team wants engineers on different shifts to use the same assistant. The simulation showed how a request for checkout metrics travels through a program on your laptop. What changes when that program runs on AWS?

We’ll map where the code runs, where the model makes a decision and where the team can restrict access to incident records.

## Learning goal

Identify where a model chooses a tool, where code runs it and where the application checks permission. Use that map to diagnose a failed request.

## What you will learn

- Distinguish the Strands application, the Bedrock model and AgentCore Runtime.
- Follow a measurement from a tool back to the model.
- Identify where permissions apply.

> [!TIP]
> In this section we’ll move the application from a laptop to AWS. Start with the three traces you saved. Circle the part that chose a tool and underline the part that ran it. Keep those responsibilities visible as you draw the new architecture.

## Exercise outcome

Draw the same incident assistant on a laptop and on AWS. Label the path of a measurement and the point where access is checked.

## Replace one part at a time

In lesson 03, the function `choose` followed fixed rules. A model could instead receive the conversation and descriptions of available tools, then request the next lookup. **Amazon Bedrock** is an AWS service through which an application can call foundation models. A model call by itself does not host the rest of the application.

Revisit [how to choose a Strands starting point](https://strandsagents.com/docs/user-guide/sdk/quickstart/overview/#strands-harness-or-the-strands-harness-sdk). **Strands Agents** provides software for building the application. Its Harness SDK lets developers assemble the loop and define tools. The preassembled Strands Harness supplies a configured starting point. The validated function from lesson 02 could become part of a metrics tool.

**Amazon Bedrock AgentCore** supplies cloud services for operating agents. AgentCore Runtime can host the application you wrote. AgentCore Harness is a separate option where AWS manages the loop. The diagram follows the Runtime option.

```mermaid
flowchart TD
    U["Incident lead"] -->|Question| H
    subgraph R["AgentCore Runtime"]
        H["Incident application with Strands"]
    end
    H -->|Messages and tool descriptions| M["Model on Amazon Bedrock"]
    M -->|Tool request or answer| H
    H -->|Metrics lookup| G["AgentCore Gateway"]
    G -->|Allowed request| T["Metrics service"]
    T -->|Checkout metrics M1| G
    G -->|Tool result| H
    H -->|Handover| U
```

Follow the checkout metrics (M1) back to the application. The metrics service calculates the rate. The Strands application sends that observation to the model on the next turn.

Read the [AgentCore Runtime hosting guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html#runtime-agent-runtime) and locate the part of your drawing that you would deploy. In the [AgentCore service overview](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html#core-services-in-agentcore), compare Runtime and Harness. Which option keeps your own loop in charge?

## Workshop · A second team joins

Before drawing, read [Runtime sessions](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html#runtime-sessions-overview). What belongs to one incident, and what must survive across sessions? Draw the diagram twice. In the first version run the application on a laptop. In the second, move it to Runtime. Keep the same model and measurements. Add the following requirements one at a time.

| Requirement | Design decision |
|---|---|
| The next shift needs to resume an investigation. | Use Memory with separate user and incident identifiers. Define who may read each record. |
| A viewer can read metrics but cannot approve changes. | Use Identity for credentials and Policy for calls through Gateway. Check permissions on any direct path too. |
| An engineer needs to investigate a wrong answer. | Use Observability to trace the lookup and Evaluations to check that the response cites the checkout metrics (M1). |

**Failure drill.** Draw a direct connection from the application to a tool that bypasses Gateway. Which rule still protects it?

**Exit check.** Explain why moving the application to Runtime does not change the calculation of 4.2%. Then identify what would change if AWS managed the loop as well.

Consult [AgentCore Policy](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html#policy-features) and find the point at which a tool request is evaluated. Mark that point on your drawing.

<details>
<summary>Worked example · compare the two deployments and the bypass</summary>

```mermaid
flowchart TB
    L["Laptop · Strands loop"] -->|Inference| B["Bedrock model"]
    L -->|Local call| T["Local metrics function"]
    R["Runtime · Strands loop"] -->|Inference| B
    R -->|Tool request| G["Gateway · Policy check"]
    G -->|Allowed| S["Metrics service"]
    R -.->|Direct path to review| S
```

On the laptop, the function returns the checkout metrics (M1) to the local loop. On AWS, the metrics service returns the same measurement through Gateway to the hosted loop. The formula stays the same. In both cases the loop supplies the observation to the model on the next turn.

The dotted path skips Gateway. Remove direct access or enforce equivalent authorization at the service. In a managed Harness design, AWS coordinates the loop. The team still defines the tools, evidence requirements and access rules.

</details>

## Completion checklist

- [ ] My diagrams show where the loop executes and where model inference happens.
- [ ] I can trace the checkout metrics (M1) through the application and identify who calculates the rate.
- [ ] I can mark a path that bypasses Gateway and explain how to restrict it.

Keep both diagrams. In the next lab, use them to identify which data leaves the application when it requests a handover.

[Next · Validate a Bedrock response](../05-bedrock/README.md)
