# Building GenAI Applications with Strands Agents and Amazon Bedrock AgentCore

[Slide gallery, PDFs and editable sources](../slides/README.md)

For every new session, use the [lesson template](lesson-template.md). Pair each learning objective with a workshop task and a check the learner can perform independently. State the expected deliverable before the first exercise.

**Instructor outline · Draft 01 · English · Python and TypeScript**

For engineers moving into application development with generative AI. No previous Python, TypeScript, AWS or machine learning experience is assumed. Learners should be able to navigate files and explain a familiar engineering process.

**Course promise.** Given a service incident, build an assistant that can look up evidence, explain uncertainty and propose a next step. Demonstrate what it did, what it cost and which actions it could take. Defend the decision to ship or hold it.

## Teaching prompts for the foundations

In lesson 03, pause before the first SDK snippet for the [framework, SDK and harness slides](../slides/03-framework-sdk-harness.pdf). Allow six minutes. Ask learners to annotate the trace and name the component enforcing the limit. If they say the model, replay the last request and ask which line in the host checked the budget.

Use the opening question before showing the solution. Give learners time to write down a prediction. In a recording, invite them to pause before the reveal.

| Lesson | Ask aloud | Listen for | Follow up |
|---|---|---|---|
| [00](../00-welcome/README.md) | “Which record proves errors are rising?” | A learner cites the one available sample. | “What earlier sample would make that comparison possible?” |
| [01](../01-first-program/README.md) | “What changes if we keep the error count and double the traffic?” | Someone expects the same rate. | “Which variable changed? Predict the result before you run it.” |
| [02](../02-evidence/README.md) | “What happens if the program treats every missing value as zero?” | A blank dashboard becomes a healthy service. | “Which two records would now look identical?” |
| [03](../03-agent-loop/lab.md) | “Here is our first agent. Who asks for D1, and who can refuse?” | Someone equates a request with an execution. | “Point to the last result in the limited trace. Which component stopped the run?” |
| [04](../04-architecture/README.md) | “Where does the loop run after deployment?” | Learners place the loop inside the model. | “If the model stays the same, which code moved off the laptop?” |

## The story we will teach

> It’s 09:15. A colleague asks, “Is checkout down? Should we roll back?” Yesterday’s runbook says to roll back after a failed deployment. This morning’s dashboard shows errors. Can you tell whether the two are related?

Start with a tiny program that prints one observation. Keep that program as the first tool. Add a model when the team needs a readable handover. Add an agent when the right follow-up query depends on what the first query returns. Introduce cloud services when a second team needs to use the application safely.

**Shared case file.** All exercises use synthetic data. At 09:10 UTC checkout recorded 42 errors in 1,000 requests (M1). The last deploy was at 08:55 (D1). Runbook R1 calls for investigation above 2% errors and requires an incident lead to approve rollback. No evidence establishes the cause. The payments feed is unavailable. A missing feed must never become a healthy reading.

**Two delivery tracks.** Choose one language. Use the same JSON inputs, expected decisions and demo checklist in both. Show the common design first, then offer separate short code walkthroughs. In a mixed group, pair across languages for contract reviews. A solo instructor can demonstrate one implementation live and supply a recorded walkthrough for the other. Verify SDK support per release. Use an application-level implementation or a labelled instructor demo when a feature only exists in one SDK.

**Pacing.** Orientation 00 is a ten-minute introduction. Teach 01–12 as the first standalone course. The [full project map](../syllabus.md#project-1-across-50-sessions) extends to session 50. Assign the reading asynchronously or deliver it before the workshop. Use the time estimates in each published lesson. For planned sessions, budget 20 minutes for theory and 60–90 minutes for practice, with extra time for account setup and cleanup.

## Act I · From an empty folder to an architecture

### 00 · Orientation

Open the [incident brief](../00-welcome/README.md). Ask learners to keep their first draft. Listen for claims that the error rate is rising. Ask which earlier reading would support that statement.

### 01 · Run your first program

Use the [setup guide](../01-first-program/README.md). Spend 10 minutes locating the files, 25 verifying one runtime, 20 running the script, 20 changing the numbers and 15 troubleshooting with a partner. Ask learners to point to the calculation and explain who decides whether to investigate. Then change 42 failures to 20 with the same traffic. Listen for “exactly 2%” and “the rule says above 2%”. Return to this calculation when the agent calls the metrics tool in lesson 06.

### 02 · Evidence for a language model

Show the [two dashboards](../02-evidence/README.md). Ask what the incoming engineer would do differently after reading “zero payment errors” and “no payment data”. Spend 15 minutes reading the file and tracing the loop, 20 completing the function, 15 testing the inputs, 15 writing the prompt and 10 comparing handovers. Ask which fact comes from the program and which comes from the runbook. No model is called.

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

For meetings 05–12 use the opening question as the first slide. After the two theory chapters, reserve 10 minutes for a prediction, 45 for pair programming, 20 for an unexpected input and 15 for a demo and debrief. Rotate driver and reviewer. Save one working snapshot and one failing test for the next meeting.

### Preparation for sessions 05–07

Follow [setup](../SETUP.md) before class. Test the default path without credentials. Both Strands SDKs execute real tools with a scripted provider in 06 and 07. The draft in 05 is synthetic. Only opt into live inference with an approved training profile and budget. Never assess model quality from a scripted run.

Use each four-slide deck for the 20-minute reading or group briefing. Keep 10 minutes for predictions, 45 for implementation, 20 for a changed input and 15 for review. In a solo session, write the prediction before running the code.

### 05 · Can the model write a trustworthy handover?

[Lab 05](../05-bedrock/README.md) · [Slides](../slides/05-bedrock.pdf)

Ask “Can valid JSON contain a false measurement?” Listen for a claim that checking the ID proves the value. Swap 4.2% for 9.9% while retaining M1. Ask which comparison caught it. Accept a rejected live draft if the learner can show why it failed. Use three local edits instead of paid runs when offline.

**Theory.** Explain requests, responses, model selection, credentials and token cost. Then compare a prompt with a validated response schema.

**Workshop.** Send M1 and D1 to a Bedrock model. Ask for observations, unknowns and sources. Compare three runs. Remove D1 and check for invented deployment claims.

**Evidence.** A repeatable request and a validator that rejects unrecognized source IDs. Save the original responses as a baseline.

### 06 · When should the application choose a tool?

Optional 15-minute detour · [Zod and Pydantic](../extras/runtime-validation/README.md) · [Slides](../slides/runtime-validation.pdf). Ask “Does a valid service name prove that service exists?” If learners conflate a schema check with a successful lookup, compare catalog with a numeric service name. Ask which request should reach the tool.

[Lab 06](../06-tools/README.md) · [Slides](../slides/06-tools.pdf)

Ask “Which line proves D1 was read?” If learners point to REQUEST, show the unregistered starter. The SDK may log a missing tool, but both tracks lack a deployments RESULT. Ask why the fixture can end normally. Follow up with a one-turn run and distinguish a turn cap from a tool-call quota.

**Theory.** Explain tool names, descriptions and schemas. Trace the difference between selecting a tool and executing its implementation.

**Workshop.** Install the Strands SDK in the selected track. Expose the session 02 function and a deployment lookup. Compare the resulting conversation with the role-play. Request a nonexistent service.

**Evidence.** A transcript showing a valid tool request, the actual result and a grounded answer. Cap repeated calls and demonstrate a controlled stop.

### 07 · Can a user tell what is happening?

[Lab 07](../07-streaming/README.md) · [Slides](../slides/07-streaming.pdf)

**Open with the screen, before showing any terminology.** Run the solution with `--final-only`. Ask someone to play the incident lead and say when they know a check has started. Repeat without the flag. Ask which version completed more work. Both run the same lookup. Only the visibility changed.

**35 min · Show progress.** Have pairs add the missing draft handler. If learners confuse yielding a value with displaying it, use the [two-message exercise](../extras/async-iteration/README.md). Ask them to move the wait and predict the result.

**20 min · Challenge the status.** Ask “Which output would you show an incident lead?” Listen for reliance on STOP alone. Run the two-timeout case and trace the variable that controls VERIFIED. Ask whether cancellation and a timeout should both cause another attempt. The starter deliberately reports false success, so label it as faulty before showing it.

**35 min · Recover or stop.** Contrast a second attempt after a deadline with a second attempt after cancellation. End by asking for the exact sentence the incident lead should hear. Accept a clear unknown status. Reject any inference that the service is down solely because the lookup failed.

**Workshop.** Stream progress to a terminal. Delay the metrics response, then simulate a timeout. Add a bounded retry for reads and a clear failure message.

**Evidence.** A user sees progress, can cancel and never sees a timeout reported as a successful check.

### 08 · Which runbook should the assistant trust?

[Lab 08](../08-runbooks/README.md) · [Slides](../slides/08-runbooks.pdf)

Ask “If the retired rule is cited accurately, did the system work?” Listen for a correct citation being treated as current guidance. Reverse the records and then make both active. Ask which component should stop drafting. Show the server filter before the protocol code.

**Theory.** Explain retrieval, chunking and source provenance. Contrast searching documents with invoking a service through MCP.

**Workshop.** Search two versioned runbooks, cite the active version and expose the lookup through an MCP server. Insert an outdated recommendation into the older document.

**Evidence.** The answer cites R1, reports the threshold and does not treat document text as permission to act.

### 09 · What should survive a restart?

[Lab 09](../09-sessions/README.md) · [Slides](../slides/09-sessions.pdf)

Ask “What should Bea remember about Alex?” Listen for a suggestion to use the incident ID alone. Start the faulty version with --save and repeat with --bea using synthetic data only. Compare the same two runs after the repair. Ask which field should follow Alex across incidents and why.

**Theory.** Explain context limits and summarization. Compare session persistence with long-term preferences and retrieval of shared documents.

**Workshop.** Resume incident A after a restart. Start incident B for another user. Add a preferred handover format, then remove it.

**Evidence.** A resumes with the correct facts. B sees none of A’s private notes. A deletion test confirms the preference is gone.

### 10 · Who is allowed to approve an action?

[Lab 10](../10-approval/README.md) · [Slides](../slides/10-approval.pdf)

Ask “How many times did the hook allow the tool and how many tickets exist?” Listen for anyone counting approvals as writes. Replay with a changed title and ask which trusted value blocked it. The CLI role flag is a classroom fixture. Demonstrate the difference between one process and two independent stores.

**Theory.** Describe hooks, interventions and reusable skills. Separate a user’s request, an authenticated role and a permitted action.

**Workshop.** Build a simulated ticket submission with a preview and approval step. Reject a viewer, accept an authorized lead and replay the same approval twice. Never connect to a real rollback endpoint.

**Evidence.** One simulated ticket, a record of the decision and zero duplicate submissions.

## Act III · Measure and operate the application

### 11 · How would we know a change made things worse?

[Lab 11](../11-evaluation/README.md) · [Slides](../slides/11-evaluation.pdf)

**Ask aloud.** “The assistant says T-1 twice. How many tickets exist?” Hide the creation counts at first. Take a vote on the higher score, then show B’s second replay. Watch for learners equating the number of calls with the number of writes.

**Workshop.** Give one partner the replies and the other the effects. Have them reconcile disagreements before coding. Ask what changing a prompt in a static transcript can demonstrate. A controlled rerun would need fresh observations. These fixtures carry no cost or latency telemetry.

**Evidence.** Each team names a missed requirement for A, the blocking trial for B and the first divergent tool. Ask how they would detect a missing trial.

### 12 · Can another team run our agent?

[Lab 12](../12-runtime/README.md) · [Slides](../slides/12-runtime.pdf) · [Optional AWS lab](../12-runtime/aws.md)

**Ask aloud.** “The server says Healthy. Can I tell the incident lead that checkout is healthy?” Ask for a measurement. Revisit lesson 02 when someone interprets catalog as zero errors.

**Workshop.** Demonstrate GET first. Break the agent path in a scratch server and repeat GET before trying POST. Swap client and server roles. Ask which failure would be visible to a monitor that only checks readiness.

**Evidence.** Collect the three responses, a 502 with a successful health check and the restored checkout result. In an AWS cohort, pre-provision scoped roles and budgets, compare a new session and check both deletion confirmations before closing.

## Instructor plan for sessions 13–50

Use the [advanced workshops](../syllabus.md#advanced-workshops) and [facilitation notes](advanced.md) for the learning goal and workshop evidence for each meeting. Carry the synthetic incident forward even when you change tools. Give teams a clean starting snapshot at each transition.

| Sessions | Ask aloud | Misconception to test | Evidence to carry forward |
|---|---|---|---|
| 13–18 | “The viewer can find the ticket tool. Can they use it?” | Discovery grants permission. | A denied request and an unchanged store. |
| 19–24 | “Will the schema catch a made-up percentage?” | Valid JSON establishes the facts. | A well-formed false claim and its rejection. |
| 25–29 | “After a long shift, where can we recover R1?” | A summary preserves every condition. | A recovered passage with its source. |
| 30–34 | “How do we distinguish a missing feed from a healthy one?” | A green test for missing data also proves zero works. | Two tests, one for each state, and a reviewed patch. |
| 35–39 | “Did we tune on the same examples we used to judge the result?” | Improvement on familiar cases guarantees transfer. | A held-out report with separate safety checks. |
| 40–44 | “What did the reviewer catch that one agent missed?” | More agents guarantee better results. | A comparison with the single-agent baseline. |
| 45–47 | “If the speaker stops talking, what stopped running?” | Ending audio cancels every pending action. | An event trace showing the actual stop. |
| 48–50 | “Which observation would make you stop the release?” | An average score can outweigh a prohibited action. | A release decision, rollback rehearsal and cleanup record. |

**Preparing the isolated workshop.** Start from the payments transcript in 11. Supply a disposable reporting module with a deliberate zero fallback and synthetic inputs. Keep the correct baseline outside the copy. Ask learners to show the failure before revealing a candidate patch. Use a recorded Factory example with a prepared diff. No student needs write access to a shared repository. Bring the regression cases into 35 even if the group skips the coding workshop.

**Capstone review.** Give pairs an unseen incident and swap reviewers. Solo learners can use a sealed input and compare against a reference after recording their decision. Preserve the same six acceptance cases. Require a trace, a permission decision, a measured comparison and a shutdown demonstration. Record simulated actions and any unverified cloud steps explicitly.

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

## Project 2 · Customer support chat

[Project map](../projects/support-chat/README.md) · [C1 workshop](../projects/support-chat/C1-retrieval/README.md) · [Slides](../slides/C1-retrieval.pdf)

**Entry check.** Ask the group to point to a model invocation and a tool result in a previous trace. Return to lesson 06 if they cannot distinguish the two. Experienced teams can start directly with the shop policies.

**Ask aloud.** “The customer has already opened the headphones. Which words in R2 promise a refund?” Listen for a learner treating a correct citation as proof of eligibility. Show Q1, Q7 and Q8 side by side. Ask where each answer first went wrong. For a recording, pause before showing the retrieved ID.

**Facilitation.** Give the shopper the eight questions and the reviewer the policy file. Switch roles after Q4. Save the two known failures as the baseline for C4. In a self-paced run, predict the IDs before comparing the transcript. The offline excerpt path tests retrieval only. Mark live generation as untested unless the team actually invoked a model.

**Architecture comparison.** Keep a copy of the exact evidence and a single-agent trace before changing coordination in C7–C8. Give the same context and total budget to each team. A valid conclusion is that the single agent wins. Ask which specific failure justified adding a specialist.

## Project 3 · AI coding assistant

[Workshop plan](../projects/coding-assistant/README.md) · [Resume C2 or D1](applied-projects.md)

Start with the shopper’s Q7 complaint. Ask learners to distinguish a plausible explanation from a reproduced failure. Use a frozen chatbot copy so students can inspect a real example without changing the course baseline. A successful demonstration includes the original failing case, independent regression results and a scoped diff. Keep external publication separate from drafting a pull request.

## Project 4 · Enterprise agent platform

[Platform plan](../projects/enterprise-platform/README.md) · [E1 preparation](applied-projects.md#e1--does-finding-a-tool-authorize-a-call) · [Capability map](../projects/coverage.md)

Ask “Can the support team see a tool it cannot invoke?” Let the catalog owner and the resource owner decide separately. Repeat with the same prompt and a different verified tenant. Listen for learners treating a session label as proof of identity. For the final review, change only one application version and require evidence that the others still work.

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
