# 21 · Parallel tools and discovery

[Previous · 20](../20-providers/README.md) · [Teaching slides](../slides/21-parallel.pdf) · [Project map](../syllabus.md)

## Can the agent start two reads at once?

The incident lead needs both the error rate and the latest deployment time. When the metrics service is slow, the assistant leaves the deployment history waiting even though it already knows which service to check.

Starting both reads together could save time. What should happen if the assistant has only one call left?

## Learning goal

Recognize independent reads and respect a shared call limit.

## What you will learn

- Identify which lookups can start independently.
- Enforce a shared call limit before starting either lookup.

## Exercise outcome

Time the checkout metrics (M1) and deployment log (D1) lookups together and one at a time.

## Before the workshop

Independent reads need no result from each other. Concurrent execution lets their waiting time overlap. Decide how many calls you can make before starting either one. Keep each result with its source so that a fast reply can’t be mistaken for the first request.

```mermaid
flowchart LR
    A["Available reads"] --> B["Admit independent calls"]
    B --> C["Restore source order"]
```

> [!TIP]
> Which executor overlaps calls, and which ordering guarantee matters for reporting?

- [Strands · executors · concurrent executor](https://strandsagents.com/docs/user-guide/sdk/tools/executors/#concurrent-executor)
- [Strands · executors · event ordering](https://strandsagents.com/docs/user-guide/sdk/tools/executors/#event-ordering)
- [Python · run awaitables concurrently](https://docs.python.org/3.12/library/asyncio-task.html#asyncio.gather) · [TypeScript · Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all#description)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Read the delays for the checkout metrics (M1) and deployment log (D1). Select the requests in that order until you reach the call limit. Run them one at a time, then together. Measure both runs and print the results in the same order, even if the second request finishes first.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "delay": {
    "M1": 80,
    "D1": 10
  },
  "limit": 2
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 21-parallel/starter.py 1` |
| TypeScript | `node 21-parallel/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 21-parallel/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import asyncio
import time

async def read(name):
    await asyncio.sleep(x["delay"][name] / 1000)
    return name

async def main():
    names = [s for s in ("M1","D1") if s in x["delay"]][:max(0,x["limit"])]
    start = time.perf_counter()
    sequential = [await read(s) for s in names]
    middle = time.perf_counter()
    parallel = await asyncio.gather(*(read(s) for s in names))
    print("seconds", middle-start, time.perf_counter()-middle, file=sys.stderr)
    assert parallel == sequential
    print(" ".join(parallel) or "STOP")

asyncio.run(main())
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 21-parallel/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { setTimeout as wait } from "node:timers/promises"
const names = ["M1","D1"].filter(s => s in x.delay).slice(0, Math.max(0,x.limit))
async function read(s: string) { await wait(x.delay[s]); return s }
const start = performance.now()
const sequential = []
for (const s of names) sequential.push(await read(s))
const middle = performance.now()
const parallel = await Promise.all(names.map(read))
console.error("ms", middle-start, performance.now()-middle)
if (parallel.join() !== sequential.join()) throw Error("Source order")
console.log(parallel.join(" ") || "STOP")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
M1 D1
M1
STOP
```

Finishing first gives a source no extra authority. Compare elapsed time separately.

</details>

## From the lab to the application

In the Strands executor examples compare the sequential and concurrent settings. Trace start and finish events using the same two independent read tools from lesson 06. Our lab exercises real timers with synthetic latencies. Measure several runs and report ranges instead of asserting an exact duration.


## Completion checklist

- [ ] I can show which lookup runs when only one call remains and why elapsed time alone cannot tell me.
- [ ] I can compare the time spent waiting for two independent reads.

**Review question.** Would you still start both jobs if the second were a rollback requiring evidence from the first?

[Next · What if advice is ignored?](../22-steering/README.md)
