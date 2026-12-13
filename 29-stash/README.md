# 29 · Strands Stash

[Previous · 28](../28-checkpoints/README.md) · [Teaching slides](../slides/29-stash.pdf) · [Project map](../syllabus.md)

## Which files belong in this answer?

The resumed investigation refers to a runbook and an engineer’s note. The same workspace also holds retired procedures and private notes from other incidents. Loading the whole folder could put someone else’s information in the handover.

We’ll narrow the assistant’s reading to the two passages the next shift needs and preserve where each came from.

## Learning goal

Select evidence on demand from a file-based workspace.

## What you will learn

- Choose a note using the verified caller’s identity.
- Reject a retired procedure before opening its file.

## Exercise outcome

Show the two files used for Alex’s handover and the outcome for a different caller or rule.

## Before the workshop

Stash presents selected sources as files in a mounted workspace. A mount gives paths to sources and results. An agent can read particular files as needed. Limit the workspace to one tenant, keep provenance with each excerpt and check whether the selected version is still active.

```mermaid
flowchart LR
    A["Actor and file"] --> B["Verify scope and version"]
    B --> C["Read current evidence"]
```

> [!TIP]
> Which directory describes the sources, and how is a local mount configured?

- [Strands · overview · what the agent sees](https://strandsagents.com/docs/user-guide/stash/overview/#what-the-agent-sees)
- [Strands · quickstart · 2 configure a local mount](https://strandsagents.com/docs/user-guide/stash/quickstart/#2-configure-a-local-mount)
- [Strands · harnesses · where stash runs](https://strandsagents.com/docs/user-guide/stash/integrations/harnesses/#where-stash-runs)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Check who is asking and whether the requested runbook is current before opening any files. Read only the active rule and the authorized person’s note. Show each file’s path and contents.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can identify which check prevents someone else’s note from entering the report.
- [ ] I can explain why the retired runbook is rejected before the file is opened.

**Review question.** If two users can list the same mount, does filtering a generated answer provide adequate isolation?

[Next · Why does an absent feed look healthy?](../30-shell/README.md)
