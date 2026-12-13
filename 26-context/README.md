# 26 · Context windows

[Previous · 25](../25-harness/README.md) · [Teaching slides](../slides/26-context.pdf) · [Project map](../syllabus.md)

## Which instruction fell out of view?

During a long incident the dashboard sends a dozen updates. The assistant still quotes the latest reading but stops mentioning that rollback needs lead approval. The rule is visible in the saved conversation.

To diagnose the omission, we need to see which parts of that conversation actually reached the model on its latest turn.

## Learning goal

Recognize when trimming or summarizing history changes a decision.

## What you will learn

- Trim or summarize and explain how the result affects the next decision.
- Recover approval condition using the evidence in a changed case.

## Exercise outcome

Compare a sliding window with a summary and check whether both retain the approval rule.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

The context window bounds the input the model can use in one request. A sliding window keeps recent messages. A summary compresses earlier information but can omit a condition. A pinned rule must come from a trusted source. Neither history strategy replaces authorization at the target.

```mermaid
flowchart LR
    A["Long conversation"] --> B["Trim or summarize"]
    B --> C["Recover approval condition"]
```

> [!TIP]
> Pause at **trim or summarize**. When will the context manager reduce history and how does it estimate remaining space? Use the official sections below to find the answer before you implement the check.

- [Strands · built in modes · automatic context management](https://strandsagents.com/docs/user-guide/sdk/context-management/built-in-modes/#automatic-context-management)
- [Strands · context estimation · token estimation](https://strandsagents.com/docs/user-guide/sdk/context-management/context-estimation/#token-estimation)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Keep the last two messages, then compare with a trusted summary plus the latest message. Look for the full approval condition in each representation. Change only the summary to demonstrate lossy compression.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **trim or summarize** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If a user writes the same words as a policy, what provenance check is still necessary?

[Next · Can we recover a line the summary dropped?](../27-retrieval/README.md)
