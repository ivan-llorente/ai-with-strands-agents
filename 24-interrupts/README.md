# 24 · Interrupts and resumption

[Previous · 23](../23-skills/README.md) · [Teaching slides](../slides/24-interrupts.pdf) · [Project map](../syllabus.md)

## Is yesterday’s yes still valid?

The incident lead approves a ticket and closes the laptop. When the task resumes, the proposed title has changed. The approval history still says “yes”.

The next shift needs to know exactly which version was approved before it lets the assistant submit the ticket.

## Learning goal

Preserve the scope of consent across a pause.

## What you will learn

- Bind consent to request and explain how the result affects the next decision.
- Consume once using the evidence in a changed case.

## Exercise outcome

Resume an approved draft once, then require a fresh decision for a changed title.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

An interrupt pauses execution and gives the host a request identifier. A response resumes that specific request. Bind the verified reviewer, proposal version and content to the pending record. Consume the record once. A changed proposal requires a new decision.

```mermaid
flowchart LR
    A["Pending proposal"] --> B["Bind consent to request"]
    B --> C["Consume once"]
```

> [!TIP]
> Pause at **bind consent to request**. How does the SDK represent a pending interruption and what state is required to resume it? Use the official sections below to find the answer before you implement the check.

- [Strands · interrupts · hooks](https://strandsagents.com/docs/user-guide/sdk/interrupts/#hooks)
- [Strands · interrupts · session management](https://strandsagents.com/docs/user-guide/sdk/interrupts/#session-management)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Start with pending request A1 for a lead to investigate. Validate the response ID, title and consent. Send the same response twice and count accepted operations.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "id": "A1",
  "title": "Investigate",
  "yes": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 24-interrupts/starter.py 1` |
| TypeScript | `node 24-interrupts/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 24-interrupts/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

pending = {"A1":"Investigate"}
used = set()
def resume():
    key = x["id"]
    if key in used:
        return "USED"
    if key not in pending:
        return "UNKNOWN"
    if pending[key] != x["title"] or x["yes"] is not True:
        return "REVIEW"
    used.add(key)
    del pending[key]
    return "ACCEPT"
print(resume(), resume())
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 24-interrupts/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const pending = new Map([["A1","Investigate"]])
const used = new Set<string>()
function resume() {
  if (used.has(x.id)) return "USED"
  if (!pending.has(x.id)) return "UNKNOWN"
  if (pending.get(x.id) !== x.title || x.yes !== true) return "REVIEW"
  used.add(x.id)
  pending.delete(x.id)
  return "ACCEPT"
}
console.log(resume(), resume())
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
ACCEPT USED
REVIEW REVIEW
UNKNOWN UNKNOWN
```

The first valid response changes state. The second must find that approval spent.

</details>

## From the lab to the application

Use the SDK hook example to identify the interrupt ID and the response that resumes it. Compare with lesson 10’s blocking input. This exercise replays the host side of that exchange. It assumes a verified lead and a single worker. Production also needs durable, atomic consumption and target idempotency.


## Completion checklist

- [ ] I can explain the decision at **bind consent to request** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Two workers receive the reply simultaneously. What must be atomic in a shared store?

[Next · Which tools did we just give the agent?](../25-harness/README.md)
