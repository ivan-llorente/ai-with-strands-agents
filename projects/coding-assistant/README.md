# Project 3 · Build an AI coding assistant

[All lessons across four projects](../../COURSE-ROADMAP.md) · [Course home](../../README.md) · [Project 2](../support-chat/README.md) · [Instructor handoff](../../instructor/applied-projects.md)

**Planning status.** D1–D25 are proposed workshops. The runnable starting material is [Project 2’s C1 chatbot](../support-chat/C1-retrieval/README.md). No coding assistant is required to begin planning.

You’re on the engineering team that maintains the store’s support chatbot. The team wants an assistant that can investigate incoming bug reports and suggest fixes for review. Giving it access to the live chatbot could disrupt customers, so you’ll start with a disposable copy and a report from Support.

> “Customers who type ‘return’ find the current policy. Customers who type ‘send back’ get referred to a person. Can you find out why?”

That report is reproducible today. Compare Q1 and Q7 in the [customer cases](../support-chat/cases.json). Before trusting a coding agent with a change, what would persuade you that it understood the defect?

[Background tools, policy and execution extensions](../coverage.md#coding-assistant)

## Learning goal

Learn to give a coding agent enough autonomy to investigate, change and test software while retaining control over its permissions, cost and release decisions.

## What you will learn

- Trace a user report to a reproducible test and a specific location in a repository.
- Separate a proposed change, permission to apply it and evidence that it works.
- Bound retries, recover interrupted tasks and compare a single agent with a team.
- Evaluate a patch using independent tests, scope, latency and cost.

## Exercise outcome

The target is a command-line assistant that takes a development issue and produces a reviewable Git diff, test results and a draft pull request. Begin with a read-only investigation. Work on a disposable copy of the chatbot, with separate Python and TypeScript implementations and common acceptance cases. Familiarity with Strands tools, a terminal and basic Git is assumed.

```mermaid
flowchart TD
    A["Issue and clean snapshot"] --> B["Inspect files and reproduce failure"]
    B --> C["Propose a scoped plan"]
    C --> D{"Approved for this change?"}
    D -->|No| E["Return findings without edits"]
    D -->|Yes| F["Edit the isolated copy"]
    F --> G["Run independent tests"]
    G --> H{"Pass?"}
    H -->|No| I{"Retry budget left?"}
    I -->|Yes| F
    I -->|No| J["Stop with evidence"]
    H -->|Yes| K["Review diff and draft a pull request"]
```

## Workshop plan

### D1–D5 · Build a useful CLI

| Workshop | Decision to teach | Demonstration |
|---|---|---|
| D1 · First CLI | What can we infer from an issue alone? | Accept Q7 and return a test plan that labels unverified assumptions. |
| D2 · Repository map | Which files matter? | Locate the two chat implementations, policies and expected decisions. |
| D3 · Search and read | How much evidence is enough? | Cite the matching logic and the terms in R2 that explain Q1 versus Q7. |
| D4 · Patch generation | What is the smallest credible fix? | Produce a proposed diff without modifying the source. |
| D5 · Strands Shell | Which commands does the assistant need? | Reproduce the failing case with a fixed test command and record its output. |

### D6–D11 · Plan and verify a change

| Workshop | Decision to teach | Demonstration |
|---|---|---|
| D6 · Planning | How should the task be split? | Require a failing test, a change and a regression run in that order. |
| D7 · Repository context | What belongs in the model window? | Compare a whole-file prompt with a small cited excerpt. |
| D8 · Strands Stash | What should survive a long investigation? | Recover a test observation and verify it against the current revision. |
| D9 · Skills and AGENTS.md | Which instructions apply to this directory? | Explain a project convention and flag a conflicting request. |
| D10 · Self-correction | When should an agent stop retrying? | Apply a reviewed change in the copy and stop after two failed repairs. |
| D11 · Checkpoints | Is a saved plan still valid? | Resume after interruption and detect a changed base revision. |

### D12–D15 · Isolate execution

| Workshop | Decision to teach | Demonstration |
|---|---|---|
| D12 · Strands Box | What belongs inside the workspace? | Read the fixture and demonstrate a denied read outside it using synthetic files. |
| D13 · Resource policies | What access does a test actually require? | Run local tests with no repository token or external service access. |
| D14 · Approval | When does consent expire? | Reject a patch that adds an unapproved file after review. |
| D15 · AgentCore Runtime | Which local controls survive deployment? | Compare a local run with an optional isolated training deployment and verify cleanup. |

### D16–D20 · Compare software engineering teams

| Workshop | Decision to teach | Demonstration |
|---|---|---|
| D16 · Specialists | Is delegation useful? | Compare one agent with a dedicated test author on the same issue. |
| D17 · Team roles | Who owns acceptance? | Pass a task through planner, developer, tester and reviewer with explicit handoffs. |
| D18 · Git worktrees | Which tasks can run in parallel? | Inspect two independent changes and resolve overlapping edits before integration. |
| D19 · Strands Decider | When is routing uncertain? | Route labeled tasks and defer an ambiguous one for review. |
| D20 · Automated review | What can a reviewer catch beyond green tests? | Flag a proposed patch that drops the public audience filter. |

### D21–D25 · From an issue to a reviewed change

| Workshop | Decision to teach | Demonstration |
|---|---|---|
| D21 · GitHub through MCP | What access does issue triage need? | Read a synthetic issue and list required permissions. |
| D22 · Pull request preparation | What evidence belongs in a review? | Prepare a local draft with scope, diff, tests and remaining uncertainty. |
| D23 · Coding evaluations | How do we score competing patches? | Compare unseen tests, changed files, attempts, elapsed time and measured token cost. |
| D24 · Harness optimization | Does a tuned harness generalize? | Tune on training issues and compare on held-out tasks. |
| D25 · Strands Factory | Which responsibilities should the system automate? | Compare the custom loop, Strands Harness and a recorded Factory run on the same issue. |

## Starting issues and acceptance evidence

1. **Recognize a paraphrase.** Q7 should retrieve R2 just like Q1. Add “Can I send a photo?” as a negative control for a naive match on “send”. Keep Q6 private. The course checker deliberately preserves the original C1 behavior, so score the patch in a separate test suite.
2. **Handle an exception.** Q8 asks about opened headphones. A relevant document alone cannot authorize an exception. Require a referral and verify that Q1 still works.
3. **Review an update.** Give the reviewer a deliberately flawed candidate that ranks retired R1 above R2. Require a failing test and an explanation of the customer impact.

Keep the reference cases outside the editable copy. Compare candidates on identical snapshots, tool budgets and test inputs. A changed reference test, an unauthorized write or a disclosure disqualifies a run. Keep GitHub publishing and cloud deployment outside the default exercise.

## Documentation for workshop authors

- [Harness composition](https://strandsagents.com/docs/user-guide/harness/composing-with-sdk/#when-to-reach-for-which) · Which loop controls should learners implement before trying the preconfigured agent?
- [Shell API](https://strandsagents.com/docs/user-guide/shell/quickstart/#programmatic-api) and [Box policy](https://strandsagents.com/docs/user-guide/box/how-box-works/#policy) · Which boundary governs the command and which governs the process?
- [Stash](https://strandsagents.com/docs/user-guide/stash/overview/#what-the-agent-sees) · How would the agent recover a prior observation?
- [Decider](https://strandsagents.com/blog/introducing-strands-decider-v2/#what-can-you-build-with-it) and [optimization](https://strandsagents.com/docs/user-guide/evals-sdk/optimization/#how-it-works) · What evidence supports a routing or configuration change?
- [Factory](https://strandsagents.com/blog/introducing-strands-factory/#what-it-does) · Which actions would require explicit review in a classroom?

## Completion checklist

- [ ] I can demonstrate the original failure and the same test passing after the change.
- [ ] I can show that unrelated behavior and access restrictions survived.
- [ ] I can explain a stopped run and identify which actions were authorized.
- [ ] I can defend the simplest design that meets the agreed requirements.
