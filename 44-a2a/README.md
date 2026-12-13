# 44 · Agent-to-Agent protocol (A2A)

[Previous · 43](../43-swarm/README.md) · [Teaching slides](../slides/44-a2a.pdf) · [Project map](../syllabus.md)

## Can a different team own the reviewer?

Another team now runs the review service. Two handovers are waiting for decisions. A reply arrives successfully, but it belongs to the earlier request. Attaching it to the latest report could publish a draft nobody reviewed.

We’ll look at how the two services can match a decision to its request and what the writer should do if the reviewer is unavailable.

## Learning goal

Define a contract between independently hosted agents.

## What you will learn

- Correlate completion and explain how the result affects the next decision.
- Accept or hold using the evidence in a changed case.

## Exercise outcome

Exchange a review task across processes and handle an unavailable reviewer.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Agent-to-Agent (A2A) lets an agent advertise capabilities through an agent card and exchange messages or tasks with other agents. A task may outlive its request. Check the returned task ID and terminal state before consuming a result. A tool lookup and a delegated task have different lifecycles.

```mermaid
flowchart LR
    A["Task request"] --> B["Correlate completion"]
    B --> C["Accept or hold"]
```

> [!TIP]
> Pause at **correlate completion**. Where does the client find a remote agent and which response represents completed work? Use the official sections below to find the answer before you implement the check.

- [Strands · agent to agent · what is agent to agent a2a](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agent-to-agent/#what-is-agent-to-agent-a2a)
- [Strands · agent to agent · consuming remote agents](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agent-to-agent/#consuming-remote-agents)
- [AWS · runtime a2a](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html#runtime-a2a)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Send a JSON review request to a second local process. Accept only a matching completed task. Keep the report on hold for an unavailable worker or unrelated reply.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "reply": "A",
  "online": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 44-a2a/starter.py 1` |
| TypeScript | `node 44-a2a/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 44-a2a/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import subprocess

if "--worker" in sys.argv:
    request = json.load(sys.stdin)
    if not x["online"]:
        sys.exit(2)
    print(json.dumps({"id":x["reply"],"state":"completed","rule":request["rule"]}))
else:
    try:
        raw = subprocess.check_output([sys.executable,__file__,sys.argv[1],"--worker"],
              input=json.dumps({"id":"A","rule":"R1"}),text=True,timeout=5)
        task = json.loads(raw)
        print("ACCEPT A" if task == {"id":"A","state":"completed","rule":"R1"} else "HOLD mismatch")
    except (subprocess.SubprocessError, ValueError):
        print("HOLD unavailable")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 44-a2a/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { execFileSync } from "node:child_process"
if (process.argv.includes("--worker")) {
  const request = JSON.parse(readFileSync(0,"utf8"))
  if (!x.online) process.exit(2)
  console.log(JSON.stringify({id:x.reply,state:"completed",rule:request.rule}))
} else {
  try {
    const raw = execFileSync(process.execPath,[process.argv[1],process.argv[2],"--worker"],
      {input:JSON.stringify({id:"A",rule:"R1"}),encoding:"utf8",timeout:5000})
    const t = JSON.parse(raw)
    console.log(t.id === "A" && t.state === "completed" && t.rule === "R1" ? "ACCEPT A" : "HOLD mismatch")
  } catch { console.log("HOLD unavailable") }
}
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
ACCEPT A
HOLD mismatch
HOLD unavailable
```

A completed answer for a different task cannot release this handover.

</details>

## From the lab to the application

The subprocess is a contract test using simplified JSON, not an A2A server. Use the remote-agent example to locate the card and task response. For the AWS extension deploy the sample A2A server on Runtime, compare a normal task with an unavailable endpoint, then remove the training runtime.


## Completion checklist

- [ ] I can explain the decision at **correlate completion** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** When is polling an existing task safer than submitting a new one?

[Next · Who should take this request?](../45-routing/README.md)
