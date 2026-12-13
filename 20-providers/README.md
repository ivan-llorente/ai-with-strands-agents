# 20 · Model providers

[Previous · 19](../19-structured/README.md) · [Teaching slides](../slides/20-providers.pdf) · [Project map](../syllabus.md)

## Can we switch models without changing the report?

The team is considering a second model for handovers. The dashboard still expects the same fields, and engineers still need the same evidence checks. The new provider packages replies differently and may support different tools.

We’ll use the same incident to see what the team would have to change and which guarantees it can keep.

## Learning goal

Recognize which behavior depends on the provider.

## What you will learn

- Map two providers’ field names to one report format.
- Detect unsupported tools and unfinished replies before comparing values.

## Exercise outcome

Compare two simulated provider replies and report whether the dashboard can use them interchangeably.

## Before the workshop

A provider adapter translates between the SDK and a model service. A capability is a feature the selected provider and model actually support. Separate capability negotiation from validation. A valid JSON body can still be an incomplete response if the provider stopped early.

```mermaid
flowchart LR
    A["Provider response"] --> B["Check required features"]
    B --> C["Normalize evidence"]
```

> [!TIP]
> Where would you check whether your chosen model can stream or use tools?

- [Strands · model providers · provider capabilities](https://strandsagents.com/docs/user-guide/sdk/model-providers/#provider-capabilities)
- [Strands · model providers · supported providers](https://strandsagents.com/docs/user-guide/sdk/model-providers/#supported-providers)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Both providers report checkout metrics (M1). One uses `source` and `rate`, the other uses `id` and `percent`. Check that the provider supports the requested tools and finished its reply. Then map the fields to the same names and compare their values.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "a": {
    "source": "M1",
    "rate": 4.2
  },
  "b": {
    "id": "M1",
    "percent": 4.2
  },
  "tools": true,
  "complete": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 20-providers/starter.py 1` |
| TypeScript | `node 20-providers/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 20-providers/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

a, b = x["a"], x["b"]
if not x["tools"]:
    print("UNSUPPORTED")
elif not x["complete"]:
    print("INCOMPLETE")
else:
    normalized = {"source": b["id"], "rate": b["percent"]}
    print("MATCH" if a == normalized == {"source":"M1","rate":4.2} else "MISMATCH")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 20-providers/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const { a, b } = x
if (!x.tools) console.log("UNSUPPORTED")
else if (!x.complete) console.log("INCOMPLETE")
else console.log(a.source === b.id && b.id === "M1" && a.rate === b.percent && b.percent === 4.2 ? "MATCH" : "MISMATCH")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
MATCH
UNSUPPORTED
INCOMPLETE
```

A missing field cannot be repaired by silently choosing a default rate.

</details>

## From the lab to the application

Pick two real rows from the provider table. Record the model IDs, region and supported options. Keep the lesson 19 schema and prompt fixed. Compare saved results or run only approved providers. The A and B fixtures illustrate translation without asserting a real provider’s capabilities.


## Completion checklist

- [ ] I can identify which provider difference a field rename cannot fix.
- [ ] I can identify the provider fields that refer to the same measurement.

**Review question.** If one provider truncates a valid-looking JSON object, which signal should prevent publication?

[Next · Can the agent start two reads at once?](../21-parallel/README.md)
