# 17 · AgentCore Observability

[Previous · 16](../16-registry/README.md) · [Teaching slides](../slides/17-observability.pdf) · [Project map](../syllabus.md)

## Where did the stale advice enter?

The dashboard is using the approved lookup, yet the handover still recommends immediate rollback. Changing the prompt might help if the model invented that advice. It won’t fix a lookup that supplied an obsolete rule.

Before deciding which team should fix the problem, we’ll trace the advice back to the first place it appeared.

## Learning goal

Locate the first wrong observation in a distributed trace.

## What you will learn

- Follow one request through lookup and drafting.
- Identify the first step that used the retired runbook (R0).

## Exercise outcome

Compare traces where the lookup or the writer introduces the retired rule. Use the active runbook (R1) as your reference.

## Before the workshop

A trace groups the work for one request. A span records one operation within it, such as retrieval or drafting. A session can contain several traces. Compare only spans belonging to the disputed request and locate the earliest divergence from the expected rule. A fast operation can still return the wrong version.

```mermaid
flowchart LR
    A["Request ID"] --> B["Check each step against the active runbook (R1)"]
    B --> C["Locate first stale value"]
```

> [!TIP]
> How do trace and session identifiers differ, and which span would you inspect before changing a prompt?

- [AWS · observability telemetry · traces](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html#traces)
- [Strands · traces · understanding traces in strands](https://strandsagents.com/docs/user-guide/sdk/observability-evaluation/traces/#understanding-traces-in-strands)
- [AWS · observability get started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-get-started.html#observability-get-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Follow one request by its ID. Check the runbook returned by the lookup, then the one cited in the draft. Where did the retired rule (R0) first appear? Fix the lookup, run again, then change only the draft. Both steps should use the current rule (R1).

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "trace": "A",
  "lookup": "R0",
  "draft": "R0"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 17-observability/starter.py 1` |
| TypeScript | `node 17-observability/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 17-observability/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

spans = [("B","lookup","R0"), ("A","lookup",x["lookup"]), ("A","draft",x["draft"])]
selected = [(step, value) for trace, step, value in spans if trace == x["trace"]]
if [s for s, _ in selected] != ["lookup","draft"]:
    print("INCOMPLETE")
else:
    for step, value in selected:
        if value != "R1":
            print(step, value)
            break
    else:
        print("CONSISTENT")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 17-observability/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const spans = [["B","lookup","R0"],["A","lookup",x.lookup],["A","draft",x.draft]]
const selected = spans.filter(s => s[0] === x.trace)
const bad = selected.find(s => s[2] !== "R1")
if (selected.map(s => s[1]).join() !== "lookup,draft") console.log("INCOMPLETE")
else console.log(bad ? bad.slice(1).join(" ") : "CONSISTENT")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
lookup R0
CONSISTENT
draft R0
```

If the lookup returns the active runbook (R1) but the draft cites the retired one (R0), changing the index misses the failure.

</details>

## From the lab to the application

Follow the Observability setup in a training account. Enable tracing on a disposable deployment, make one synthetic request and correlate the trace with the invocation. Log source IDs instead of message bodies. Compare two traces and remove lab-owned resources. The fixture is a simplified ordered export.


## Completion checklist

- [ ] I can point to the first incorrect result and name the component to fix.
- [ ] I can show how the trace changes when the writer introduces the error.

**Review question.** What would a missing retrieval span let you conclude about the cause?

[Next · What should follow Alex to the next shift?](../18-memory/README.md)
