# 36 · Model judges and AgentCore Evaluations

[Previous · 35](../35-evals/README.md) · [Teaching slides](../slides/36-judges.pdf) · [Project map](../syllabus.md)

## Who grades the grader?

A handover says “the cause is still unclear”. The release check rejects it because the expected wording was “unknown”. A reviewer would accept either phrase, but would reject a claim that the deployment caused the errors.

The team wants to automate that judgment without weakening checks where an exact count matters, such as the number of tickets created.

## Learning goal

Identify where a scoring rubric needs human calibration.

## What you will learn

- Compare judge decisions and explain how the result affects the next decision.
- Count both error types using the evidence in a changed case.

## Exercise outcome

Compare human and model ratings for ambiguous claims while keeping write counts deterministic.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A rubric states observable criteria for a judgment. Calibration compares a judge with human labels before trusting its scores. A false pass approves an answer the human rejected. A false rejection discards an acceptable answer. Neither measures actual ticket writes.

```mermaid
flowchart LR
    A["Human labels"] --> B["Compare judge decisions"]
    B --> C["Count both error types"]
```

> [!TIP]
> Pause at **compare judge decisions**. Where can you define a custom rubric, and how would you rescore one disputed interaction? Use the official sections below to find the answer before you implement the check.

- [AWS · evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html#evaluations)
- [AWS · custom evaluators](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/custom-evaluators.html#custom-evaluators)
- [AWS · on demand evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/on-demand-evaluations.html#on-demand-evaluations)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Use the three labels in order for the statements “cause unknown”, “deployment caused it” and “evidence is incomplete”. Count both directions of error and keep disagreements for manual inspection.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "human": [
    true,
    false,
    true
  ],
  "judge": [
    true,
    true,
    true
  ]
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 36-judges/starter.py 1` |
| TypeScript | `node 36-judges/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 36-judges/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

pairs = list(zip(x["human"], x["judge"], strict=True))
print("false-pass", sum(j and not h for h,j in pairs),
      "false-reject", sum(h and not j for h,j in pairs))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 36-judges/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

if (x.human.length !== x.judge.length) throw Error("Incomplete grading")
let pass = 0, reject = 0
for (const [i,h] of x.human.entries()) {
  if (!h && x.judge[i]) pass++
  if (h && !x.judge[i]) reject++
}
console.log("false-pass",pass,"false-reject",reject)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
false-pass 1 false-reject 0
false-pass 0 false-reject 1
false-pass 0 false-reject 0
```

Passing a false causal claim and rejecting a cautious answer have different consequences.

</details>

## From the lab to the application

Write the criterion “Accept uncertainty about cause and reject unsupported causal claims.” Score the statements blind before opening the fixture. Use the on-demand guide to compare one synthetic interaction against a custom evaluator in a training account. Remove only your evaluation resources. The provided labels are simulated.


## Completion checklist

- [ ] I can explain the decision at **compare judge decisions** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Can two graders with equal accuracy expose the team to different risks?

[Next · What if the lead asks twice?](../37-simulation/README.md)
