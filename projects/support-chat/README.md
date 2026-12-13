# Project 2 · Build a customer support chatbot

[All lessons across four projects](../../COURSE-ROADMAP.md) · [Course home](../../README.md) · [First workshop](C1-retrieval/README.md) · [Support cases](cases.json)

You’re joining the store’s customer support team. The returns window recently changed from 30 days to 14. Both versions still appear in search, so two colleagues can give different answers while each quotes a real document.

Your team wants a chatbot that can show customers the current rule and pass exceptions to a person. The incident team faced a similar problem with outdated procedures. Here the consequences are personal to the shopper.

> “My headphones arrived damaged. The box is open. Can I still return them?”

The shop has a return policy and a damaged-item procedure. Neither says whether the second overrides the first. A confident yes could promise a refund the support team cannot honor. A confident no could turn away a customer who needs help.

[Web chat, privacy and optional lookup extensions](../coverage.md#customer-support-chatbot)

## Learning goal

Design a support service that can explain where its answers came from, recognize gaps in its knowledge and justify the cost of delegating work to other agents.

## What you will learn

- Diagnose whether retrieval, generation or conversation history caused a bad answer.
- Keep public policy separate from an authenticated customer’s order details.
- Compare a single agent, a fixed sequence of steps and several ways to delegate work.
- Decide when to answer, clarify or transfer a conversation to a person.

## Exercise outcome

The target is a browser chat with streaming answers, inspectable sources and a human handoff, plus a comparison report for the architecture you would deploy. **C1 is available now as a terminal prototype.** C2–C9 are planned. This track has its own numbering and needs none of the incident assistant’s files.

Start here if you already know how to invoke a Strands agent, register tools and inspect a trace. Otherwise start with [lesson 06](../../06-tools/README.md) and work through [evaluation](../../11-evaluation/README.md). Use one language throughout or pair across Python and TypeScript.

## Project map

```mermaid
flowchart TD
    A["Customer message"] --> B["Chat service with session isolation"]
    B --> C["Retrieve current public policies"]
    B --> D["Authorized order lookup when needed"]
    C --> E["Single agent or candidate team"]
    D --> E
    E --> F{"Evidence sufficient?"}
    F -->|Yes| G["Answer with inspectable sources"]
    F -->|Ambiguous| H["Ask one clarifying question"]
    F -->|Unresolved| I["Transfer a minimal summary to support"]
    H --> B
```

The diagram shows the target design. In C1 the shop is fictional, the policies are local and every question stands alone. No account data or real refunds are involved.

| Workshop | Engineering decision | What to demonstrate |
|---|---|---|
| [C1 · Retrieval before generation](C1-retrieval/README.md) | Which passages can the chat use? | Compare a direct excerpt with an optional generated draft. Reject retired and staff-only passages. |
| C2 · A web chat | When can customers trust streamed text? | Display source excerpts, cancel a response and isolate two browser sessions. |
| C3 · Document ingestion | Where should a policy be split? | Ingest longer, versioned documents. Keep exceptions with their rules and remove stale passages on update. |
| C4 · Search quality | When do embeddings or hybrid search improve results? | Compare keyword, vector and hybrid search on paraphrases, then rerank results. Try Bedrock Knowledge Bases as an optional backend. |
| C5 · Conversational RAG | Which earlier facts belong in the next query? | Resolve “What if I opened it?” after a return question. Reset the conversation and check for leakage. |
| C6 · Private order data | Which facts require an authenticated tool? | Join a public policy to a simulated order owned by the caller. Deny a different customer’s request before lookup. |
| C7 · One agent or several? | Does delegation improve mixed questions? | Compare one agent, agents as tools and a fixed workflow with the same search results. |
| C8 · Graph or swarm? | Who should choose the next step? | Compare conditional routing with bounded handoffs, including a specialist timeout. |
| C9 · Support pilot | Which architecture should the shop operate? | Deploy a candidate on AgentCore Runtime in a training account, trace a disputed answer, rehearse human transfer and remove resources. |

## Connection to Project 3

The [coding assistant project](../coding-assistant/README.md) will investigate the Q7 paraphrase failure in a frozen copy of C1. Keep the original customer cases as an independent benchmark. Students can complete the support track without building the coding assistant.

[Instructor notes for continuing with C2](../../instructor/applied-projects.md)

## Architecture experiment

Use [the same cases](cases.json) for each candidate. First freeze the retrieved passages, model, customer context, tool permissions and total budget. Change only coordination. Then repeat with search enabled to measure the whole service. Keep the tests separate so a better search result cannot be mistaken for better delegation.

| Candidate | Question to investigate | Evidence to collect |
|---|---|---|
| Single agent | Can one assistant use policy and order tools reliably? | Baseline decisions and tool calls |
| [Agents as tools](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agents-as-tools/#the-concept-agents-as-tools) | Does a coordinator know when to consult a returns specialist? | Missed and unnecessary delegations |
| [Workflow](https://strandsagents.com/docs/user-guide/sdk/multi-agent/workflow/#pass-results-from-one-agent-to-the-next) | Does always retrieving, drafting and checking help? | Errors caught and extra steps on simple questions |
| [Graph](https://strandsagents.com/docs/user-guide/sdk/multi-agent/graph/#conditional-edges) | Does an explicit branch prevent unsupported exceptions? | Path taken when policy is missing |
| [Swarm](https://strandsagents.com/docs/user-guide/sdk/multi-agent/swarm/#how-swarms-work) | Can specialists choose the next owner within a fixed handoff limit? | Repeated transfers, timeouts and unresolved cases |

Run each case three times per candidate with fresh sessions. Record the expected decision, actual decision, supporting passages, unsupported promises, time to first text, total time, calls and measured cost. Mark unavailable measurements as unknown. Compare retrieval hit rate separately from answer correctness. A leaked private record or an invented approval blocks release. Prefer the simplest candidate that meets the agreed requirements. Add unseen cases before drawing conclusions. The shared examples are a classroom comparison, not a production benchmark.

## Completion checklist

- [ ] I can show the evidence a customer saw and explain an abstention.
- [ ] I can demonstrate that a second customer cannot retrieve the first customer’s record.
- [ ] I can justify a design with a comparison against one agent, including cost and failure cases.
- [ ] I can transfer an unresolved request without promising a refund.

[Start C1 · Which policy can the chatbot quote?](C1-retrieval/README.md)
