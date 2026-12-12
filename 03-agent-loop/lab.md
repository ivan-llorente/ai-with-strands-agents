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

## Working solution

<details>
<summary>Compare the original runs and your handover</summary>

| Original run | Requests | Tool executions | Why it stopped |
|---|---:|---:|---|
| Normal | 2 | 2 | The chooser returned a recommendation. |
| Missing reading | 1 | 1 | The chooser reported unknown health. |
| One call allowed | 2 | 1 | The host refused the second call. |

**Example handover for the normal run.** “Checkout recorded 4.2% errors (M1) after the 08:55 UTC deployment (D1). The cause is unknown, so compare errors across versions before deciding on a rollback.”

</details>

<details>
<summary>Working solution · change the chooser in Python or TypeScript</summary>

Replace only the original `choose` function. Keep the host unchanged.

```python
def choose(history):
    if "metrics" not in history:
        return "metrics"
    if history["metrics"] == "unknown":
        if "deployments" not in history:
            return "deployments"
        return "Health unknown. Restore the metrics feed."
    if "deployments" not in history:
        return "deployments"
    return "Investigate. Cause unknown. No rollback authorized."
```

```typescript
function choose(history: Map<string, string>): string {
  if (!history.has("metrics")) return "metrics"
  if (history.get("metrics") === "unknown") {
    if (!history.has("deployments")) return "deployments"
    return "Health unknown. Restore the metrics feed."
  }
  if (!history.has("deployments")) return "deployments"
  return "Investigate. Cause unknown. No rollback authorized."
}
```

Run `python loop.py --missing` or `node loop.ts --missing`. The new branch requests D1 once. On the next turn the deployments key is present, so the chooser reports unknown health.

Now run `python loop.py --missing --limit` or `node loop.ts --missing --limit`. Both tracks should print the following trace.

```text
REQUEST metrics
RESULT unknown
REQUEST deployments
STOP tool budget reached
```

The host checks its budget after receiving the request and before invoking the tool. There is no second result. Restore the original [Python](loop.py) or [TypeScript](loop.ts) function after the exercise.

</details>

[Next · Put the pieces together](../04-architecture/README.md)
