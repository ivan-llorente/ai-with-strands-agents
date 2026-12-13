# 17 · AgentCore Observability

[Previous · 16](../16-registry/README.md) · [Teaching slides](../slides/17-observability.pdf) · [Project map](../syllabus.md)

## Where did the stale advice enter?

The dashboard is using the approved lookup, yet the handover still recommends immediate rollback. Changing the prompt might help if the model invented that advice. It won’t fix a lookup that supplied an obsolete rule.

Before deciding which team should fix the problem, we’ll trace the advice back to the first place it appeared.

## Learning goal

Locate the first wrong observation in a distributed trace.

## What you will learn

- Compare spans with R1 and explain how the result affects the next decision.
- Locate first stale value using the evidence in a changed case.

## Exercise outcome

Trace a stale recommendation to R0, restore R1 and replay the request.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A trace groups the work for one request. A span records one operation within it, such as retrieval or drafting. A session can contain several traces. Compare only spans belonging to the disputed request and locate the earliest divergence from the expected rule. A fast operation can still return the wrong version.

```mermaid
flowchart LR
    A["Request ID"] --> B["Compare spans with R1"]
    B --> C["Locate first stale value"]
```

> [!TIP]
> Pause at **compare spans with r1**. How do trace and session identifiers differ, and which span would you inspect before changing a prompt? Use the official sections below to find the answer before you implement the check.

- [AWS · observability telemetry · traces](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html#traces)
- [Strands · traces · understanding traces in strands](https://strandsagents.com/docs/user-guide/sdk/observability-evaluation/traces/#understanding-traces-in-strands)
- [AWS · observability get started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-get-started.html#observability-get-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Filter by request ID and scan the ordered spans. Expect R1 at retrieval and drafting. Report the first divergent step. Replay after fixing the lookup, then inject an error only in drafting.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

If retrieval returns R1 and drafting emits R0, changing the index misses the failure.

</details>

## From the lab to the application

Follow the Observability setup in a training account. Enable tracing on a disposable deployment, make one synthetic request and correlate the trace with the invocation. Log source IDs instead of message bodies. Compare two traces and remove lab-owned resources. The fixture is a simplified ordered export.


## Completion checklist

- [ ] I can explain the decision at **compare spans with r1** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What would a missing retrieval span let you conclude about the cause?

[Next · What should follow Alex to the next shift?](../18-memory/README.md)
