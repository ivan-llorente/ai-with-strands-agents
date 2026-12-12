# 04 · Where do Strands and AgentCore fit?

[Previous · The agent loop](../03-agent-loop/README.md)

**Goal.** Draw a path from a question to a verified observation. Identify where the code runs, where the model runs and where permissions apply.

## Replace one part at a time

In lesson 03, the function `choose` followed fixed rules. A model could instead receive the conversation and descriptions of available tools, then request the next lookup. **Amazon Bedrock** is an AWS service through which an application can call foundation models. A model call by itself does not host the rest of the application.

**Strands Agents** provides software for building the application. Its Harness SDK lets developers assemble the loop and define tools. The preassembled Strands Harness supplies a configured starting point. The validated function from lesson 02 could become part of a metrics tool.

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
    T -->|Observation M1| G
    G -->|Tool result| H
    H -->|Handover| U
```

Follow M1 back to the application. The metrics service calculates the rate. The Strands application sends that observation to the model on the next turn.

## Workshop · A second team joins

Draw the diagram twice. In the first version run the application on a laptop. In the second, move it to Runtime. Keep the same model and measurements. Add the following requirements one at a time.

| Requirement | Design decision |
|---|---|
| The next shift needs to resume an investigation. | Use Memory with separate user and incident identifiers. Define who may read each record. |
| A viewer can read metrics but cannot approve changes. | Use Identity for credentials and Policy for calls through Gateway. Check permissions on any direct path too. |
| An engineer needs to investigate a wrong answer. | Use Observability to trace the lookup and Evaluations to check that the response cites M1. |

**Failure drill.** Draw a direct connection from the application to a tool that bypasses Gateway. Which rule still protects it? A policy applied only at Gateway cannot control that path. Remove the direct permission or enforce an equivalent check in the service.

**Exit check.** Explain why moving the application to Runtime does not change the calculation of 4.2%. Then identify what would change if AWS managed the loop as well.

[Strands documentation](https://strandsagents.com/) · [AgentCore service guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

[Review the syllabus and planned model lab](../syllabus.md)
