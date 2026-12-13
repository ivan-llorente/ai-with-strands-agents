# 28 · Checkpoints and long-term memory

[Previous · 27](../27-retrieval/README.md) · [Teaching slides](../slides/28-checkpoints.pdf) · [Project map](../syllabus.md)

## Did the write survive the crash?

The lead approves an investigation ticket. The worker handling the request crashes before saving the reply. Its last saved state says “pending”, but the on-call engineer may already have received the ticket.

The next shift must resume the investigation without creating a duplicate. Which record can tell us whether the write took effect?

## Learning goal

Decide what to restore after a failure and what to remember for later.

## What you will learn

- Check target receipt and explain how the result affects the next decision.
- Reuse or pause using the evidence in a changed case.

## Exercise outcome

Restart mid-investigation without repeating an approved effect.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A checkpoint restores progress within a task. Long-term memory carries facts across tasks. Neither guarantees exactly one write. Reconcile a stable operation ID with the target’s durable record before retrying. When the target cannot confirm its state, hold the request.

```mermaid
flowchart LR
    A["Saved operation"] --> B["Check target receipt"]
    B --> C["Reuse or pause"]
```

> [!TIP]
> Pause at **check target receipt**. Which state resumes a particular conversation and which state follows a user? Use the official sections below to find the answer before you implement the check.

- [Strands · checkpoints and memory · checkpoints resume one conversation](https://strandsagents.com/docs/user-guide/harness/configure/checkpoints-and-memory/#checkpoints-resume-one-conversation)
- [Strands · checkpoints and memory · long term memory carry facts across conversations](https://strandsagents.com/docs/user-guide/harness/configure/checkpoints-and-memory/#long-term-memory-carry-facts-across-conversations)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Serialize and reload a checkpoint. Look up its operation in the target snapshot. Distinguish an existing receipt, a confirmed absence with valid approval and an unavailable ledger.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "op": "A",
  "ledger": {
    "A": "T-1"
  },
  "approved": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 28-checkpoints/starter.py 1` |
| TypeScript | `node 28-checkpoints/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 28-checkpoints/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

checkpoint = json.loads(json.dumps({"pending":x["op"]}))
key = checkpoint["pending"]
ledger = x["ledger"]
if ledger is None:
    print("HOLD")
elif key in ledger:
    print("REUSE", ledger[key])
elif x["approved"]:
    ledger[key] = "T-1"
    print("CREATE", ledger[key])
else:
    print("HOLD")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 28-checkpoints/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const checkpoint = JSON.parse(JSON.stringify({ pending:x.op }))
const key = checkpoint.pending
const ledger = x.ledger
if (ledger === null) console.log("HOLD")
else if (Object.hasOwn(ledger,key)) console.log("REUSE", ledger[key])
else if (x.approved) {
  ledger[key] = "T-1"
  console.log("CREATE", ledger[key])
} else console.log("HOLD")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
REUSE T-1
CREATE T-1
HOLD
```

No reply from the target is weaker evidence than confirmation that no ticket exists.

</details>

## From the lab to the application

Compare the restored operation with the replay in lesson 10. Run a second process against the saved target fixture. In a production implementation use an atomic conditional write keyed by the operation ID. The JSON round trip models recovery without crash durability or locking.


## Completion checklist

- [ ] I can explain the decision at **check target receipt** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If the target created the ticket after the check but before retry, what operation must it implement atomically?

[Next · Which files belong in this answer?](../29-stash/README.md)
