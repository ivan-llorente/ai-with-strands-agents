# Building GenAI applications with Strands Agents and Amazon Bedrock AgentCore

You’ve joined the Checkout Reliability team at an online store. When an incident spans two shifts, the incoming engineers often repeat the same checks. They have the chat history, but they can’t tell which numbers are current, which procedure applies or what someone has already done.

Your first project is to build an assistant that helps the next shift pick up the investigation. You’ll start by checking one measurement, then give a Strands agent access to the records behind a handover. By the end you’ll decide whether the team can rely on it and how to run it on Amazon Bedrock AgentCore.

The other projects follow the same store. Support needs consistent answers about returns. A missed customer question becomes a bug for the coding assistant to investigate. The platform team then has to share tools across all three applications while keeping private records separate. You can start each project independently.

[All lessons across four projects](COURSE-ROADMAP.md) · **[Start here · Meet the incident team](00-welcome/README.md)** · [Full syllabus](syllabus.md) · [Extras · Python and TypeScript](extras/README.md) · [Slide gallery and PDFs](slides/README.md)

**Already comfortable with Strands?** Start [Project 2 · Customer support chat](projects/support-chat/README.md). [C1](projects/support-chat/C1-retrieval/README.md) is a working terminal prototype in both languages. The planned workshops add a web interface, conversational retrieval and a controlled comparison of multi-agent designs.

**Interested in software engineering agents?** [Project 3 · AI coding assistant](projects/coding-assistant/README.md) is a planned series of 25 workshops using a disposable copy of the chatbot.

**Operating several applications?** [Project 4 · Enterprise agent platform](projects/enterprise-platform/README.md) starts with a ten-minute access decision. Eight advanced workshops are planned.

[Find a Strands or AgentCore topic](projects/coverage.md) · [Instructor handoff](instructor/applied-projects.md)

```mermaid
flowchart TD
    A["00 · What happened at checkout?"] --> B["01 · Calculate the error rate"]
    B --> P["Python"]
    B --> T["TypeScript"]
    P --> C["02 · Validate the evidence"]
    T --> C
    C --> D["03 · Trace the agent loop"]
    D --> E["04 · Design the architecture"]
    E --> F["05 · Check a model response"]
    F --> G["06 · Run a Strands agent"]
    G --> H["07 · Stream progress and recover"]
    H --> I["08 · Retrieve the current rule"]
    I --> J["09 · Resume the right session"]
    J --> K["10 · Approve one ticket"]
    K --> L["11 · Evaluate a change"]
    L --> M["12 · Serve the read-only agent"]
```

## Project 1 · Available lessons

For engineers new to generative AI. No previous Python, TypeScript or AWS experience required. Read the lesson independently or cover it in class, then work through the exercise with a partner or on your own.

| Lesson | What you will produce |
|---|---|
| [00 · The incident brief](00-welcome/README.md) | A first handover and a list of claims to verify |
| [01 · Your first program](01-first-program/README.md) | A Python or TypeScript script that calculates the checkout error rate and a recommendation for the next shift |
| [02 · Evidence for a language model](02-evidence/README.md) | A reusable check that handles missing data and a prompt grounded in its output |
| [03 · Who decides the next step?](03-agent-loop/README.md) | A trace of a simulated agent, including a forced stop |
| [04 · Strands and AgentCore](04-architecture/README.md) | An architecture diagram showing where the application runs and who controls access |

## From evidence to a running agent

[Prepare your Python or TypeScript environment](SETUP.md). Every default lab runs locally without AWS credentials. Only the optional live runs in 05, 06 and 08 send prompts to Bedrock and may incur charges.

| Lesson | What you will produce | Teaching slides |
|---|---|---|
| [05 · Bedrock Converse](05-bedrock/README.md) | An evidence validator and a comparison of drafts | [Check a claim](slides/05-bedrock.pdf) |
| [06 · Strands tools](06-tools/README.md) | A two-tool agent and bounded traces | [Who runs the tool?](slides/06-tools.pdf) |
| [07 · Streaming](07-streaming/README.md) | A terminal interface with timeouts, retry and cancellation | [Progress and evidence](slides/07-streaming.pdf) |

## From advice to an approved action

| Lesson | What you will produce | Teaching slides |
|---|---|---|
| [08 · Runbooks and MCP](08-runbooks/README.md) | A local runbook server and a source-backed handover | [Conflicting rules](slides/08-runbooks.pdf) |
| [09 · Sessions and memory](09-sessions/README.md) | A restart and isolation test for two users | [Who owns each fact?](slides/09-sessions.pdf) |
| [10 · Human approval](10-approval/README.md) | A reviewed ticket and a duplicate prevention test | [One approval](slides/10-approval.pdf) |

## From a release decision to a running service

| Lesson | What you will produce | Teaching slides |
|---|---|---|
| [11 · Regression testing](11-evaluation/README.md) | A release decision based on 36 synthetic transcripts | [Would you ship 17 out of 18?](slides/11-evaluation.pdf) |
| [12 · AgentCore Runtime](12-runtime/README.md) | A local HTTP service and an optional [AWS deployment](12-runtime/aws.md) | [Readiness and invocation](slides/12-runtime.pdf) |

## Where the project goes next

[Explore the 50-session project map](syllabus.md#project-1-across-50-sessions). Start with [orientation](00-welcome/README.md), follow the first twelve sessions and continue with the [advanced workshops](syllabus.md#advanced-workshops). [Run the project website locally](web/README.md).

One of the reports in lesson 11 says payments had zero errors when the feed was missing. In the Shell, Box and Factory workshops, you will reproduce that symptom in a disposable copy, review a proposed fix and bring the regression test back to the incident assistant.

[Instructor guide](instructor/teaching-guide.md)

[Course writing standards](CONTRIBUTING.md)
