# 45 · Strands Decider v2

[Previous · 44](../44-a2a/README.md) · [Teaching slides](../slides/45-routing.pdf) · [Project map](../syllabus.md)

## Who should take this request?

Alex has a checkout reading and a draft handover on screen. The next message is “check it”. The assistant could refresh the reading or send the draft to the review service. Those actions answer different questions.

We’ll examine when the assistant has enough information to route a request and when it should ask Alex to clarify.

## Learning goal

Decide when to route a request automatically and when to ask for clarification.

## What you will learn

- Apply threshold and explain how the result affects the next decision.
- Route or clarify using the evidence in a changed case.

## Exercise outcome

Compare routing thresholds on labeled lookup, review and ambiguous requests. Keep authorization separate.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A router chooses among named destinations. A threshold lets it abstain when its best score is low. These scores are invented for a threshold experiment. A score of 0.9 does not establish a 90% chance of correctness. A high score also grants no permission.

```mermaid
flowchart LR
    A["Scored request"] --> B["Apply threshold"]
    B --> C["Route or clarify"]
```

> [!TIP]
> Pause at **apply threshold**. Which use case fits routing, and what input would you send to Decider v2? Use the official sections below to find the answer before you implement the check.

- [Strands · introducing strands decider v2 · what can you build with it](https://strandsagents.com/blog/introducing-strands-decider-v2/#what-can-you-build-with-it)
- [Strands · introducing strands decider v2 · how do i run it](https://strandsagents.com/blog/introducing-strands-decider-v2/#how-do-i-run-it)

Use these (text, proposal, score, correct route) rows for every run.

- Show M1, lookup, 0.9, lookup
- Check the draft, review, 0.8, review
- Check it, lookup, 0.6, ask

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** For each threshold count exact matches and clarification requests. Route scores at or above the threshold to the proposed destination. Otherwise ask. Never execute the proposal.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **apply threshold** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What cost would you assign to a needless clarification compared with a wrong referral?

[Next · Which timestamp belongs to the chart?](../46-multimodal/README.md)
