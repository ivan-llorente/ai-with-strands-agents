# 30 · Strands Shell

[Previous · 29](../29-stash/README.md) · [Teaching slides](../slides/30-shell.pdf) · [Project map](../syllabus.md)

## Why does an absent feed look healthy?

The team reopens a failed payments test from lesson 11. The report said “zero errors” while the feed was unavailable. That’s the exact distinction we protected in lesson 02. Somewhere between the log and the report, it was lost.

Over the next five lessons we’ll investigate this defect in a small test workspace. First we need a repeatable example that shows the failure without exposing the whole repository.

## Learning goal

Limit the commands and files needed for an investigation.

## What you will learn

- Restrict a log search to a fixed command and directory.
- Find where a missing reading becomes a misleading zero.

## Exercise outcome

Reproduce the payments error and compare it with a genuine zero in the inventory log.

## Before the workshop

Strands Shell provides an in-process environment for commands. A bind maps a selected host directory into the virtual filesystem. Copy mode starts with a snapshot. A command returns standard output, errors and a status. An empty search result alone does not establish a healthy service.

```mermaid
flowchart LR
    A["Synthetic log"] --> B["Run fixed lookup"]
    B --> C["Compare missing and zero"]
```

> [!TIP]
> Which binding mode protects the original files from edits in this exercise, and where does the exit status appear?

- [Strands · quickstart · programmatic api](https://strandsagents.com/docs/user-guide/shell/quickstart/#programmatic-api)
- [Strands · quickstart · what you built](https://strandsagents.com/docs/user-guide/shell/quickstart/#what-you-built)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Give the shell access only to the sample logs. Choose a predefined search command for each service. Compare the line it finds with the value the report displays. Which step turns missing data into zero?

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "service": "payments"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 30-shell/starter.py 1` |
| TypeScript | `node 30-shell/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 30-shell/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import strands_shell

root = str(Path(__file__).resolve().parent / "logs")
shell = strands_shell.Shell(binds=[strands_shell.Bind(root, "/lab", mode="copy")])
commands = {s: f"grep '^{s} ' /lab/rates.txt" for s in ("payments","inventory","checkout")}
result = shell.run(commands[x["service"]])
if result.status not in (0,1):
    raise RuntimeError(result.stderr)
value = result.stdout.split()[1] if result.status == 0 else None
display = value or "0"
expected = value or "unknown"
print("display", display, "expected", expected, "PASS" if display == expected else "FAIL")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 30-shell/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Shell } from "@strands-agents/shell"
import { fileURLToPath } from "node:url"
const source = fileURLToPath(new URL("./logs/", import.meta.url))
const shell = await Shell.create({ binds:[{source, destination:"/lab", mode:"copy"}] })
const commands = new Map(["payments","inventory","checkout"].map(s => [s,"grep '^"+s+" ' /lab/rates.txt"]))
const command = commands.get(x.service)
if (!command) throw Error("Unknown service")
const result = await shell.run(command)
if (![0,1].includes(result.status)) throw Error(result.stderr)
const value = result.status === 0 ? result.stdout.trim().split(/\s+/)[1] : undefined
const display = value ?? "0"
const expected = value ?? "unknown"
console.log("display", display, "expected", expected, display === expected ? "PASS" : "FAIL")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
display 0 expected unknown FAIL
display 0 expected 0 PASS
display 4.2 expected 4.2 PASS
```

A failed search has no numeric observation. A recorded zero is valid evidence.

</details>

## From the lab to the application

This uses Strands Shell on a supported host. Read the log file first and predict each exit status. Inspect the original after running the command. Do not mount a home directory. If native bindings are unavailable, review the supplied log by hand and mark execution unverified.


## Completion checklist

- [ ] I can point to the fallback that invents a healthy reading.
- [ ] I can show which log entry proves that inventory actually had zero errors.

**Review question.** If grep reports an execution error rather than no matches, how should monitoring distinguish the two?

[Next · How much of the project should the agent see?](../31-box/README.md)
