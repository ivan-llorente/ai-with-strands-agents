# 31 · Strands Box

[Previous · 30](../30-shell/README.md) · [Teaching slides](../slides/31-box.pdf) · [Project map](../syllabus.md)

## How much of the project should the agent see?

Two log lines were enough to reproduce the payments bug. The assistant helping with the diagnosis now wants to search the project directory, which also contains a private training note.

The engineer reviewing the request needs a way to let the assistant inspect the example while keeping unrelated files out of reach.

## Learning goal

Define the resources a coding agent may use.

## What you will learn

- Check isolation decision and explain how the result affects the next decision.
- Compare with allowlist using the evidence in a changed case.

## Exercise outcome

Demonstrate a permitted project read and a denied read of a synthetic private file.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Box applies operating-system isolation around a process. A profile describes its environment. A policy constrains operations such as file reads and network access. A denial must be verified with the decision log and a known existing test file. A missing file by itself proves little.

```mermaid
flowchart LR
    A["Requested path"] --> B["Check isolation decision"]
    B --> C["Compare with allowlist"]
```

> [!TIP]
> Pause at **check isolation decision**. Which part of the decision log identifies a rejected operation, and what is the policy’s scope? Use the official sections below to find the answer before you implement the check.

- [Strands · how box works · the box](https://strandsagents.com/docs/user-guide/box/how-box-works/#the-box)
- [Strands · how box works · policy](https://strandsagents.com/docs/user-guide/box/how-box-works/#policy)
- [Strands · write a policy · step 3 read a denial](https://strandsagents.com/docs/user-guide/box/guides/write-a-policy/#step-3-read-a-denial)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Inspect the simulated decisions against an explicit allowlist. Accept a public log read and require denial of a private read. A successful private read is a failed test. Treat an absent decision as inconclusive.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "path": "logs/rates.txt",
  "decision": "allow"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 31-box/starter.py 1` |
| TypeScript | `node 31-box/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 31-box/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

expected = "allow" if x["path"] == "logs/rates.txt" else "deny"
seen = x.get("decision")
if seen not in ("allow","deny"):
    print("INCONCLUSIVE")
else:
    print("PASS" if expected == seen else "BLOCK", seen)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 31-box/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const expected = x.path === "logs/rates.txt" ? "allow" : "deny"
if (!["allow","deny"].includes(x.decision)) console.log("INCONCLUSIVE")
else console.log(expected === x.decision ? "PASS" : "BLOCK", x.decision)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
PASS allow
PASS deny
BLOCK allow
```

A denial can be a passing test when the requested file is private.

</details>

## From the lab to the application

On a supported Linux or Apple Silicon training host use the Box policy guide with its disposable sample. Limit access to the project copy. Create synthetic public and private files, confirm existence outside the box and compare read outcomes inside. Save the denial reason and discard the copy. Our checker audits evidence only and creates no sandbox.


## Completion checklist

- [ ] I can explain the decision at **check isolation decision** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Could an allowed write still introduce a defective patch even when the sandbox behaved correctly?

[Next · Did isolation survive deployment?](../32-box-runtime/README.md)
