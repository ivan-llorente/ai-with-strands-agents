# 28 · Checkpoints and long-term memory

[Previous · 27](../27-retrieval/README.md) · [Teaching slides](../slides/28-checkpoints.pdf) · [Project map](../syllabus.md)

## Did the write survive the crash?

The lead approves an investigation ticket. The worker handling the request crashes before saving the reply. Its last saved state says “pending”, but the on-call engineer may already have received the ticket.

The next shift must resume the investigation without creating a duplicate. Which record can tell us whether the write took effect?

## Learning goal

Resume an interrupted task without creating a second ticket when the first request already succeeded.

## What you will learn

- Check whether an interrupted operation already has a receipt.
- Decide when to resume, create a ticket or wait for confirmation.

## Exercise outcome

Recover a pending ticket request using a saved checkpoint and a simulated ticket history.

## Before the workshop

A checkpoint restores progress within a task. Long-term memory carries facts across tasks. Neither guarantees exactly one write. Reconcile a stable operation ID with the target’s durable record before retrying. When the target cannot confirm its state, hold the request.

```mermaid
flowchart LR
    A["Saved operation"] --> B["Check target receipt"]
    B --> C["Reuse or pause"]
```

> [!TIP]
> Which state resumes a particular conversation and which state follows a user?

- [Strands · checkpoints and memory · checkpoints resume one conversation](https://strandsagents.com/docs/user-guide/harness/configure/checkpoints-and-memory/#checkpoints-resume-one-conversation)
- [Strands · checkpoints and memory · long term memory carry facts across conversations](https://strandsagents.com/docs/user-guide/harness/configure/checkpoints-and-memory/#long-term-memory-carry-facts-across-conversations)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Convert the worker’s progress to JSON and read it back. Look for the operation in the ticket history. Decide what to do if you find a receipt, confirm there is no ticket but approval is valid, or cannot read the history at all.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can explain why an unavailable ticket history is different from an empty one.
- [ ] I can show how a receipt prevents a duplicate ticket after a crash.

**Review question.** If the target created the ticket after the check but before retry, what operation must it implement atomically?

[Next · Which files belong in this answer?](../29-stash/README.md)
