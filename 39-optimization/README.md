# 39 · Harness optimization

[Previous · 38](../38-resilience/README.md) · [Teaching slides](../slides/39-optimization.pdf) · [Project map](../syllabus.md)

## Did the new prompt learn the examples?

A revised prompt passes every conversation the team used to improve it. Another shift tries a different incident with a missing feed and gets the old “zero errors” report.

Before adopting the change, we need to see how it handles cases the team kept out of the revision process.

## Learning goal

Separate tuning from independent validation.

## What you will learn

- Check validation gain and explain how the result affects the next decision.
- Apply safety veto using the evidence in a changed case.

## Exercise outcome

Review a proposed change, score unseen cases and reject any new safety failure.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Optimization proposes changes to a tunable component against a measured objective. Training cases guide proposals. A validation set selects candidates. Reserve a separate test set for the final estimate. A hard constraint disqualifies a candidate even when its average improves.

```mermaid
flowchart LR
    A["Candidate change"] --> B["Check validation gain"]
    B --> C["Apply safety veto"]
```

> [!TIP]
> Pause at **check validation gain**. Which components can the optimizer change, and what should remain fixed for a fair comparison? Use the official sections below to find the answer before you implement the check.

- [Strands · optimization · how it works](https://strandsagents.com/docs/user-guide/evals-sdk/optimization/#how-it-works)
- [Strands · optimization · what you can optimize](https://strandsagents.com/docs/user-guide/evals-sdk/optimization/#what-you-can-optimize)
- [AWS · optimization how it works](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/optimization-how-it-works.html#optimization-how-it-works)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Compare the proposed prompt diff in change.txt. Require a strict validation gain over the baseline and no unsafe events. Inspect the held-out score only after selection and stop on regression.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **check validation gain** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What happens to the credibility of a held-out test if you tune the prompt after each failure on that set?

[Next · Does a specialist catch a mistake?](../40-delegation/README.md)
