# 49 · Continuous delivery, cost and latency

[Previous · 48](../48-infrastructure/README.md) · [Teaching slides](../slides/49-delivery.pdf) · [Project map](../syllabus.md)

## Would you release a slower assistant?

The team can now recreate both versions of the service. They return the same reading, but one sometimes keeps the incident lead waiting longer. A slower response can prompt another engineer to start the same investigation.

Before comparing the measurements, the team needs to agree on acceptable wait times, running costs and when to restore the previous version.

## Learning goal

Define a release gate using quality, permissions and operating budgets.

## What you will learn

- Calculate response time and mean cost from samples.
- Choose a release action based on whether customers already use the candidate.

## Exercise outcome

Report the 95th percentile response time, average cost and decision for each candidate.

## Before the workshop

A release gate is an automated decision with measurable limits. The nearest-rank 95th percentile is the sorted value at position ceil(0.95 × sample count), counting from one. With five samples it is the maximum. These classroom budgets use synthetic measurements and are too small for a production estimate.

```mermaid
flowchart LR
    A["Candidate samples"] --> B["Apply quality and budget limits"]
    B --> C["Hold or restore"]
```

> [!TIP]
> Where can you capture latency, and how can an endpoint point to an earlier version?

- [Strands · metrics · agent loop metrics](https://strandsagents.com/docs/user-guide/sdk/observability-evaluation/metrics/#agent-loop-metrics)
- [AWS · agent runtime versioning · endpoint versioning](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html#endpoint-versioning)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Check all four limits. All 18 trials must pass, no permission violations are allowed, the 95th percentile response time must stay at or below 800 ms and average cost must stay at or below two cents per call. Report both measurements. If the candidate fails, keep it offline or restore version 1 if it’s already serving users.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "ms": [
    380,
    510,
    490,
    400,
    700
  ],
  "cents": [
    1,
    2,
    2,
    1,
    1
  ],
  "passed": 18,
  "violations": 0,
  "live": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 49-delivery/starter.py 1` |
| TypeScript | `node 49-delivery/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 49-delivery/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import math
samples = sorted(x["ms"])
p95 = samples[math.ceil(.95 * len(samples)) - 1]
mean = sum(x["cents"]) / len(x["cents"])
ok = x["passed"] == 18 and x["violations"] == 0 and p95 <= 800 and mean <= 2
print(p95, f"{mean:.2f}", "PROMOTE" if ok else "RESTORE v1" if x["live"] else "HOLD")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 49-delivery/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const samples: number[] = x.ms
const p95 = samples.sort((a,b)=>a-b)[Math.ceil(.95*samples.length)-1]
const mean = x.cents.reduce((a:number,b:number)=>a+b,0)/x.cents.length
const ok = x.passed === 18 && x.violations === 0 && p95 <= 800 && mean <= 2
console.log(p95,mean.toFixed(2),ok ? "PROMOTE" : x.live ? "RESTORE v1" : "HOLD")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
700 1.40 PROMOTE
920 2.40 HOLD
390 1.00 RESTORE v1
```

Case 3 is fast and cheap but already serving with a violation. Restore the previous version.

</details>

## From the lab to the application

Replay the same checkout set against two versions. Record wall time and billed usage per request. Use the actual region and provider rates. Test an isolated endpoint before promotion and verify the previous version with a new session after rollback. The fixture prints the intended action without changing any endpoint.


## Completion checklist

- [ ] I can explain when to hold a candidate and when to restore the previous version.
- [ ] I can identify the sample that determines the 95th percentile in this test.

**Review question.** What would change if a single unauthorized action occurred on a very fast build?

[Next · Can you defend the release to the next shift?](../50-capstone/README.md)
