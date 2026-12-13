# 27 · Context retrieval and caching

[Previous · 26](../26-context/README.md) · [Teaching slides](../slides/27-retrieval.pdf) · [Project map](../syllabus.md)

## Can we recover a line the summary dropped?

The shorter handover kept the active rule and the 4.2% error rate. It dropped the counts behind that percentage. When the lead asks how many requests failed, the engineer has to reopen the logs.

We’ll investigate how to recover the original line and check that the model actually received it.

## Learning goal

Distinguish recovering omitted evidence from reusing a stable prompt prefix.

## What you will learn

- Resolve archive reference and explain how the result affects the next decision.
- Check live evidence using the evidence in a changed case.

## Exercise outcome

Retrieve a log line from an archived result and record what the model received.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Offloading replaces a large result with a preview and reference. Retrieval follows the reference to recover the original. Prompt caching may reduce repeated work on a stable prefix. A cache hit alone cannot supply text omitted from the request.

```mermaid
flowchart LR
    A["Stable prefix"] --> B["Resolve archive reference"]
    B --> C["Check live evidence"]
```

> [!TIP]
> Pause at **resolve archive reference**. Which tool retrieves archived content, and which part of the prompt is eligible for caching? Use the official sections below to find the answer before you implement the check.

- [Strands · context and caching · context management](https://strandsagents.com/docs/user-guide/harness/configure/context-and-caching/#context-management)
- [Strands · context and caching · prompt caching](https://strandsagents.com/docs/user-guide/harness/configure/context-and-caching/#prompt-caching)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Resolve the source reference against a local archive. Print the selected counts and whether the prefix matches the previous request. Repeat with a missing reference and a changed prefix.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "ref": "M1",
  "prefix": "v1"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 27-retrieval/starter.py 1` |
| TypeScript | `node 27-retrieval/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 27-retrieval/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

archive = {"M1":"42/1000"}
prefix = "same" if x["prefix"] == "v1" else "changed"
print(prefix, archive.get(x["ref"], "UNKNOWN"))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 27-retrieval/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const archive = new Map([["M1","42/1000"]])
console.log(x.prefix === "v1" ? "same" : "changed", archive.get(x.ref) ?? "UNKNOWN")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
same 42/1000
same UNKNOWN
changed 42/1000
```

Matching prefixes can coexist with different evidence. Prefix reuse alone cannot guarantee freshness.

</details>

## From the lab to the application

Inspect the Harness guide for retrieve_context and prompt caching. In a saved request identify the stable prefix, preview and retrieval result separately. Prefix equality in this lab is only a comparison. Only provider usage records can demonstrate a real cache hit.


## Completion checklist

- [ ] I can explain the decision at **resolve archive reference** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What should the assistant say when a summary mentions M1 but the archive has expired?

[Next · Did the write survive the crash?](../28-checkpoints/README.md)
