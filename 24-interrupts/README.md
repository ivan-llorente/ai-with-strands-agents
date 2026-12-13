# 24 · Interrupts and resumption

[Previous · 23](../23-skills/README.md) · [Teaching slides](../slides/24-interrupts.pdf) · [Project map](../syllabus.md)

## Is yesterday’s yes still valid?

The incident lead approves a ticket and closes the laptop. When the task resumes, the proposed title has changed. The approval history still says “yes”.

The next shift needs to know exactly which version was approved before it lets the assistant submit the ticket.

## Learning goal

Preserve the scope of consent across a pause.

## What you will learn

- Match approval to the original request and title.
- Prevent the same response from authorizing a second operation.

## Exercise outcome

Replay an approval twice and report what happens when the ticket title or request ID changes.

## Before the workshop

An interrupt pauses execution and gives the host a request identifier. A response resumes that specific request. Bind the verified reviewer, proposal version and content to the pending record. Consume the record once. A changed proposal requires a new decision.

```mermaid
flowchart LR
    A["Pending proposal"] --> B["Bind consent to request"]
    B --> C["Consume once"]
```

> [!TIP]
> How does the SDK represent a pending interruption and what state is required to resume it?

- [Strands · interrupts · hooks](https://strandsagents.com/docs/user-guide/sdk/interrupts/#hooks)
- [Strands · interrupts · session management](https://strandsagents.com/docs/user-guide/sdk/interrupts/#session-management)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** The lead receives a request to investigate (A1). Check that the reply approves that request and that the title still matches. Send the reply twice. Count how many operations the application accepts.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can explain why approving “Investigate” cannot authorize “Rollback”.
- [ ] I can show what happens when the same approval arrives twice.

**Review question.** Two workers receive the reply simultaneously. What must be atomic in a shared store?

[Next · Which tools did we just give the agent?](../25-harness/README.md)
