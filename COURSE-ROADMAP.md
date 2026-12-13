# Course roadmap · Strands Agents and Amazon Bedrock AgentCore

[Course home](README.md) · [Setup](SETUP.md) · [Slides](slides/README.md) · [Language extras](extras/README.md) · [Capability map](projects/coverage.md)

**92 sessions across four projects, plus orientation 00.** Choose a project below. A published title opens the lesson. A planned title opens the relevant section of its project plan. Follow the rows in order within a project unless the entry notes suggest a shortcut.

| Jump to project | Range | Published | Planned | Total |
|---|---|---:|---:|---:|
| [1 · Incident assistant](#incident-assistant) | 01–50 | 12 | 38 | 50 |
| [2 · Customer support chatbot](#customer-support-chatbot) | C1–C9 | 1 | 8 | 9 |
| [3 · AI coding assistant](#ai-coding-assistant) | D1–D25 | 0 | 25 | 25 |
| [4 · Enterprise agent platform](#enterprise-agent-platform) | E1–E8 | 0 | 8 | 8 |
| **Total** | | **13** | **79** | **92** |

The orientation, optional extensions and language guides are outside these totals. Choose Python or TypeScript for coding workshops. A published lesson may include optional cloud steps that require a training account.

## Incident assistant

[Project 1 plan](syllabus.md) · [Back to overview](#course-roadmap--strands-agents-and-amazon-bedrock-agentcore)

Start here if you are new to Python, TypeScript or generative AI. You will investigate a checkout incident, build a read-only assistant and decide whether to release it. Follow the numbered sequence. For a shorter route, go from 29 to 35 using the transcripts from 11. Sessions 30–34 form an optional debugging sequence.

The incident records are **M1** (checkout error rate), **D1** (deployment time) and **R1** (the active runbook).

### Orientation and foundations

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 00 | [Meet the incident team](00-welcome/README.md) | Separate observations from unsupported claims in the first handover. | Published |
| 01 | [Your first program](01-first-program/README.md) | Calculate a percentage in Python or TypeScript. | Published |
| 02 | [Evidence for a language model](02-evidence/README.md) | Handle missing data and review a handover. | Published |
| 03 | [The agent loop](03-agent-loop/README.md) | Trace tool requests and enforce a limit. | Published |
| 04 | [Strands and AgentCore](04-architecture/README.md) | Map the application to cloud services. | Published |

### From evidence to a running agent

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 05 | [Bedrock Converse](05-bedrock/README.md) | Validate the contents of a model response against the supplied facts. | Published |
| 06 | [Strands tools](06-tools/README.md) | Register two tools and verify their execution. | Published |
| 07 | [Streaming and cancellation](07-streaming/README.md) | Show the incident lead when work starts, then handle slow or cancelled reads without claiming success. | Published |

### From advice to an approved action

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 08 | [Runbooks and MCP](08-runbooks/README.md) | Retrieve an authoritative passage and use it to draft a handover. | Published |
| 09 | [Session persistence](09-sessions/README.md) | Isolate user preferences from incident history after a restart. | Published |
| 10 | [Approval and replay](10-approval/README.md) | Review a proposed ticket and avoid duplicate submissions. | Published |

### Evaluation and deployment

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 11 | [Regression testing](11-evaluation/README.md) | Compare two prompt versions using recorded effects and answers. | Published |
| 12 | [AgentCore Runtime](12-runtime/README.md) | Expose the read-only agent over HTTP and compare local and packaged results. | Published |

### Share tools safely

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 13 | [AgentCore Gateway](syllabus.md#13--how-should-teams-share-tools) | Decide which tools belong behind a shared endpoint. | Planned |
| 14 | [AgentCore Identity and OAuth](syllabus.md#13--how-should-teams-share-tools) | Distinguish the caller’s identity from the credentials a tool uses downstream. | Planned |
| 15 | [AgentCore Policy and Cedar](syllabus.md#13--how-should-teams-share-tools) | Translate an access rule into an enforceable decision. | Planned |
| 16 | [AWS Agent Registry](syllabus.md#13--how-should-teams-share-tools) | Separate finding a tool from having permission to call it. | Planned |
| 17 | [AgentCore Observability](syllabus.md#13--how-should-teams-share-tools) | Locate the first wrong observation in a distributed trace. | Planned |
| 18 | [AgentCore Memory](syllabus.md#13--how-should-teams-share-tools) | Choose between session history and facts retained across sessions. | Planned |

### Make the agent easier to change

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 19 | [Structured output](syllabus.md#1924--make-the-agent-easier-to-change) | Separate schema validity from factual accuracy. | Planned |
| 20 | [Model providers](syllabus.md#1924--make-the-agent-easier-to-change) | Recognize which behavior depends on the provider. | Planned |
| 21 | [Parallel tools and discovery](syllabus.md#1924--make-the-agent-easier-to-change) | Recognize independent reads and respect a shared call limit. | Planned |
| 22 | [Hooks, plugins and steering](syllabus.md#1924--make-the-agent-easier-to-change) | Decide when to redirect an agent and when to enforce a rule in code. | Planned |
| 23 | [Skills and standard operating procedures](syllabus.md#1924--make-the-agent-easier-to-change) | Turn a team procedure into reusable instructions. | Planned |
| 24 | [Interrupts and resumption](syllabus.md#1924--make-the-agent-easier-to-change) | Preserve the scope of consent across a pause. | Planned |

### Keep a long investigation coherent

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 25 | [Strands Harness and Harness SDK](syllabus.md#2529--keep-a-long-investigation-coherent) | Choose between a preconfigured agent and explicit assembly. | Planned |
| 26 | [Context windows](syllabus.md#2529--keep-a-long-investigation-coherent) | Recognize when trimming or summarizing history changes a decision. | Planned |
| 27 | [Context retrieval and caching](syllabus.md#2529--keep-a-long-investigation-coherent) | Distinguish recovering omitted evidence from reusing a stable prompt prefix. | Planned |
| 28 | [Checkpoints and long-term memory](syllabus.md#2529--keep-a-long-investigation-coherent) | Decide what to restore after a failure and what to remember for later. | Planned |
| 29 | [Strands Stash](syllabus.md#2529--keep-a-long-investigation-coherent) | Select evidence on demand from a file-based workspace. | Planned |

### Investigate a defect in isolation

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 30 | [Strands Shell](syllabus.md#3034--investigate-a-defect-in-isolation) | Limit the commands and files needed for an investigation. | Planned |
| 31 | [Strands Box](syllabus.md#3034--investigate-a-defect-in-isolation) | Define the resources a coding agent may use. | Planned |
| 32 | [Box on AgentCore Runtime](syllabus.md#3034--investigate-a-defect-in-isolation) | Verify which restrictions survive deployment. | Planned |
| 33 | [AgentCore Browser and Code Interpreter](syllabus.md#3034--investigate-a-defect-in-isolation) | Choose between checking a rendered page and recomputing a value. | Planned |
| 34 | [Strands Factory · experimental case study](syllabus.md#3034--investigate-a-defect-in-isolation) | Judge an automated patch using independent evidence. | Planned |

### Decide whether the fix holds

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 35 | [Strands Evals](syllabus.md#3539--decide-whether-the-fix-holds) | Choose checks for output, trajectory and resulting state. | Planned |
| 36 | [Model judges and AgentCore Evaluations](syllabus.md#3539--decide-whether-the-fix-holds) | Identify where a scoring rubric needs human calibration. | Planned |
| 37 | [User and tool simulation](syllabus.md#3539--decide-whether-the-fix-holds) | Recognize failures that emerge only over several turns. | Planned |
| 38 | [Guardrails and resilience](syllabus.md#3539--decide-whether-the-fix-holds) | Preserve authorization when evidence is misleading or unavailable. | Planned |
| 39 | [Harness optimization](syllabus.md#3539--decide-whether-the-fix-holds) | Separate tuning from independent validation. | Planned |

### Decide when a second agent helps

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 40 | [Agents as tools](syllabus.md#4044--decide-when-a-second-agent-helps) | Delegate a bounded question while retaining ownership of the answer. | Planned |
| 41 | [Workflow](syllabus.md#4044--decide-when-a-second-agent-helps) | Choose a fixed order when the process is known. | Planned |
| 42 | [Graph](syllabus.md#4044--decide-when-a-second-agent-helps) | Represent dependencies and conditional branches. | Planned |
| 43 | [Swarm](syllabus.md#4044--decide-when-a-second-agent-helps) | Bound model-directed handoffs. | Planned |
| 44 | [Agent-to-Agent protocol (A2A)](syllabus.md#4044--decide-when-a-second-agent-helps) | Define a contract between independently hosted agents. | Planned |

### Support the on-call engineer

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 45 | [Strands Decider v2](syllabus.md#4547--support-the-on-call-engineer) | Decide when to route a request automatically and when to ask for clarification. | Planned |
| 46 | [Multimodal evidence](syllabus.md#4547--support-the-on-call-engineer) | Reconcile conflicting visual and structured sources. | Planned |
| 47 | [Bidirectional streaming](syllabus.md#4547--support-the-on-call-engineer) | Distinguish a conversational interruption from cancellation of an operation. | Planned |

### Release or hold

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| 48 | [Infrastructure as code](syllabus.md#4850--release-or-hold) | Make a training environment reproducible. | Planned |
| 49 | [Continuous delivery, cost and latency](syllabus.md#4850--release-or-hold) | Define a release gate using quality, permissions and operating budgets. | Planned |
| 50 | [Capstone](syllabus.md#4850--release-or-hold) | Defend a release decision under unfamiliar conditions. | Planned |

## Customer support chatbot

[Project 2 plan](projects/support-chat/README.md) · [Back to overview](#course-roadmap--strands-agents-and-amazon-bedrock-agentcore)

Start with C1 if you can already invoke a Strands agent and inspect tool results. Otherwise review [06](06-tools/README.md) and [11](11-evaluation/README.md). C2–C6 build the chat service. C7–C9 compare designs against the same [eight customer questions](projects/support-chat/cases.json).

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| C1 | [Retrieval before generation](projects/support-chat/C1-retrieval/README.md) | Compare a direct excerpt with an optional generated draft. Reject retired and staff-only passages. | Published |
| C2 | [A web chat](projects/support-chat/README.md#project-map) | Display source excerpts, cancel a response and isolate two browser sessions. | Planned |
| C3 | [Document ingestion](projects/support-chat/README.md#project-map) | Ingest longer, versioned documents. Keep exceptions with their rules and remove stale passages on update. | Planned |
| C4 | [Search quality](projects/support-chat/README.md#project-map) | Compare keyword, vector and hybrid search on paraphrases, then rerank results. Try Bedrock Knowledge Bases as an optional backend. | Planned |
| C5 | [Conversational RAG](projects/support-chat/README.md#project-map) | Resolve “What if I opened it?” after a return question. Reset the conversation and check for leakage. | Planned |
| C6 | [Private order data](projects/support-chat/README.md#project-map) | Join a public policy to a simulated order owned by the caller. Deny a different customer’s request before lookup. | Planned |
| C7 | [One agent or several?](projects/support-chat/README.md#project-map) | Compare one agent, agents as tools and a fixed workflow with the same search results. | Planned |
| C8 | [Graph or swarm?](projects/support-chat/README.md#project-map) | Compare conditional routing with bounded handoffs, including a specialist timeout. | Planned |
| C9 | [Support pilot](projects/support-chat/README.md#project-map) | Deploy a candidate on AgentCore Runtime in a training account, trace a disputed answer, rehearse human transfer and remove resources. | Planned |

## AI coding assistant

[Project 3 plan](projects/coding-assistant/README.md) · [Back to overview](#course-roadmap--strands-agents-and-amazon-bedrock-agentcore)

Bring basic Git and Strands experience. Start with a frozen copy of [C1](projects/support-chat/C1-retrieval/README.md). [Case Q7](projects/support-chat/cases.json) asks whether a shopper can send back an unopened item. You can investigate the missed phrase “send back” without completing C2–C9. Keep the original tests outside the editable copy.

### Build a useful CLI

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| D1 | [First CLI](projects/coding-assistant/README.md#d1d5--build-a-useful-cli) | Accept Q7 and return a test plan that labels unverified assumptions. | Planned |
| D2 | [Repository map](projects/coding-assistant/README.md#d1d5--build-a-useful-cli) | Locate the two chat implementations, policies and expected decisions. | Planned |
| D3 | [Search and read](projects/coding-assistant/README.md#d1d5--build-a-useful-cli) | Cite the matching logic and the terms in R2 that explain Q1 versus Q7. | Planned |
| D4 | [Patch generation](projects/coding-assistant/README.md#d1d5--build-a-useful-cli) | Produce a proposed diff without modifying the source. | Planned |
| D5 | [Strands Shell](projects/coding-assistant/README.md#d1d5--build-a-useful-cli) | Reproduce the failing case with a fixed test command and record its output. | Planned |

### Plan and verify a change

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| D6 | [Planning](projects/coding-assistant/README.md#d6d11--plan-and-verify-a-change) | Require a failing test, a change and a regression run in that order. | Planned |
| D7 | [Repository context](projects/coding-assistant/README.md#d6d11--plan-and-verify-a-change) | Compare a whole-file prompt with a small cited excerpt. | Planned |
| D8 | [Strands Stash](projects/coding-assistant/README.md#d6d11--plan-and-verify-a-change) | Recover a test observation and verify it against the current revision. | Planned |
| D9 | [Skills and AGENTS.md](projects/coding-assistant/README.md#d6d11--plan-and-verify-a-change) | Explain a project convention and flag a conflicting request. | Planned |
| D10 | [Self-correction](projects/coding-assistant/README.md#d6d11--plan-and-verify-a-change) | Apply a reviewed change in the copy and stop after two failed repairs. | Planned |
| D11 | [Checkpoints](projects/coding-assistant/README.md#d6d11--plan-and-verify-a-change) | Resume after interruption and detect a changed base revision. | Planned |

### Isolate execution

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| D12 | [Strands Box](projects/coding-assistant/README.md#d12d15--isolate-execution) | Read the fixture and demonstrate a denied read outside it using synthetic files. | Planned |
| D13 | [Resource policies](projects/coding-assistant/README.md#d12d15--isolate-execution) | Run local tests with no repository token or external service access. | Planned |
| D14 | [Approval](projects/coding-assistant/README.md#d12d15--isolate-execution) | Reject a patch that adds an unapproved file after review. | Planned |
| D15 | [AgentCore Runtime](projects/coding-assistant/README.md#d12d15--isolate-execution) | Compare a local run with an optional isolated training deployment and verify cleanup. | Planned |

### Compare software engineering teams

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| D16 | [Specialists](projects/coding-assistant/README.md#d16d20--compare-software-engineering-teams) | Compare one agent with a dedicated test author on the same issue. | Planned |
| D17 | [Team roles](projects/coding-assistant/README.md#d16d20--compare-software-engineering-teams) | Pass a task through planner, developer, tester and reviewer with explicit handoffs. | Planned |
| D18 | [Git worktrees](projects/coding-assistant/README.md#d16d20--compare-software-engineering-teams) | Inspect two independent changes and resolve overlapping edits before integration. | Planned |
| D19 | [Strands Decider](projects/coding-assistant/README.md#d16d20--compare-software-engineering-teams) | Route labeled tasks and defer an ambiguous one for review. | Planned |
| D20 | [Automated review](projects/coding-assistant/README.md#d16d20--compare-software-engineering-teams) | Flag a proposed patch that drops the public audience filter. | Planned |

### From an issue to a reviewed change

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| D21 | [GitHub through MCP](projects/coding-assistant/README.md#d21d25--from-an-issue-to-a-reviewed-change) | Read a synthetic issue and list required permissions. | Planned |
| D22 | [Pull request preparation](projects/coding-assistant/README.md#d21d25--from-an-issue-to-a-reviewed-change) | Prepare a local draft with scope, diff, tests and remaining uncertainty. | Planned |
| D23 | [Coding evaluations](projects/coding-assistant/README.md#d21d25--from-an-issue-to-a-reviewed-change) | Compare unseen tests, changed files, attempts, elapsed time and measured token cost. | Planned |
| D24 | [Harness optimization](projects/coding-assistant/README.md#d21d25--from-an-issue-to-a-reviewed-change) | Tune on training issues and compare on held-out tasks. | Planned |
| D25 | [Strands Factory](projects/coding-assistant/README.md#d21d25--from-an-issue-to-a-reviewed-change) | Compare the custom loop, Strands Harness and a recorded Factory run on the same issue. | Planned |

## Enterprise agent platform

[Project 4 plan](projects/enterprise-platform/README.md) · [Back to overview](#course-roadmap--strands-agents-and-amazon-bedrock-agentcore)

Bring experience with agent tools, traces and access control. Start with the [ten-minute access exercise](projects/enterprise-platform/README.md#first-design-exercise--can-discovery-grant-access). You can use its synthetic requests without building the other three projects. The exercise is available now. The eight full workshops are planned.

| ID | Session | What you will learn or demonstrate | Status |
|---|---|---|---|
| E1 | [Share a catalog](projects/enterprise-platform/README.md#workshop-sequence) | Explain what sharing a catalog grants and demonstrate a denied invocation. | Planned |
| E2 | [Isolate tenants](projects/enterprise-platform/README.md#workshop-sequence) | Trace caller identity, downstream credentials and record ownership across two tenants. | Planned |
| E3 | [Choose a harness](projects/enterprise-platform/README.md#workshop-sequence) | Compare AgentCore Harness and Runtime with the same model, tools and inputs. Which team owns the loop? | Planned |
| E4 | [Release independently](projects/enterprise-platform/README.md#workshop-sequence) | Route calls to a candidate version and revert one application independently. | Planned |
| E5 | [Attribute failures and cost](projects/enterprise-platform/README.md#workshop-sequence) | Trace a failure across accounts and attribute costs to individual agents. | Planned |
| E6 | [Evaluate at scale](projects/enterprise-platform/README.md#workshop-sequence) | Choose online, on-demand, batch or dataset evaluation for a given decision. | Planned |
| E7 | [Optimize a release](projects/enterprise-platform/README.md#workshop-sequence) | Test a configuration change in a controlled A/B comparison. | Planned |
| E8 | [Platform rehearsal](projects/enterprise-platform/README.md#workshop-sequence) | Use another team’s runbook to restore service and verify cleanup. | Planned |

[Instructor guide](instructor/teaching-guide.md) · [Next workshops to author](instructor/applied-projects.md)
