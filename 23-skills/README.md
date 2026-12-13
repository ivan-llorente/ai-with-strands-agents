# 23 · Skills and standard operating procedures

[Previous · 22](../22-steering/README.md) · [Teaching slides](../slides/23-skills.pdf) · [Project map](../syllabus.md)

## What should every handover contain?

The team has blocked unauthorized changes, but the incoming shift still repeats work. One handover omits the source of the reading. Another leaves out what still needs checking.

The team already has a procedure for writing handovers. How can the assistant use it when drafting a report without loading it for every quick metrics question?

## Learning goal

Turn a team procedure into reusable instructions.

## What you will learn

- Load reviewed procedure and explain how the result affects the next decision.
- Check cited evidence using the evidence in a changed case.

## Exercise outcome

Apply a handover skill to checkout and payments and flag a missing source.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A skill bundles a named task, a description and instructions. The description helps decide when to load it. A standard operating procedure specifies the work in order. A deterministic check can verify required evidence even when a model skips an instruction.

```mermaid
flowchart LR
    A["Handover request"] --> B["Load reviewed procedure"]
    B --> C["Check cited evidence"]
```

> [!TIP]
> Pause at **load reviewed procedure**. How does the agent discover the description before loading the full skill? Use the official sections below to find the answer before you implement the check.

- [Strands · skills · what are skills](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#what-are-skills)
- [Strands · skills · how skills work](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#how-skills-work)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Read the handover skill in this folder. Require M1 for a measured rate. When evidence is unavailable, state uncertainty. A friendly number with no source must trigger review.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **load reviewed procedure** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Should a skill that mentions approval be allowed to grant it?

[Next · Is yesterday’s yes still valid?](../24-interrupts/README.md)
