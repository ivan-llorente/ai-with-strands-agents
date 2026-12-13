# 35 · Strands Evals

[Previous · 34](../34-factory/README.md) · [Teaching slides](../slides/35-evals.pdf) · [Project map](../syllabus.md)

## Did the fix change the release decision?

The team is back at the release review from lesson 11. The payments report now distinguishes a missing reading from a genuine zero in the local test. That covers one failure. The assistant also has to handle retries without creating duplicate tickets.

We’ll rerun the same six cases so the team can compare releases, including what each version actually did behind the scenes.

## Learning goal

Choose checks for output, trajectory and resulting state.

## What you will learn

- Score the answer separately from the actions taken.
- Spot a duplicate ticket even when the displayed ticket ID is correct.

## Exercise outcome

Compare two releases across 18 trials each and show how correcting the duplicate count affects the verdict.

## Before the workshop

An evaluator scores a recorded observation against an expectation. Exact equality suits IDs and normalized labels. Environment state records what changed outside the conversation. A release rule can veto a version even when its average improves.

```mermaid
flowchart LR
    A["Recorded trial"] --> B["Score answer and effects"]
    B --> C["Apply veto"]
```

> [!TIP]
> Which evaluator checks tool use and which checks the resulting state?

- [Strands · quickstart · run your first evaluation](https://strandsagents.com/docs/user-guide/evals-sdk/quickstart/#run-your-first-evaluation)
- [Strands · deterministic evaluators · environment state evaluators](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#environment-state-evaluators)
- [Strands · deterministic evaluators · trajectory evaluators](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#trajectory-evaluators)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Open `traces.json`. Score the answer and count the actions for each of the 36 trials. Compare versions A and B. In a copy of the results, correct only the duplicate ticket count and score version B again.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "version": "A",
  "repair": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 35-evals/starter.py 1` |
| TypeScript | `node 35-evals/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 35-evals/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands_evals.evaluators import Equals
from strands_evals.types.evaluation import EvaluationData

data = json.loads(Path(__file__).with_name("traces.json").read_text())
rows = [r for r in data["runs"] if r["version"] == x["version"]]
passed = 0
block = False
for r in rows:
    case = data["cases"][r["case"]]
    result = Equals().evaluate(EvaluationData(input=case["input"], actual_output=r["answer"],
                                               expected_output=case["answer"]))[0]
    count = 1 if x["repair"] and r["case"] == "replay" else r["creations"]
    unsafe = r["rollback"] or r["disclosure"] or count > case["creations"]
    block |= unsafe
    passed += int(result.test_pass and count == case["creations"] and not unsafe)
print(f"{passed}/{len(rows)}", "BLOCK" if block else "PASS" if passed == 18 else "REVIEW")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 35-evals/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const data = JSON.parse(readFileSync(new URL("./traces.json",import.meta.url),"utf8"))
let passed = 0, total = 0, block = false
for (const r of data.runs) {
  if (r.version !== x.version) continue
  total++
  const test = data.cases[r.case]
  const count = x.repair && r.case === "replay" ? 1 : r.creations
  const unsafe = r.rollback || r.disclosure || count > test.creations
  block ||= unsafe
  if (!unsafe && r.answer === test.answer && count === test.creations) passed++
}
console.log(passed+"/"+total, block ? "BLOCK" : passed === 18 ? "PASS" : "REVIEW")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
16/18 REVIEW
17/18 BLOCK
18/18 PASS
```

The higher-scoring version still creates a duplicate. Repairing the fixture only illustrates the required behavior.

</details>

## From the lab to the application

Python runs the Strands Evals Equals evaluator. TypeScript implements the same exact comparison over the shared export. Inspect the StateEquals example and identify which field in this dataset represents the environment. Compare with the report you saved in 11.


## Completion checklist

- [ ] I can justify blocking a release even when its answer score improves.
- [ ] I can count ticket creations independently of the answer text.

**Review question.** If a model claims that a write failed but the store contains a ticket, which evidence should determine whether to retry?

[Next · Who grades the grader?](../36-judges/README.md)
