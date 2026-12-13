# 29 · Strands Stash

[Previous · 28](../28-checkpoints/README.md) · [Teaching slides](../slides/29-stash.pdf) · [Project map](../syllabus.md)

## Which files belong in this answer?

The resumed investigation refers to a runbook and an engineer’s note. The same workspace also holds retired procedures and private notes from other incidents. Loading the whole folder could put someone else’s information in the handover.

We’ll narrow the assistant’s reading to the two passages the next shift needs and preserve where each came from.

## Learning goal

Select evidence on demand from a file-based workspace.

## What you will learn

- Verify scope and version and explain how the result affects the next decision.
- Read current evidence using the evidence in a changed case.

## Exercise outcome

Read one runbook and one note from an isolated training workspace and cite their paths.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Stash presents selected sources as files in a mounted workspace. A mount gives paths to sources and results. An agent can read particular files as needed. Limit the workspace to one tenant, keep provenance with each excerpt and check whether the selected version is still active.

```mermaid
flowchart LR
    A["Actor and file"] --> B["Verify scope and version"]
    B --> C["Read current evidence"]
```

> [!TIP]
> Pause at **verify scope and version**. Which directory describes the sources, and how is a local mount configured? Use the official sections below to find the answer before you implement the check.

- [Strands · overview · what the agent sees](https://strandsagents.com/docs/user-guide/stash/overview/#what-the-agent-sees)
- [Strands · quickstart · 2 configure a local mount](https://strandsagents.com/docs/user-guide/stash/quickstart/#2-configure-a-local-mount)
- [Strands · harnesses · where stash runs](https://strandsagents.com/docs/user-guide/stash/integrations/harnesses/#where-stash-runs)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Read only the fixed active rule and the verified actor’s note from the supplied directory. Show paths and contents. Refuse an unrecognized actor or retired rule before reading.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "actor": "alex",
  "rule": "R1"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 29-stash/starter.py 1` |
| TypeScript | `node 29-stash/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 29-stash/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["actor"] != "alex":
    print("DENIED")
elif x["rule"] != "R1":
    print("STALE")
else:
    root = Path(__file__).parent / "workspace"
    print(" ".join(name + " " + (root / name).read_text().strip()
                   for name in ("R1.txt","alex.txt")))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 29-stash/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

if (x.actor !== "alex") console.log("DENIED")
else if (x.rule !== "R1") console.log("STALE")
else console.log(["R1.txt","alex.txt"].map(name =>
  name + " " + readFileSync(new URL("./workspace/" + name, import.meta.url),"utf8").trim()).join(" "))
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
R1.txt investigate alex.txt M1
DENIED
STALE
```

A reachable file can still be stale or owned by another user.

</details>

## From the lab to the application

Use the Stash local quick start on a supported host. Create a disposable mount with synthetic notes, attach one agent and list its source descriptions. Save and retrieve one note. Detach and remove the training mount following the guide. The local exercise uses ordinary files to rehearse path selection without a daemon.


## Completion checklist

- [ ] I can explain the decision at **verify scope and version** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If two users can list the same mount, does filtering a generated answer provide adequate isolation?

[Next · Why does an absent feed look healthy?](../30-shell/README.md)
