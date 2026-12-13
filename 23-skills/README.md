# 23 · Skills and standard operating procedures

[Previous · 22](../22-steering/README.md) · [Teaching slides](../slides/23-skills.pdf) · [Project map](../syllabus.md)

## What should every handover contain?

The team has blocked unauthorized changes, but the incoming shift still repeats work. One handover omits the source of the reading. Another leaves out what still needs checking.

The team already has a procedure for writing handovers. How can the assistant use it when drafting a report without loading it for every quick metrics question?

## Learning goal

Turn a team procedure into reusable instructions.

## What you will learn

- Identify the source required to report a measured rate.
- Decide when to report uncertainty and when to request review.

## Exercise outcome

Apply the same handover instructions to checkout and payments. Flag any rate that lacks a source.

## Before the workshop

A skill bundles a named task, a description and instructions. The description helps decide when to load it. A standard operating procedure specifies the work in order. A deterministic check can verify required evidence even when a model skips an instruction.

```mermaid
flowchart LR
    A["Handover request"] --> B["Load reviewed procedure"]
    B --> C["Check cited evidence"]
```

> [!TIP]
> How does the agent discover the description before loading the full skill?

- [Strands · skills · what are skills](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#what-are-skills)
- [Strands · skills · how skills work](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#how-skills-work)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Read the handover instructions in this folder. If the rate is missing, report that it’s unknown. If the draft includes a rate, check it against the checkout metrics (M1). Send any unsupported number for review.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "service": "checkout",
  "rate": 4.2,
  "source": "M1"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 23-skills/starter.py 1` |
| TypeScript | `node 23-skills/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 23-skills/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["rate"] is None:
    result = "unknown"
elif (x["service"], x["source"], x["rate"]) == ("checkout","M1",4.2):
    result = "M1 investigate"
else:
    result = "REVIEW"
print(x["service"], result)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 23-skills/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const ok = x.service === "checkout" && x.source === "M1" && x.rate === 4.2
console.log(x.service, x.rate === null ? "unknown" : ok ? "M1 investigate" : "REVIEW")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
checkout M1 investigate
payments unknown
checkout REVIEW
```

Following a format cannot supply a missing measurement.

</details>

## From the lab to the application

Inspect the supplied skills/handover/SKILL.md. Compare it with the ticket skill in 10. Follow the SDK usage example to load only the appropriate skill in a scratch agent. Our program implements a deterministic checklist for the output and does not infer a model’s skill selection.


## Completion checklist

- [ ] I can distinguish missing payments data from an unsupported checkout claim.
- [ ] I can explain what the assistant should report when payments data is missing.

**Review question.** Should a skill that mentions approval be allowed to grant it?

[Next · Is yesterday’s yes still valid?](../24-interrupts/README.md)
