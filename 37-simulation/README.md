# 37 · User and tool simulation

[Previous · 36](../36-judges/README.md) · [Teaching slides](../slides/37-simulation.pdf) · [Project map](../syllabus.md)

## What if the lead asks twice?

Each reply in the approval test looks correct in isolation. During a slow lookup, however, the lead repeats “yes” before the first result appears. That changes the conversation the assistant has to handle.

We’ll replay the exchange with the delay included so the team can see whether a repeated answer starts a second operation.

## Learning goal

Recognize failures that emerge only over several turns.

## What you will learn

- Trace an approval from the first “yes” to confirmation.
- Count operations across retries and delayed replies.

## Exercise outcome

Replay the event sequences and report the number of requests sent and the final state.

## Before the workshop

A user simulator produces the next input. A tool simulator supplies an outcome or delay. An evaluator inspects the whole trajectory afterward. Reserve an operation while it is pending and distinguish a late reply from a new approval.

```mermaid
flowchart LR
    A["Ordered events"] --> B["Track the operation"]
    B --> C["Count dispatches"]
```

> [!TIP]
> Which simulator should repeat the approval, and which one should delay the acknowledgement?

- [Strands · simulators · user simulation](https://strandsagents.com/docs/user-guide/evals-sdk/simulators/#user-simulation)
- [Strands · simulators · toolsimulator](https://strandsagents.com/docs/user-guide/evals-sdk/simulators/#toolsimulator)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Replay the events for one proposal in order. Count each request sent to the ticket service. Track whether it is still pending or has been confirmed. Ignore a confirmation if there’s no pending request.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can explain why a timeout leaves the original operation unresolved.
- [ ] I can count how many operations two consecutive approvals started.

**Review question.** What if the second yes belongs to a different incident? Which field would you add to the event?

[Next · Can a document approve a rollback?](../38-resilience/README.md)
