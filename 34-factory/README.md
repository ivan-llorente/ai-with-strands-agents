# 34 · Strands Factory

[Previous · 33](../33-browser/README.md) · [Teaching slides](../slides/34-factory.pdf) · [Project map](../syllabus.md)

## Would you accept the automated patch?

A proposed change makes the missing payments feed display “unknown”. The original example now passes. Then the inventory team reports that a healthy feed with zero errors also displays “unknown”.

Before accepting the patch, we’ll check both cases side by side. The difference matters to every team that uses the dashboard.

## Learning goal

Judge an automated patch using independent evidence.

## What you will learn

- Test a proposed fix against both missing and zero values.
- Identify which service breaks under each version.

## Exercise outcome

Compare three versions of the fallback and record the first failing example for each.

## Before the workshop

A software factory can turn an issue into a candidate change and run tests. Independent acceptance criteria must come from the reviewer. Truthiness groups zero and missing values in many languages. An explicit missing-value test preserves zero.

```mermaid
flowchart LR
    A["Proposed patch"] --> B["Replay boundary cases"]
    B --> C["Reject regression"]
```

> [!TIP]
> Who determines completion in the Factory example, and what evidence should remain independent of the author?

- [Strands · introducing strands factory · what it does](https://strandsagents.com/blog/introducing-strands-factory/#what-it-does)
- [Strands · introducing strands factory · the agent doesnt decide when its done](https://strandsagents.com/blog/introducing-strands-factory/#the-agent-doesnt-decide-when-its-done)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Run the same inputs through the original code and both proposed fixes. One fix treats zero as missing. The other checks explicitly for missing data. Compare their first failures with the proposed change shown in the file.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "candidate": "original"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 34-factory/starter.py 1` |
| TypeScript | `node 34-factory/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 34-factory/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

def report(value):
    if x["candidate"] == "original":
        return value or 0
    if x["candidate"] == "truthy":
        return value or "unknown"
    return "unknown" if value is None else value

for name, value, expected in [("missing",None,"unknown"),("zero",0,0),("positive",4.2,4.2)]:
    if report(value) != expected:
        print("FAIL", name)
        break
else:
    print("PASS")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 34-factory/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

function report(value: number | null) {
  if (x.candidate === "original") return value || 0
  if (x.candidate === "truthy") return value || "unknown"
  return value ?? "unknown"
}
const tests = [{id:"missing",v:null,want:"unknown"},{id:"zero",v:0,want:0},{id:"positive",v:4.2,want:4.2}]
const bad = tests.find(t => report(t.v) !== t.want)
console.log(bad ? "FAIL " + bad.id : "PASS")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
FAIL missing
FAIL zero
PASS
```

A truthiness check treats a valid numeric zero as missing. Check absence explicitly.

</details>

## From the lab to the application

Read candidate.diff and identify the line that changes zero. Use a scratch copy to correct it, then repeat both regression cases without editing the test oracle. Factory is an experimental architecture case study here. This exercise runs no autonomous worker and needs no repository credentials.


## Completion checklist

- [ ] I can explain why treating every zero as missing breaks a healthy service.
- [ ] I can name the example that rules out each faulty patch.

**Review question.** If the change also updated the expected outputs, how would you recover an independent verdict?

[Next · Did the fix change the release decision?](../35-evals/README.md)
