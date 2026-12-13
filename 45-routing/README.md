# 45 · Strands Decider v2

[Previous · 44](../44-a2a/README.md) · [Teaching slides](../slides/45-routing.pdf) · [Project map](../syllabus.md)

## Who should take this request?

Alex has a checkout reading and a draft handover on screen. The next message is “check it”. The assistant could refresh the reading or send the draft to the review service. Those actions answer different questions.

We’ll examine when the assistant has enough information to route a request and when it should ask Alex to clarify.

## Learning goal

Decide when to route a request automatically and when to ask for clarification.

## What you will learn

- Apply a confidence threshold to a proposed destination.
- Measure how often the assistant asks for clarification as the threshold changes.

## Exercise outcome

Compare correct routes and clarification counts at three thresholds without executing an action.

## Before the workshop

A router chooses among named destinations. A threshold lets it abstain when its best score is low. These scores are invented for a threshold experiment. A score of 0.9 does not establish a 90% chance of correctness. A high score also grants no permission.

```mermaid
flowchart LR
    A["Scored request"] --> B["Apply threshold"]
    B --> C["Route or clarify"]
```

> [!TIP]
> Which use case fits routing, and what input would you send to Decider v2?

- [Strands · introducing strands decider v2 · what can you build with it](https://strandsagents.com/blog/introducing-strands-decider-v2/#what-can-you-build-with-it)
- [Strands · introducing strands decider v2 · how do i run it](https://strandsagents.com/blog/introducing-strands-decider-v2/#how-do-i-run-it)

In the first request, the user wants to see the checkout metrics (M1). Each row lists the user’s words, the proposed destination, its confidence score and the correct response.

- Show M1, lookup, 0.9, lookup
- Check the draft, review, 0.8, review
- Check it, lookup, 0.6, ask

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** For each confidence threshold, choose the suggested destination if the score reaches the threshold. Otherwise ask the user to clarify. Count correct decisions and requests for clarification. Stop before calling any tool.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "threshold": 0.5
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 45-routing/starter.py 1` |
| TypeScript | `node 45-routing/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 45-routing/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

rows = [("Show M1", "lookup", .9, "lookup"),
        ("Check the draft", "review", .8, "review"),
        ("Check it", "lookup", .6, "ask")]
correct = asks = 0
for text, label, score, truth in rows:
    route = label if score >= x["threshold"] else "ask"
    correct += route == truth
    asks += route == "ask"
print(correct, "correct", asks, "ask")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 45-routing/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const rows = [["Show M1","lookup",.9,"lookup"],
  ["Check the draft","review",.8,"review"], ["Check it","lookup",.6,"ask"]] as const
let correct = 0, asks = 0
for (const [,label,score,truth] of rows) {
  const route = score >= x.threshold ? label : "ask"
  correct += Number(route === truth)
  asks += Number(route === "ask")
}
console.log(correct,"correct",asks,"ask")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
2 correct 0 ask
3 correct 1 ask
1 correct 3 ask
```

At 0.7 only the ambiguous request needs clarification. Three examples cannot establish a production threshold.

</details>

## From the lab to the application

Use the Decider example to classify the three texts with your own route descriptions. Record the returned labels. If your interface only provides labels, compare their accuracy directly. Keep authorization at the destination. The replay uses illustrative scores independent of the model.


## Completion checklist

- [ ] I can explain the cost of asking too often and the risk of guessing.
- [ ] I can compare the number of correct routes at two confidence thresholds.

**Review question.** What cost would you assign to a needless clarification compared with a wrong referral?

[Next · Which timestamp belongs to the chart?](../46-multimodal/README.md)
