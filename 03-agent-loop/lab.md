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

Check [Strands invocation limits](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#invocation-limits). The exercise counts tool executions only. Check which limits the SDK offers before assuming the two behave identically.

## 2. Change one decision

Use [Python dictionary membership](https://docs.python.org/3.12/tutorial/datastructures.html#dictionaries) or [TypeScript Map.has](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map#map.prototype.has) to check whether a previous lookup already produced a result.

Copy `loop.py` to `solution.py` or `loop.ts` to `solution.ts`. Work in that copy. Find the missing-data branch in `choose`. Have it request deployment history once before returning an unknown status. Use the presence of the deployments key to prevent a repeated request. Leave the host budget unchanged.

Run with both flags. Explain why the host now stops the run. Compare with the unchanged original. Never infer service health from a deploy timestamp.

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
<summary>Working solution · Python</summary>

Save as `solution.py` in `03-agent-loop` and run `python solution.py --missing --limit` from that folder. Keep the original file for comparison.

```python
"""A scripted stand-in for a model, with a separate host loop."""
import sys


def metrics(missing):
    return "unknown" if missing else f"{100 * 42 / 1000:.1f}% (M1)"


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

def run(missing=False, budget=2):
    tools = {"metrics": lambda: metrics(missing), "deployments": lambda: "08:55 UTC (D1)"}
    history = {}
    calls = 0
    while True:
        action = choose(history)
        if action not in tools:
            print("ANSWER", action)
            return
        print("REQUEST", action)
        if calls >= budget:
            print("STOP tool budget reached")
            return
        calls += 1
        history[action] = tools[action]()
        print("RESULT", history[action])


if __name__ == "__main__":
    run("--missing" in sys.argv, 1 if "--limit" in sys.argv else 2)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Save as `solution.ts` in `03-agent-loop` and run `node solution.ts --missing --limit` from that folder. Keep the original file for comparison.

```typescript
// A scripted stand-in for a model, with a separate host loop.
function metrics(missing: boolean): string {
  return missing ? "unknown" : `${(100 * 42 / 1000).toFixed(1)}% (M1)`
}

function choose(history: Map<string, string>): string {
  if (!history.has("metrics")) return "metrics"
  if (history.get("metrics") === "unknown") {
    if (!history.has("deployments")) return "deployments"
    return "Health unknown. Restore the metrics feed."
  }
  if (!history.has("deployments")) return "deployments"
  return "Investigate. Cause unknown. No rollback authorized."
}

function run(missing: boolean, budget: number) {
  const tools = new Map<string, () => string>([
    ["metrics", () => metrics(missing)],
    ["deployments", () => "08:55 UTC (D1)"]
  ])
  const history = new Map<string, string>()
  let calls = 0
  while (true) {
    const action = choose(history)
    const tool = tools.get(action)
    if (!tool) {
      console.log("ANSWER", action)
      return
    }
    console.log("REQUEST", action)
    if (calls >= budget) {
      console.log("STOP tool budget reached")
      return
    }
    calls++
    const result = tool()
    history.set(action, result)
    console.log("RESULT", result)
  }
}

run(process.argv.includes("--missing"), process.argv.includes("--limit") ? 1 : 2)
```

</details>

<details>
<summary>Expected output · the modified chooser</summary>

Run `python solution.py --missing` or `node solution.ts --missing`. The new branch requests the deployment log (D1) once. On the next turn the deployments key is present, so the chooser reports unknown health.

Now run `python solution.py --missing --limit` or `node solution.ts --missing --limit`. Both tracks should print the following trace.

```text
REQUEST metrics
RESULT unknown
REQUEST deployments
STOP tool budget reached
```

The host checks its budget after receiving the request and before invoking the tool. There is no second result. Compare with the original [Python](loop.py) or [TypeScript](loop.ts) function.

</details>

[Next · Put the pieces together](../04-architecture/README.md)
