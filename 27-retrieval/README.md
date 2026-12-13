# 27 · Context retrieval and caching

[Previous · 26](../26-context/README.md) · [Teaching slides](../slides/27-retrieval.pdf) · [Project map](../syllabus.md)

## Can we recover a line the summary dropped?

The shorter handover kept the active rule and the 4.2% error rate. It dropped the counts behind that percentage. When the lead asks how many requests failed, the engineer has to reopen the logs.

We’ll investigate how to recover the original line and check that the model actually received it.

## Learning goal

Distinguish recovering omitted evidence from reusing a stable prompt prefix.

## What you will learn

- Recover the original counts using a source reference.
- Test whether reusing a prompt prefix changes which evidence is available.

## Exercise outcome

Report the archived counts and whether the start of the prompt matches the previous request.

## Before the workshop

Offloading replaces a large result with a preview and reference. Retrieval follows the reference to recover the original. Prompt caching may reduce repeated work on a stable prefix. A cache hit alone cannot supply text omitted from the request.

```mermaid
flowchart LR
    A["Stable prefix"] --> B["Resolve archive reference"]
    B --> C["Check live evidence"]
```

> [!TIP]
> Which tool retrieves archived content, and which part of the prompt is eligible for caching?

- [Strands · context and caching · context management](https://strandsagents.com/docs/user-guide/harness/configure/context-and-caching/#context-management)
- [Strands · context and caching · prompt caching](https://strandsagents.com/docs/user-guide/harness/configure/context-and-caching/#prompt-caching)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Use the source reference to find the original counts in the local archive. Print the counts and whether the start of the prompt matches the previous request. Try a missing reference, then change only the start of the prompt.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can show why a matching prompt prefix cannot recover a missing archive entry.
- [ ] I can recover the counts even when the beginning of the prompt changes.

**Review question.** What should the assistant say when a summary cites the checkout metrics (M1) but the archive has expired?

[Next · Did the write survive the crash?](../28-checkpoints/README.md)
