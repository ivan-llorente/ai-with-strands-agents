# Lab 03 · Investigate checkout

**Learning goal.** Learn to distinguish a requested action from an executed action by reading a trace.

**Exercise outcome.** Record the requests, results and stopping condition for three runs, then write a two-sentence handover.

Work in pairs. Choose one language. From the repository root, open a terminal in the lesson folder with `cd 03-agent-loop`. Use Python 3.12 or Node.js 24. No package installation, credentials or network calls are required.

**What you are running.** The function `choose` plays the model using fixed rules. This makes the program a deterministic workflow that simulates an agent transcript. It lets us isolate the host responsibilities. A real model may choose a different route.

## 1. Predict and run

Before each run, write down the number of tool requests and the number of actual executions.

| Scenario | Python | TypeScript |
|---|---|---|
| Normal | `python loop.py` | `node loop.ts` |
| Missing reading | `python loop.py --missing` | `node loop.ts --missing` |
| One call allowed | `python loop.py --limit` | `node loop.ts --limit` |

On Windows you can use `py -3.12` and on macOS or Linux `python3.12` in place of `python`.

## 2. Change one decision

Find the missing-data branch in `choose`. Have it request deployment history once before returning an unknown status. Use the presence of the deployments key to prevent a repeated request. Leave the host budget unchanged.

Run with both flags. Explain why the host now stops the run. Restore the original branch and compare. Never infer service health from a deploy timestamp.

## 3. Hand over the incident

Write two sentences for the incident lead. Include observed facts, remaining uncertainty and one useful follow-up. Exchange reports and underline any unsupported claim.

[Check your results](instructor.md) after the exercise.

[Next · Put the pieces together](../04-architecture/README.md)
