# 26 · Context windows

[Previous · 25](../25-harness/README.md) · [Teaching slides](../slides/26-context.pdf) · [Project map](../syllabus.md)

## Which instruction fell out of view?

During a long incident the dashboard sends a dozen updates. The assistant still quotes the latest reading but stops mentioning that rollback needs lead approval. The rule is visible in the saved conversation.

To diagnose the omission, we need to see which parts of that conversation actually reached the model on its latest turn.

## Learning goal

Recognize when trimming or summarizing history changes a decision.

## What you will learn

- Identify which instruction disappears when older messages are dropped.
- Check whether a summary preserves the original approval requirement.

## Exercise outcome

Compare the last two messages with a summary and the latest message. Mark where lead approval is still explicit.

## Before the workshop

The context window bounds the input the model can use in one request. A sliding window keeps recent messages. A summary compresses earlier information but can omit a condition. A pinned rule must come from a trusted source. Neither history strategy replaces authorization at the target.

```mermaid
flowchart LR
    A["Long conversation"] --> B["Trim or summarize"]
    B --> C["Recover approval condition"]
```

> [!TIP]
> When will the context manager reduce history and how does it estimate remaining space?

- [Strands · built in modes · automatic context management](https://strandsagents.com/docs/user-guide/sdk/context-management/built-in-modes/#automatic-context-management)
- [Strands · context estimation · token estimation](https://strandsagents.com/docs/user-guide/sdk/context-management/context-estimation/#token-estimation)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Compare the last two messages with a summary plus the latest message. Look for the full instruction requiring lead approval. Then change only the summary. Can the assistant still see who must approve a rollback?

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "history": [
    "lead required",
    "M1",
    "D1"
  ],
  "summary": "lead required"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 26-context/starter.py 1` |
| TypeScript | `node 26-context/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 26-context/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

recent = x["history"][-2:]
compressed = [x["summary"]] + x["history"][-1:]
print("window", int("lead required" in recent), "summary", int("lead required" in compressed))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 26-context/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const recent = x.history.slice(-2)
const compressed = [x.summary, ...x.history.slice(-1)]
console.log("window", Number(recent.includes("lead required")),
  "summary", Number(compressed.includes("lead required")))
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
window 0 summary 1
window 0 summary 0
window 1 summary 0
```

A summary helps only when it preserves the condition that limits the action.

</details>

## From the lab to the application

The two-message limit is a teaching stand-in for a token budget. Compare the automatic and agentic strategies in the SDK guide. Inspect the actual messages handed to a provider in a controlled trace. Report whether the rule is visible separately from whether the tool enforces it.


## Completion checklist

- [ ] I can explain why “investigate” loses information from “lead required”.
- [ ] I can point to the original instruction that disappeared from the recent messages.

**Review question.** If a user writes the same words as a policy, what provenance check is still necessary?

[Next · Can we recover a line the summary dropped?](../27-retrieval/README.md)
