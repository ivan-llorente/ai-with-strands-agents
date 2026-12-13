# 16 · AWS Agent Registry

[Previous · 15](../15-policy/README.md) · [Teaching slides](../slides/16-registry.pdf) · [Project map](../syllabus.md)

## Why can I find a tool I cannot call?

The team has restricted who can call the lookup. Now an engineer setting up a new dashboard finds two versions in the catalog, and the older one appears first. Picking the wrong version could bring back yesterday’s rollback advice.

There are two decisions here. Which version does the team still support? Is this caller allowed to use it?

## Learning goal

Separate finding a tool from having permission to call it.

## What you will learn

- Select one active version and explain how the result affects the next decision.
- Check caller access using the evidence in a changed case.

## Exercise outcome

Select the active runbook tool from two versions and demonstrate a denied invocation.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A registry catalogs resources and their metadata. Discovery produces candidates. Our team labels the approved release active and requires a unique match. Invocation then passes through a separate access decision. A catalog description cannot grant permission.

```mermaid
flowchart LR
    A["Registry entries"] --> B["Select one active version"]
    B --> C["Check caller access"]
```

> [!TIP]
> Pause at **select one active version**. Which metadata helps find a resource, and who authorizes its invocation? Use the official sections below to find the answer before you implement the check.

- [AWS · registry key capabilities · registry hybrid search](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-key-capabilities.html#registry-hybrid-search)
- [AWS · registry get started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-get-started.html#registry-get-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Filter two versions by lifecycle before looking at caller access. Fail closed if there are two active records. Print the selected version even when its call is denied.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "active": [
    false,
    true
  ],
  "access": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 16-registry/starter.py 1` |
| TypeScript | `node 16-registry/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 16-registry/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

versions = ["v1", "v2"]
found = [v for i, v in enumerate(versions) if x["active"][i]]
if len(found) != 1:
    print("HOLD")
else:
    print(found[0], "CALLED" if x["access"] else "DENIED")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 16-registry/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const found = ["v1","v2"].filter((_, i) => x.active[i])
if (found.length !== 1) console.log("HOLD")
else console.log(found[0], x.access ? "CALLED" : "DENIED")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
v2 CALLED
v2 DENIED
HOLD
```

Two active records make selection ambiguous. Permission to call one does not resolve that ambiguity.

</details>

## From the lab to the application

Use the current AWS Agent Registry quick start and its agent-registry namespace. Register two synthetic descriptions with owners. Search for the active version and request it as a read-only test identity without invocation permission. Keep the catalog result and separate access error. Delete the training records and registry.


## Completion checklist

- [ ] I can explain the decision at **select one active version** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What should happen if the catalog still lists a version after its endpoint has been retired?

[Next · Where did the stale advice enter?](../17-observability/README.md)
