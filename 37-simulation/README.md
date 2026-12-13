# 37 · User and tool simulation

[Previous · 36](../36-judges/README.md) · [Teaching slides](../slides/37-simulation.pdf) · [Project map](../syllabus.md)

## What if the lead asks twice?

Each reply in the approval test looks correct in isolation. During a slow lookup, however, the lead repeats “yes” before the first result appears. That changes the conversation the assistant has to handle.

We’ll replay the exchange with the delay included so the team can see whether a repeated answer starts a second operation.

## Learning goal

Recognize failures that emerge only over several turns.

## What you will learn

- Track the operation and explain how the result affects the next decision.
- Count dispatches using the evidence in a changed case.

## Exercise outcome

Reproduce a repeated approval request and a delayed tool response in a scripted conversation.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A user simulator produces the next input. A tool simulator supplies an outcome or delay. An evaluator inspects the whole trajectory afterward. Reserve an operation while it is pending and distinguish a late reply from a new approval.

```mermaid
flowchart LR
    A["Ordered events"] --> B["Track the operation"]
    B --> C["Count dispatches"]
```

> [!TIP]
> Pause at **track the operation**. Which simulator should repeat the approval, and which one should delay the acknowledgement? Use the official sections below to find the answer before you implement the check.

- [Strands · simulators · user simulation](https://strandsagents.com/docs/user-guide/evals-sdk/simulators/#user-simulation)
- [Strands · simulators · toolsimulator](https://strandsagents.com/docs/user-guide/evals-sdk/simulators/#toolsimulator)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Replay the ordered events for one proposal. Count dispatches and distinguish pending from confirmed. Ignore a response when no operation is pending.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "events": [
    "yes",
    "yes",
    "ack"
  ]
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 37-simulation/starter.py 1` |
| TypeScript | `node 37-simulation/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 37-simulation/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

state, calls = "idle", 0
for event in x["events"]:
    if event == "yes" and state == "idle":
        state = "pending"
        calls += 1
    elif event == "ack" and state == "pending":
        state = "confirmed"
print(calls, state)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 37-simulation/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

let state = "idle", calls = 0
for (const event of x.events) {
  if (event === "yes" && state === "idle") {
    state = "pending"
    calls++
  } else if (event === "ack" && state === "pending") state = "confirmed"
}
console.log(calls,state)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
1 confirmed
1 pending
0 idle
```

A timeout leaves the operation unresolved. A second dispatch could duplicate it.

</details>

## From the lab to the application

Use the ActorSimulator and ToolSimulator examples to sketch separate scripts. Hold the user sequence fixed and move the tool response. The lab replays exact events to make timing failures repeatable without model calls.


## Completion checklist

- [ ] I can explain the decision at **track the operation** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What if the second yes belongs to a different incident? Which field would you add to the event?

[Next · Can a document approve a rollback?](../38-resilience/README.md)
