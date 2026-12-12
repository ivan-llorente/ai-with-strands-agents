# Building GenAI applications with Strands Agents and Amazon Bedrock AgentCore

> It’s 09:15. Checkout errors are rising. A teammate asks, “Did the latest release cause this? Should we roll back?”

An assistant can write a convincing answer in seconds. How can an engineer check what it knows, what it guessed and what it can do about it?

In this course you will build an incident assistant, starting with a small program that checks a single measurement. Later you will give a model access to that program, evaluate its decisions and deploy the application on AWS.

**[Start here · Meet the incident team](00-welcome/README.md)** · [Full syllabus](syllabus.md)

```mermaid
flowchart TD
    A["00 · What happened at checkout?"] --> B["01 · Calculate the error rate"]
    B --> P["Python"]
    B --> T["TypeScript"]
    P --> C["02 · Validate the evidence"]
    T --> C
    C --> D["03 · Trace the agent loop"]
    D --> E["04 · Design the architecture"]
```

## Foundations available now

For engineers new to generative AI. No previous Python, TypeScript or AWS experience required. Read the lesson independently or cover it in class, then work through the exercise with a partner or on your own.

| Lesson | What you will produce |
|---|---|
| [00 · The incident brief](00-welcome/README.md) | A first handover and a list of claims to verify |
| [01 · Your first program](01-first-program/README.md) | A working Python or TypeScript environment and a measured error rate |
| [02 · Evidence for a language model](02-evidence/README.md) | A reusable check that handles missing data and a prompt grounded in its output |
| [03 · Who decides the next step?](03-agent-loop/README.md) | A trace of a simulated agent, including a forced stop |
| [04 · Strands and AgentCore](04-architecture/README.md) | An architecture diagram showing where the application runs and who controls access |

All five lessons work without AWS credentials. The live model, SDK and cloud deployment labs are planned for sessions 05–16.

[Instructor guide](instructor/teaching-guide.md)

[Course writing standards](CONTRIBUTING.md)
