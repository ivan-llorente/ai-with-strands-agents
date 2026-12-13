# 46 · Multimodal evidence

[Previous · 45](../45-routing/README.md) · [Teaching slides](../slides/46-multimodal.pdf) · [Project map](../syllabus.md)

## Which timestamp belongs to the chart?

Bea attaches a dashboard screenshot to the handover. Its green badge reads 0%. The current feed says 4.2%. If the team trusts the wrong reading, it could close an investigation too early.

Before asking a model to reconcile the two, we need to establish which service the image shows and when it was captured.

## Learning goal

Reconcile conflicting visual and structured sources.

## What you will learn

- Check the service and capture time before comparing readings.
- Distinguish an old screenshot from a conflicting current reading.

## Exercise outcome

Compare three transcribed dashboard readings with the checkout metrics (M1) captured at 09:10 UTC.

## Before the workshop

Multimodal input combines content such as an image and text. Faithfulness means a claim follows from its source. A faithful description of an old chart can still mislead the current shift. Compare the same service, date and observation window before comparing values.

```mermaid
flowchart LR
    A["Dashboard capture"] --> B["Align observation times"]
    B --> C["Cite or hold"]
```

> [!TIP]
> Which content carries the image, and what would a faithfulness evaluator check?

- [Strands · multimodal faithfulness evaluator · when to use](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/multimodal_faithfulness_evaluator/#when-to-use)
- [AWS · runtime invoke agent · runtime invoke multimodal](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-invoke-agent.html#runtime-invoke-multimodal)

![Checkout at 09:00 UTC](dashboard.svg)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Read the service, time and rate shown in `dashboard.svg`. Compare each sample in `cases.json` with the checkout metrics (M1) from 09:10 UTC on the same day. Flag older captures. If current readings disagree, pause the report until someone resolves the conflict.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can explain why a 09:00 screenshot cannot establish the rate at 09:10.
- [ ] I can explain what to do when two readings disagree at the same time.

**Review question.** How should your answer change if the capture has no timezone?

[Next · Did interrupting the voice stop the ticket?](../47-voice/README.md)
