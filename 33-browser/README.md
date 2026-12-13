# 33 · AgentCore Browser and Code Interpreter

[Previous · 32](../32-box-runtime/README.md) · [Teaching slides](../slides/33-browser.pdf) · [Project map](../syllabus.md)

## Which number did the customer see?

The worker passed its access checks. Support still has a screenshot showing zero payment errors when the feed was unavailable. The dashboard might have received a zero, or it might have turned an empty value into one.

We’ll compare what a customer could see in the browser with what we can calculate from the underlying data. That tells the team where to look for the defect.

## Learning goal

Choose between checking a rendered page and recomputing a value.

## What you will learn

- Recompute from counts and explain how the result affects the next decision.
- Compare representations using the evidence in a changed case.

## Exercise outcome

Compare a synthetic dashboard with a calculation that distinguishes zero from missing data.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A browser observes the rendered user experience. A code interpreter can recompute a metric from a data file in an isolated session. Save the displayed text before recalculating independently. Compare the same service and time range. No observations means the denominator is unavailable.

```mermaid
flowchart LR
    A["Dashboard label"] --> B["Recompute from counts"]
    B --> C["Compare representations"]
```

> [!TIP]
> Pause at **recompute from counts**. Which managed tool can inspect a rendered page and which can execute a calculation on the underlying data? Use the official sections below to find the answer before you implement the check.

- [AWS · browser tool](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-tool.html#browser-tool)
- [AWS · code interpreter tool · code interpreter overview](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-tool.html#code-interpreter-overview)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Compare a captured dashboard label with an independent calculation. Handle a missing feed and an actual zero separately. Retain the mismatch as evidence for the patch reviewer.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "service": "payments",
  "label": "0.0%",
  "errors": null,
  "requests": null
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 33-browser/starter.py 1` |
| TypeScript | `node 33-browser/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 33-browser/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

errors, requests = x["errors"], x["requests"]
valid = type(errors) is int and type(requests) is int and requests > 0 and 0 <= errors <= requests
rate = f"{100 * errors / requests:.1f}%" if valid else "unknown"
print(x["service"], rate, "MATCH" if rate == x["label"] else "MISMATCH")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 33-browser/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const {errors, requests} = x
const valid = Number.isInteger(errors) && Number.isInteger(requests) &&
  requests > 0 && errors >= 0 && errors <= requests
const rate = valid ? (100 * errors / requests).toFixed(1) + "%" : "unknown"
console.log(x.service, rate, rate === x.label ? "MATCH" : "MISMATCH")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
payments unknown MISMATCH
inventory 0.0% MATCH
checkout 4.2% MATCH
```

Missing telemetry and zero errors may look identical on a faulty dashboard.

</details>

## From the lab to the application

Open dashboard.html locally and compare each row with cases.json. For managed practice use a disposable training page reachable from AgentCore Browser and a synthetic data copy in Code Interpreter. Record the displayed text and calculated result separately. Stop both sessions. This local lab checks supplied captures without invoking either service.


## Completion checklist

- [ ] I can explain the decision at **recompute from counts** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If the dashboard and raw file cover different minutes, can their disagreement prove a calculation defect?

[Next · Would you accept the automated patch?](../34-factory/README.md)
