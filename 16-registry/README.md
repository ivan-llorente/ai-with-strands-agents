# 16 · AWS Agent Registry

[Previous · 15](../15-policy/README.md) · [Teaching slides](../slides/16-registry.pdf) · [Project map](../syllabus.md)

## Why can I find a tool I cannot call?

The team has restricted who can call the lookup. Now an engineer setting up a new dashboard finds two versions in the catalog, and the older one appears first. Picking the wrong version could bring back yesterday’s rollback advice.

There are two decisions here. Which version does the team still support? Is this caller allowed to use it?

## Learning goal

Separate finding a tool from having permission to call it.

## What you will learn

- Identify the active version before checking access.
- Stop a lookup when two versions claim to be current.

## Exercise outcome

Report which version was selected and whether the caller could use it.

## Before the workshop

A registry catalogs resources and their metadata. Discovery produces candidates. Our team labels the approved release active and requires a unique match. Invocation then passes through a separate access decision. A catalog description cannot grant permission.

```mermaid
flowchart LR
    A["Registry entries"] --> B["Select one active version"]
    B --> C["Check caller access"]
```

> [!TIP]
> Which metadata helps find a resource, and who authorizes its invocation?

- [AWS · registry key capabilities · registry hybrid search](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-key-capabilities.html#registry-hybrid-search)
- [AWS · registry get started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-get-started.html#registry-get-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Find the active version first. If two versions are active, stop. If only one is active, report which one you selected, then check whether the caller can use it. Show the version even when access is denied.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can distinguish an ambiguous catalog entry from a denied call.
- [ ] I can explain why the client stops if two versions are active.

**Review question.** What should happen if the catalog still lists a version after its endpoint has been retired?

[Next · Where did the stale advice enter?](../17-observability/README.md)
