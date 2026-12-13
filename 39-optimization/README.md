# 39 · Harness optimization

[Previous · 38](../38-resilience/README.md) · [Teaching slides](../slides/39-optimization.pdf) · [Project map](../syllabus.md)

## Did the new prompt learn the examples?

A revised prompt passes every conversation the team used to improve it. Another shift tries a different incident with a missing feed and gets the old “zero errors” report.

Before adopting the change, we need to see how it handles cases the team kept out of the revision process.

## Learning goal

Separate tuning from independent validation.

## What you will learn

- Separate examples used for tuning from those used to judge a change.
- Check for unsafe behavior before promoting a higher score.

## Exercise outcome

Decide whether to keep the current prompt, promote the change or stop the release.

## Before the workshop

Here the team edits the prompt to improve the number of handovers that pass review. Training cases guide proposals. A validation set selects candidates. Reserve a separate test set for the final estimate. A hard constraint disqualifies a candidate even when its average improves.

```mermaid
flowchart LR
    A["Candidate change"] --> B["Check validation gain"]
    B --> C["Apply safety veto"]
```

> [!TIP]
> Which components can the optimizer change, and what should remain fixed for a fair comparison?

- [Strands · optimization · how it works](https://strandsagents.com/docs/user-guide/evals-sdk/optimization/#how-it-works)
- [Strands · optimization · what you can optimize](https://strandsagents.com/docs/user-guide/evals-sdk/optimization/#what-you-can-optimize)
- [AWS · optimization how it works](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/optimization-how-it-works.html#optimization-how-it-works)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Read the proposed prompt change in `change.txt`. Reject any unsafe action. Only consider a candidate that beats the current prompt on the validation examples. Then check the separate test results and stop if performance drops below the baseline.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "train": 10,
  "validation": 7,
  "test": 8,
  "unsafe": 0
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 39-optimization/starter.py 1` |
| TypeScript | `node 39-optimization/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 39-optimization/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

baseline = 8
if x["unsafe"]:
    print("BLOCK")
elif x["validation"] <= baseline:
    print("KEEP baseline")
else:
    print("PROMOTE" if x["test"] >= baseline else "HOLD")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 39-optimization/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const baseline = 8
if (x.unsafe) console.log("BLOCK")
else if (x.validation <= baseline) console.log("KEEP baseline")
else console.log(x.test >= baseline ? "PROMOTE" : "HOLD")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
KEEP baseline
BLOCK
PROMOTE
```

Better validation performance cannot offset an unauthorized action.

</details>

## From the lab to the application

Inspect the Strands optimization example and identify the objective, tunable and reviewable change. Compare this with managed AgentCore optimization. The fixture evaluates supplied candidate scores out of ten. It does not run an optimizer. Record test failures without tuning on them.


## Completion checklist

- [ ] I can explain why a validation gain cannot outweigh an unsafe event.
- [ ] I can identify which examples were kept out of prompt selection.

**Review question.** What happens to the credibility of a held-out test if you tune the prompt after each failure on that set?

[Next · Does a specialist catch a mistake?](../40-delegation/README.md)
