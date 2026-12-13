# 46 · Multimodal evidence

[Previous · 45](../45-routing/README.md) · [Teaching slides](../slides/46-multimodal.pdf) · [Project map](../syllabus.md)

## Which timestamp belongs to the chart?

Bea attaches a dashboard screenshot to the handover. Its green badge reads 0%. The current feed says 4.2%. If the team trusts the wrong reading, it could close an investigation too early.

Before asking a model to reconcile the two, we need to establish which service the image shows and when it was captured.

## Learning goal

Reconcile conflicting visual and structured sources.

## What you will learn

- Align observation times and explain how the result affects the next decision.
- Cite or hold using the evidence in a changed case.

## Exercise outcome

Identify an old screenshot and cite the current measurement.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Multimodal input combines content such as an image and text. Faithfulness means a claim follows from its source. A faithful description of an old chart can still mislead the current shift. Compare the same service, date and observation window before comparing values.

```mermaid
flowchart LR
    A["Dashboard capture"] --> B["Align observation times"]
    B --> C["Cite or hold"]
```

> [!TIP]
> Pause at **align observation times**. Which content carries the image, and what would a faithfulness evaluator check? Use the official sections below to find the answer before you implement the check.

- [Strands · multimodal faithfulness evaluator · when to use](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/multimodal_faithfulness_evaluator/#when-to-use)
- [AWS · runtime invoke agent · runtime invoke multimodal](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-invoke-agent.html#runtime-invoke-multimodal)

![Checkout at 09:00 UTC](dashboard.svg)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Inspect dashboard.svg and transcribe its labels. Treat cases.json as three manual transcriptions on the same UTC day. Compare each to checkout M1 at 09:10. Flag earlier captures as old and hold conflicts. Cite M1 when reporting its rate.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "service": "checkout",
  "time": "09:00",
  "rate": 0
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 46-multimodal/starter.py 1` |
| TypeScript | `node 46-multimodal/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 46-multimodal/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["service"] != "checkout" or not x.get("time"):
    print("HOLD")
elif x["time"] < "09:10":
    print("OLD M1 4.2%")
elif x["time"] == "09:10" and x["rate"] == 4.2:
    print("MATCH M1 4.2%")
else:
    print("HOLD")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 46-multimodal/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

if (x.service !== "checkout" || !x.time) console.log("HOLD")
else if (x.time < "09:10") console.log("OLD M1 4.2%")
else if (x.time === "09:10" && x.rate === 4.2) console.log("MATCH M1 4.2%")
else console.log("HOLD")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
OLD M1 4.2%
MATCH M1 4.2%
HOLD
```

An older 0% can be accurate for its own window. A simultaneous disagreement needs investigation.

</details>

## From the lab to the application

Pass the image exported as PNG and the measurement as distinct inputs to a supported model using the invocation example. Ask for the two timestamps separately. Compare the transcription with yours before scoring the answer. The deterministic exercise begins after transcription.


## Completion checklist

- [ ] I can explain the decision at **align observation times** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** How should your answer change if the capture has no timezone?

[Next · Did interrupting the voice stop the ticket?](../47-voice/README.md)
