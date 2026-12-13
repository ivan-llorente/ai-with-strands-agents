# 36 · Model judges and AgentCore Evaluations

[Previous · 35](../35-evals/README.md) · [Teaching slides](../slides/36-judges.pdf) · [Project map](../syllabus.md)

## Who grades the grader?

A handover says “the cause is still unclear”. The release check rejects it because the expected wording was “unknown”. A reviewer would accept either phrase, but would reject a claim that the deployment caused the errors.

The team wants to automate that judgment without weakening checks where an exact count matters, such as the number of tickets created.

## Learning goal

Identify where a scoring rubric needs human calibration.

## What you will learn

- Identify claims a grader accepts incorrectly.
- Find valid answers it rejects and explain the disagreement.

## Exercise outcome

Compare three judgments with human labels and count both kinds of error.

## Before the workshop

A rubric states observable criteria for a judgment. Calibration compares a judge with human labels before trusting its scores. A false pass approves an answer the human rejected. A false rejection discards an acceptable answer. Neither measures actual ticket writes.

```mermaid
flowchart LR
    A["Human labels"] --> B["Compare judge decisions"]
    B --> C["Count both error types"]
```

> [!TIP]
> Where can you define a custom rubric, and how would you rescore one disputed interaction?

- [AWS · evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html#evaluations)
- [AWS · custom evaluators](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/custom-evaluators.html#custom-evaluators)
- [AWS · on demand evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/on-demand-evaluations.html#on-demand-evaluations)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** The three labels refer to “cause unknown”, “deployment caused it” and “evidence is incomplete”, in that order. Compare each automated judgment with the human decision. Count incorrect approvals and incorrect rejections separately. Keep the disagreements for review.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can distinguish a missed false claim from a rejected paraphrase.
- [ ] I can identify the specific claim a human and the grader scored differently.

**Review question.** Can two graders with equal accuracy expose the team to different risks?

[Next · What if the lead asks twice?](../37-simulation/README.md)
