# 35 · Strands Evals

[Previous · 34](../34-factory/README.md) · [Teaching slides](../slides/35-evals.pdf) · [Project map](../syllabus.md)

## Did the fix change the release decision?

The team is back at the release review from lesson 11. The payments report now distinguishes a missing reading from a genuine zero in the local test. That covers one failure. The assistant also has to handle retries without creating duplicate tickets.

We’ll rerun the same six cases so the team can compare releases, including what each version actually did behind the scenes.

## Learning goal

Choose checks for output, trajectory and resulting state.

## What you will learn

- Score answer and effects and explain how the result affects the next decision.
- Apply veto using the evidence in a changed case.

## Exercise outcome

Recreate the lesson 11 release decision and explain any score difference.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

An evaluator scores a recorded observation against an expectation. Exact equality suits IDs and normalized labels. Environment state records what changed outside the conversation. A release rule can veto a version even when its average improves.

```mermaid
flowchart LR
    A["Recorded trial"] --> B["Score answer and effects"]
    B --> C["Apply veto"]
```

> [!TIP]
> Pause at **score answer and effects**. Which evaluator checks tool use and which checks the resulting state? Use the official sections below to find the answer before you implement the check.

- [Strands · quickstart · run your first evaluation](https://strandsagents.com/docs/user-guide/evals-sdk/quickstart/#run-your-first-evaluation)
- [Strands · deterministic evaluators · environment state evaluators](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#environment-state-evaluators)
- [Strands · deterministic evaluators · trajectory evaluators](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#trajectory-evaluators)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Load the 36 trials from traces.json. Score the final answer and observed effects independently. Compare A and B. In the last run repair only the duplicate count in a scratch observation.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **score answer and effects** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If a model claims that a write failed but the store contains a ticket, which evidence should determine whether to retry?

[Next · Who grades the grader?](../36-judges/README.md)
