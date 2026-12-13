# 18 · AgentCore Memory

[Previous · 17](../17-observability/README.md) · [Teaching slides](../slides/18-memory.pdf) · [Project map](../syllabus.md)

## What should follow Alex to the next shift?

Alex starts a new incident and asks for the usual bullet-point handover. In lesson 09 we kept incidents separate to protect private notes. Restoring the previous conversation just to recover a formatting preference would undo that work.

What should the assistant remember about Alex when the incident changes?

## Learning goal

Choose between session history and facts retained across sessions.

## What you will learn

- Select memory scope and explain how the result affects the next decision.
- Reopen the conversation using the evidence in a changed case.

## Exercise outcome

Recall Alex’s format in a new session, verify Bea’s isolation and delete the preference.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Short-term events belong to a conversation. A long-term strategy extracts selected facts, such as preferences, for later retrieval. Extraction can be asynchronous. Scope the preference by verified actor and the incident history by both actor and session. Forgetting a preference and deleting its source events are separate operations.

```mermaid
flowchart LR
    A["Actor and incident"] --> B["Select memory scope"]
    B --> C["Reopen the conversation"]
```

> [!TIP]
> Pause at **select memory scope**. Which strategy fits a format preference, and what identifiers must be supplied when recording and retrieving it? Use the official sections below to find the answer before you implement the check.

- [AWS · memory strategies · memory built in strategies desc](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html#memory-built-in-strategies-desc)
- [AWS · memory get started · memory write events](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-get-started.html#memory-write-events)
- [AWS · memory get started · memory retrieve records](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-get-started.html#memory-retrieve-records)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Store Alex’s preference and incident A separately. Open B as Alex and Bea. Delete the preference and return to A. Explain which observation remained reachable.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "actor": "alex",
  "session": "B",
  "forget": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 18-memory/starter.py 1` |
| TypeScript | `node 18-memory/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 18-memory/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

prefs = {"alex":"bullets"}
events = {("alex","A"):"M1"}
actor = x["actor"]
if x["forget"]:
    prefs.pop(actor, None)
print(prefs.get(actor, "default"), events.get((actor,x["session"]), "empty"))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 18-memory/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const prefs = new Map([["alex","bullets"]])
const events = new Map([[JSON.stringify(["alex","A"]),"M1"]])
if (x.forget) prefs.delete(x.actor)
console.log(prefs.get(x.actor) ?? "default", events.get(JSON.stringify([x.actor,x.session])) ?? "empty")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
bullets empty
default empty
default M1
```

Deleting a formatting preference should leave incident evidence intact.

</details>

## From the lab to the application

Use the Memory event and retrieval guides. Create a test store with a preference strategy, record synthetic events and wait for extraction. Query actor-specific namespaces with fresh sessions. Inspect both records and source events after deletion, then remove the training store. The exercise models completed extraction in memory.


## Completion checklist

- [ ] I can explain the decision at **select memory scope** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If extraction runs again from retained events, how could a deleted preference return?

[Next · Can a perfectly formatted report be false?](../19-structured/README.md)
