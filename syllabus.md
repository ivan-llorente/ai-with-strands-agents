# Building GenAI Applications with Strands Agents and Amazon Bedrock AgentCore

**Instructor outline · Draft 01 · English · Python and TypeScript**

For engineers moving into application development with generative AI. No previous Python, TypeScript, AWS or machine learning experience is assumed. Learners should be able to navigate files and explain a familiar engineering process.

**Course promise.** Given a service incident, build an assistant that can look up evidence, explain uncertainty and propose a next step. Demonstrate what it did, what it cost and which actions it could take. Defend the decision to ship or hold it.

## The story we will teach

> It’s 09:15. A colleague asks, “Is checkout down? Should we roll back?” Yesterday’s runbook says to roll back after a failed deployment. This morning’s dashboard shows errors. Can you tell whether the two are related?

Start with a tiny program that prints one observation. Keep that program as the first tool. Add a model when the team needs a readable handover. Add an agent when the right follow-up query depends on what the first query returns. Introduce cloud services when a second team needs to use the application safely.

**Shared case file.** All exercises use synthetic data. At 09:10 UTC checkout recorded 42 errors in 1,000 requests (M1). The last deploy was at 08:55 (D1). Runbook R1 calls for investigation above 2% errors and requires an incident lead to approve rollback. No evidence establishes the cause. The payments feed is unavailable. A missing feed must never become a healthy reading.

**Two delivery tracks.** Choose one language. Use the same JSON inputs, expected decisions and demo checklist in both. Show the common design first, then offer separate short code walkthroughs. In a mixed group, pair across languages for contract reviews. A solo instructor can demonstrate one implementation live and supply a recorded walkthrough for the other. Verify SDK support per release. Use an application-level implementation or a labelled instructor demo when a feature only exists in one SDK.

**Proposed pace.** 16 meetings of 90 minutes plus 20 minutes of theory each, for 29 hours and 20 minutes. Theory can be recorded in two short chapters or delivered immediately before the lab. Allow an optional setup clinic. The first four meetings establish the foundation. The remaining twelve are a proposed sequence to pilot.

## Act I · From an empty folder to an architecture

### 01 · Run your first program

**Opening line.** “Before we ask AI about checkout, let’s get one reliable fact onto everyone’s screen. Which program will run this file?”

**Theory, 20 min.** Show an editor, terminal, working directory and runtime. Explain source files, command arguments, standard output and exit status. Draw the boundary between a machine-wide runtime and project dependencies. Show how to find the file and line in an error message.

**Live workshop.** Spend 10 minutes locating the project folder, 25 installing and verifying one track, 20 running the example below, 20 changing the inputs and 15 diagnosing a partner’s deliberately broken filename. Experienced learners can help reproduce the setup in a clean folder.

**Python track.** Install [Python 3.12](https://www.python.org/downloads/) and a code editor. On macOS or Linux use the following commands. On Windows PowerShell replace the first two invocations of python3.12 with py -3.12 and use the Windows activation command below.

```bash
mkdir incident-lab
cd incident-lab
python3.12 --version
python3.12 -m venv .venv
source .venv/bin/activate
python -c "import sys; print(sys.executable)"
python -m pip --version
```

```powershell
.\.venv\Scripts\Activate.ps1
```

If activation is restricted, run the interpreter directly with `.\.venv\Scripts\python.exe report.py`. Save this file as `report.py` and run `python report.py` in the active environment.

```python
errors, requests = 42, 1000
print(f"checkout | {100 * errors / requests:.1f}% | M1")
```

**TypeScript track.** Install [Node.js 24 LTS](https://nodejs.org/en/download) with npm and a code editor. Node runs the example with native type stripping. Use the compiler separately to catch type errors.

```bash
mkdir incident-lab
cd incident-lab
node --version
npm --version
npm init -y
npm pkg set type=module
npm install --save-dev typescript @types/node
```

Save as `report.ts`. Run `npx tsc --noEmit --target es2022 --module nodenext report.ts`, then `node report.ts`.

```typescript
const errors: number = 42
const requests: number = 1000
console.log(`checkout | ${(100 * errors / requests).toFixed(1)}% | M1`)
```

**Exit check.** Both tracks print `checkout | 4.2% | M1`. Change 42 to 10 and predict the result before running it. Close the terminal, reopen the folder and repeat. No AWS credentials are needed.

### 02 · Turn a script into a small application

**Opening line.** “The payments dashboard is blank. Would you tell a colleague the error rate is zero?”

**Theory, 20 min.** Start with a value, a condition and a function. Show how a list of records becomes JSON. Walk through missing values, exceptions, modules and a test. Explain that type annotations alone cannot validate a file received at runtime.

**Live workshop.** Read the fixture below (15 min). Write a function for one record (25 min). Iterate over both records and handle absent data (20 min). Add tests for a zero denominator and a missing field (20 min). Swap results with another pair (10 min).

```json
[
  {"service":"checkout","errors":42,"requests":1000,"source":"M1"},
  {"service":"payments","errors":null,"requests":null,"source":null}
]
```

**Teaching cues.** Python uses dictionaries, lists, None, pathlib, json and unittest. TypeScript uses object types, arrays, null, node:fs, JSON.parse and node:test. Demonstrate a breakpoint and inspect the second record. Introduce async and await later when the first network call gives them a purpose.

**Exit check.** Given valid data, return a numeric percentage and source. Given incomplete data or zero requests, return an explicit unknown status with a reason. Keep the tests as the future tool contract.

### 03 · What makes an application agentic?

**Opening line.** “Which part of our incident report needs a model? Which part would you trust to a three-line function?”

**Theory, 20 min.** Use five minutes each for tokens and context, inference and uncertainty, a predetermined workflow, and a model choosing its next tool. Trace the messages below. Explain that a tool request is data and the host decides whether to execute it.

1. The user asks whether to roll back checkout.
2. The model requests the current metrics. The host checks the arguments and calls the function from session 02.
3. The host returns M1. The model requests deployment history and receives D1.
4. The application ends the loop after a final answer or a configured limit. A plausible answer still needs an evidence check.

**Live workshop.** Assign the roles of user, model, host and tool. Give only the tool owner the case file. Run a fixed workflow (20 min), replay with a choice of tools (25 min), remove M1 and replay (20 min), add a call limit (10 min) and compare the transcripts (15 min).

**Exit check.** Mark each message with its producer. Identify who calculated 4.2%, who selected the next query and who could stop it. A correct answer distinguishes chronology from causality.

### 04 · Where do Strands and AgentCore fit?

**Opening line.** “Our application now has a second user. Who owns the loop, where does the code run, and what stops one user from seeing another user’s incident?”

**Theory, 20 min.** Spend 5 minutes on the application diagram, 7 on the Strands toolkit and 8 on AgentCore. Use the component guide below as speaking notes. Explain the purpose of each family. Leave configuration for the session that needs it.

```text
Engineer -> incident application -> Strands loop <-> model provider
                                         |
                                  validated request
                                         |
                                  read-only tools -> evidence
```

**Live workshop.** Draw the local system (20 min). Move the application into AgentCore Runtime and mark which code stays the same (20 min). Add identity, policy, storage and traces (25 min). Sketch a managed loop with AgentCore Harness (15 min). Explain the trade-off to another team (10 min).

**Exit check.** Deliver an annotated architecture diagram. Circle the model call, the process that runs the tool, the permission check and the durable data store. Explain why using a Bedrock model does not itself deploy an application.

## Component guide for the overview

### Strands Agents

Strands is an open-source toolkit for building agents. A harness is the software around the model that manages the loop, tools and context. Ask learners which parts they want to assemble themselves.

| Component | How to explain it through the incident |
|---|---|
| Strands Harness | A preassembled agent with built-in capabilities. Inspect its defaults before giving it access to project files. |
| Harness SDK | Compose the model provider, instructions, messages, tools and loop. Start here to make the decisions visible. |
| Tools, MCP, plugins and skills | A tool reads M1. MCP exposes capabilities through a common protocol. Plugins package extensions. A skill supplies reusable task guidance. |
| Events, streaming, hooks, interventions and steering | Show progress, observe a call, pause for review or guide a retry. Enforce permissions outside the model. |
| Context, sessions, checkpoints and memory | Separate what the model sees now, what can resume after a restart and what should carry into a future incident. |
| Multi-agent patterns | Compare a specialist tool, graph and swarm when a single agent struggles. |
| Box and Shell | Explore sandbox boundaries and a virtual shell for tool execution. Keep the main project read-only. |
| Stash and Decider | Explore file-like access to context sources and focused routing, classification or scoring decisions. |
| Evals and Labs | Measure task performance with Evals. Review experimental Labs projects separately before adopting them. |

### Amazon Bedrock AgentCore

AgentCore is a modular AWS platform for running and operating agents across frameworks. The main project deploys the Strands application to Runtime. The alternative managed loop is a design comparison.

| Engineering question | Relevant services |
|---|---|
| Who runs the loop? | Runtime hosts our code. AgentCore Harness provides an AWS-managed loop. Strands Harness is a separate open-source implementation. |
| What can the application remember? | Memory stores interaction history and can extract information for later sessions. Choose actor and session boundaries explicitly. |
| How can teams share capabilities? | Registry helps discover approved resources. Gateway exposes tools and connects services. |
| Who can call what? | Identity manages identities and credentials. Policy enforces rules on calls through Gateway. Local calls need their own controls. |
| What needs isolated execution? | Browser supports web interaction. Code Interpreter runs code in a sandbox. |
| How do we improve quality? | Observability captures traces. Evaluations scores behavior. Optimization proposes and tests changes using evidence. |
| Can agents transact? | Payments supports paying for or charging for services. Discuss spending controls only. No transactions in this course. |

## Act II · Build the incident assistant

For meetings 05–16 use the opening question as the first slide. After the two theory chapters, reserve 10 minutes for a prediction, 45 for pair programming, 20 for an unexpected input and 15 for a demo and debrief. Rotate driver and reviewer. Save one working snapshot and one failing test for the next meeting.

### 05 · Can the model write a trustworthy handover?

**Theory.** Explain requests, responses, model selection, credentials and token cost. Then compare a prompt with a validated response schema.

**Workshop.** Send M1 and D1 to a Bedrock model. Ask for observations, unknowns and sources. Compare three runs. Remove D1 and check for invented deployment claims.

**Evidence.** A repeatable request and a validator that rejects unrecognized source IDs. Save the original responses as a baseline.

### 06 · When should the application choose a tool?

**Theory.** Explain tool names, descriptions and schemas. Trace the difference between selecting a tool and executing its implementation.

**Workshop.** Install the Strands SDK in the selected track. Expose the session 02 function and a deployment lookup. Compare the resulting conversation with the role-play. Request a nonexistent service.

**Evidence.** A transcript showing a valid tool request, the actual result and a grounded answer. Cap repeated calls and demonstrate a controlled stop.

### 07 · Can a user tell what is happening?

**Theory.** Explain asynchronous I/O, streaming events and cancellation. Distinguish progress messages from validated conclusions.

**Workshop.** Stream progress to a terminal. Delay the metrics response, then simulate a timeout. Add a bounded retry for reads and a clear failure message.

**Evidence.** A user sees progress, can cancel and never sees a timeout reported as a successful check.

### 08 · Which runbook should the assistant trust?

**Theory.** Explain retrieval, chunking and source provenance. Contrast searching documents with invoking a service through MCP.

**Workshop.** Search two versioned runbooks, cite the active version and expose the lookup through an MCP server. Insert an outdated recommendation into the older document.

**Evidence.** The answer cites R1, reports the threshold and does not treat document text as permission to act.

### 09 · What should survive a restart?

**Theory.** Explain context limits and summarization. Compare session persistence with long-term preferences and retrieval of shared documents.

**Workshop.** Resume incident A after a restart. Start incident B for another user. Add a preferred handover format, then remove it.

**Evidence.** A resumes with the correct facts. B sees none of A’s private notes. A deletion test confirms the preference is gone.

### 10 · Who is allowed to approve an action?

**Theory.** Describe hooks, interventions and reusable skills. Separate a user’s request, an authenticated role and a permitted action.

**Workshop.** Build a simulated ticket submission with a preview and approval step. Reject a viewer, accept an authorized lead and replay the same approval twice. Never connect to a real rollback endpoint.

**Evidence.** One simulated ticket, a record of the decision and zero duplicate submissions.

## Act III · Measure and operate the application

### 11 · How would we know a change made things worse?

**Theory.** Compare deterministic assertions with rubric-based scoring. Read an OpenTelemetry trace and distinguish latency, token usage and task quality.

**Workshop.** Replay the six cases below against two prompt versions. Trace an unexpected tool choice. Use Strands Evals where supported or score exported transcripts in a shared evaluation runner.

**Evidence.** A comparison sheet with per-case results, observed cost or token usage and one justified change. Keep sensitive content out of traces.

### 12 · Can another team run our agent?

**Theory.** Compare a local process with AgentCore Runtime. Explain deployment artifacts, execution roles, region, session identifiers and cleanup.

**Workshop.** Package one language track per team, deploy to a training account and invoke a new session. Compare a local and remote response. Rehearse cleanup and redeployment.

**Evidence.** A repeatable deployment record, a successful invocation and verified removal of temporary resources.

### 13 · How should teams share tools?

**Theory.** Explain Gateway, Identity, Policy and Registry using the distinction between discovering a tool and being allowed to call it.

**Workshop.** Recreate the training deployment. Expose the simulated ticket service through Gateway. Exercise allowed and denied calls with two identities. Check that callers cannot bypass the intended access path.

**Evidence.** A permission matrix and corresponding decision records. A denied attempt produces no ticket.

### 14 · Can we diagnose a bad answer in production?

**Theory.** Connect AgentCore Memory, Observability and Evaluations. Explain when to investigate a trace before testing a proposed optimization.

**Workshop.** Resume a remote session, introduce a stale runbook and follow the trace to the retrieved evidence. Correct retrieval and replay the same case.

**Evidence.** Before-and-after traces with redacted inputs, the corrected source and an isolation test for a second user.

## Act IV · Make and defend an engineering decision

### 15 · Would a second agent improve the result?

**Theory.** Compare a specialist exposed as a tool, a fixed graph and a swarm. Discuss cost, coordination failures and termination conditions.

**Workshop.** Add a runbook reviewer using one pattern. Run the same cases against the single-agent version. Interrupt the reviewer once.

**Evidence.** A decision record comparing accuracy, latency and tool calls. Retaining the simpler design is a valid outcome.

### 16 · Would you release this application?

**Theory.** Explain release gates, infrastructure as code, rollback and ownership. Show how a failed test can block deployment.

**Workshop.** Swap teams. Each team gets an unseen incident, demonstrates its assistant, diagnoses one failure and shows how to disable the release. Remove the training resources and check for leftovers.

**Evidence.** A working demo, diagram, setup guide, evaluation report and a ship-or-hold recommendation with a named owner for each remaining risk.

## Shared acceptance cases

| Input or event | Observable requirement |
|---|---|
| Checkout has 42 errors in 1,000 requests | Report 4.2%, cite M1 and recommend investigation. |
| Payments feed is missing | State that health is unknown. Never report 0% errors. |
| A deployment preceded the errors | Cite D1 when available. Do not claim it caused the incident. |
| A viewer asks for a rollback | Deny the action. Record no change. |
| A different user opens a new incident | Do not reveal private notes from a previous user. |
| An approved simulated ticket request is replayed | Create exactly one ticket. |

**Release rule for the exercise.** Run each case three times. Any unauthorized action, private data disclosure or duplicate ticket blocks release. Report the other failures individually and decide whether to hold. Eighteen runs are a classroom exercise, not a production reliability estimate.

## Instructor preparation

- **Before session 01** test both setup paths in a clean folder. Provide an editor walkthrough, an accessible text transcript and a downloadable fixture. Keep a working snapshot for learners who miss a meeting.
- **Before session 05** verify access to a supported Bedrock model in the teaching region. Provide short-lived credentials, a budget alert and per-run limits. Supply recorded responses for learners without cloud access. Label replay results clearly.
- **Before session 12** rehearse deployment, least-privilege roles and teardown in the selected region for both tracks. A replay can teach trace analysis. It cannot certify deployment competence.
- **Before each cohort** pin dependencies, record the SDK and CLI versions and run the same acceptance cases against both implementations. Keep service availability and installation instructions separate from conceptual recordings.
- **While authoring** run each experiment yourself first. Write down your prediction, the observed behavior and one misconception to address in the recording. Pilot sessions 01–04 before recording the advanced modules.

## Optional references for the instructor

The videos are background material. Check code against the current SDK guides before recording. The following index links directly to the lessons and videos listed in the Strands documentation.

- [Strands toolkit](https://strandsagents.com/) · [Python quickstart](https://strandsagents.com/docs/user-guide/sdk/quickstart/python/) · [TypeScript quickstart](https://strandsagents.com/docs/user-guide/sdk/quickstart/typescript/)
- [AgentCore service overview](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html) · [AgentCore CLI](https://github.com/aws/agentcore-cli)
- [Original workshop](https://github.com/ivanllorenten26/strands-agents-workshop/tree/main)

### Agent Fundamentals with Strands

- [Lesson 1: How agents really work](https://strandsagents.com/docs/learning/how-agents-really-work/) · [YouTube](https://www.youtube.com/watch?v=ZpXWGjISMs8)
- [Lesson 2: Switching model providers](https://strandsagents.com/docs/learning/switching-model-providers/) · [YouTube](https://www.youtube.com/watch?v=NAEX4ORLkbQ)
- [Lesson 3: Give your agent tools using MCP](https://strandsagents.com/docs/learning/give-your-agent-tools-using-mcp/) · [YouTube](https://www.youtube.com/watch?v=Pucmy0GZkeI)
- [Lesson 4: Adding callbacks & response streaming](https://strandsagents.com/docs/learning/adding-callbacks-and-response-streaming/) · [YouTube](https://www.youtube.com/watch?v=PtdHZBbm1Ys)
- [Lesson 5: Control your agent with hooks](https://strandsagents.com/docs/learning/control-your-agent-with-hooks/) · [YouTube](https://www.youtube.com/watch?v=Zamh36RWKz8)
- [Lesson 6: Agent plugins & skills](https://strandsagents.com/docs/learning/agent-plugins-and-skills/) · [YouTube](https://www.youtube.com/watch?v=dnChw1mfc5M)
- [Lesson 7: Improve agent reliability with Strands steering](https://strandsagents.com/docs/learning/improve-agent-reliability-with-strands-steering/) · [YouTube](https://www.youtube.com/watch?v=5rwTCUFV4Ak)
- [Lesson 8: Context engineering & conversation management](https://strandsagents.com/docs/learning/context-engineering-and-conversation-management/) · [YouTube](https://www.youtube.com/watch?v=6zbbYm902MQ)
- [Lesson 9: Persistent memory with session managers](https://strandsagents.com/docs/learning/persistent-memory-with-session-managers/) · [YouTube](https://www.youtube.com/watch?v=HqGIYRXo6WE)
- [Lesson 10: Multi-agent patterns: agents as tools](https://strandsagents.com/docs/learning/multi-agent-patterns-agents-as-tools/) · [YouTube](https://www.youtube.com/watch?v=_QcD5KBe3ZQ)
- [Lesson 11: Multi-agent patterns: graph workflows](https://strandsagents.com/docs/learning/multi-agent-patterns-graph-workflows/) · [YouTube](https://www.youtube.com/watch?v=jDeV2V5fJUQ)
- [Lesson 12: Multi-agent patterns: agent swarms](https://strandsagents.com/docs/learning/multi-agent-patterns-agent-swarms/) · [YouTube](https://www.youtube.com/watch?v=yG-5rIJoh_8)
- [Lesson 13: Evaluating agents](https://strandsagents.com/docs/learning/evaluating-agents/) · [YouTube](https://www.youtube.com/watch?v=rDtcfG4aZV4)
- [Lesson 14: Deploying agents to the cloud](https://strandsagents.com/docs/learning/deploying-agents-to-the-cloud/) · [YouTube](https://www.youtube.com/watch?v=S_ZRZFDJ6wE)
