# 49 · Continuous delivery, cost and latency

[Previous · 48](../48-infrastructure/README.md) · [Teaching slides](../slides/49-delivery.pdf) · [Project map](../syllabus.md)

## Would you release a slower assistant?

The team can now recreate both versions of the service. They return the same reading, but one sometimes keeps the incident lead waiting longer. A slower response can prompt another engineer to start the same investigation.

Before comparing the measurements, the team needs to agree on acceptable wait times, running costs and when to restore the previous version.

## Learning goal

Define a release gate using quality, permissions and operating budgets.

## What you will learn

- Apply quality and budget limits and explain how the result affects the next decision.
- Hold or restore using the evidence in a changed case.

## Exercise outcome

Demonstrate a rejected build, compare measured latency and cost, and rehearse rollback.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A release gate is an automated decision with measurable limits. The nearest-rank 95th percentile is the sorted value at position ceil(0.95 × sample count), counting from one. With five samples it is the maximum. These classroom budgets use synthetic measurements and are too small for a production estimate.

```mermaid
flowchart LR
    A["Candidate samples"] --> B["Apply quality and budget limits"]
    B --> C["Hold or restore"]
```

> [!TIP]
> Pause at **apply quality and budget limits**. Where can you capture latency, and how can an endpoint point to an earlier version? Use the official sections below to find the answer before you implement the check.

- [Strands · metrics · agent loop metrics](https://strandsagents.com/docs/user-guide/sdk/observability-evaluation/metrics/#agent-loop-metrics)
- [AWS · agent runtime versioning · endpoint versioning](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html#endpoint-versioning)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Require 18 passing trials, zero violations, p95 at most 800 ms and mean cost at most 2 cents per call. Print p95 and mean cost. Hold a failing candidate before release and route back to v1 if v2 is already serving.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **apply quality and budget limits** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What would change if a single unauthorized action occurred on a very fast build?

[Next · Can you defend the release to the next shift?](../50-capstone/README.md)
