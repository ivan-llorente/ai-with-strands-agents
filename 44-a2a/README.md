# 44 · Agent-to-Agent protocol (A2A)

[Previous · 43](../43-swarm/README.md) · [Teaching slides](../slides/44-a2a.pdf) · [Project map](../syllabus.md)

## Can a different team own the reviewer?

Another team now runs the review service. Two handovers are waiting for decisions. A reply arrives successfully, but it belongs to the earlier request. Attaching it to the latest report could publish a draft nobody reviewed.

We’ll look at how the two services can match a decision to its request and what the writer should do if the reviewer is unavailable.

## Learning goal

Define a contract between independently hosted agents.

## What you will learn

- Match a completed review to the request that started it.
- Keep a draft on hold when a reply is unrelated or missing.

## Exercise outcome

Send a review to a second local process and decide whether its reply belongs to the waiting task.

## Before the workshop

Agent-to-Agent (A2A) lets an agent advertise capabilities through an agent card and exchange messages or tasks with other agents. A task may outlive its request. Check the returned task ID and terminal state before consuming a result. A tool lookup and a delegated task have different lifecycles.

```mermaid
flowchart LR
    A["Task request"] --> B["Correlate completion"]
    B --> C["Accept or hold"]
```

> [!TIP]
> Where does the client find a remote agent and which response represents completed work?

- [Strands · agent to agent · what is agent to agent a2a](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agent-to-agent/#what-is-agent-to-agent-a2a)
- [Strands · agent to agent · consuming remote agents](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agent-to-agent/#consuming-remote-agents)
- [AWS · runtime a2a](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html#runtime-a2a)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Send a review request as JSON to a second local process. Check that its reply names the same task and rule and says the review is complete. Keep the report on hold if the process is unavailable or the reply belongs to another request.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can explain why a reply for task B cannot authorize task A.
- [ ] I can name the fields that tie a completed review to the waiting task.

**Review question.** When is polling an existing task safer than submitting a new one?

[Next · Who should take this request?](../45-routing/README.md)
