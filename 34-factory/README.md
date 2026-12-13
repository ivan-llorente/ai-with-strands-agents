# 34 · Strands Factory

[Previous · 33](../33-browser/README.md) · [Teaching slides](../slides/34-factory.pdf) · [Project map](../syllabus.md)

## Would you accept the automated patch?

A proposed change makes the missing payments feed display “unknown”. The original example now passes. Then the inventory team reports that a healthy feed with zero errors also displays “unknown”.

Before accepting the patch, we’ll check both cases side by side. The difference matters to every team that uses the dashboard.

## Learning goal

Judge an automated patch using independent evidence.

## What you will learn

- Replay boundary cases and explain how the result affects the next decision.
- Reject regression using the evidence in a changed case.

## Exercise outcome

Review a prepared diff, rerun the failing test and check that a genuine zero stays zero. No repository write access required.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A software factory can turn an issue into a candidate change and run tests. Independent acceptance criteria must come from the reviewer. Truthiness groups zero and missing values in many languages. An explicit missing-value test preserves zero.

```mermaid
flowchart LR
    A["Proposed patch"] --> B["Replay boundary cases"]
    B --> C["Reject regression"]
```

> [!TIP]
> Pause at **replay boundary cases**. Who determines completion in the Factory example, and what evidence should remain independent of the author? Use the official sections below to find the answer before you implement the check.

- [Strands · introducing strands factory · what it does](https://strandsagents.com/blog/introducing-strands-factory/#what-it-does)
- [Strands · introducing strands factory · the agent doesnt decide when its done](https://strandsagents.com/blog/introducing-strands-factory/#the-agent-doesnt-decide-when-its-done)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Compare the original fallback, the proposed truthiness patch and the explicit missing-value patch on identical data. Record the failed input for each candidate and review the supplied diff.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **replay boundary cases** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If the change also updated the expected outputs, how would you recover an independent verdict?

[Next · Did the fix change the release decision?](../35-evals/README.md)
