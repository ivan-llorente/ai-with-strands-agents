# 43 · Swarm

[Previous · 42](../42-graph/README.md) · [Teaching slides](../slides/43-swarm.pdf) · [Project map](../syllabus.md)

## Who ends a chain of handoffs?

The team knows where to send a missing measurement. A new incident spans several services, and the right specialist depends on what the previous reviewer discovers.

Letting reviewers choose the next owner could help. It could also leave the writer and reviewer passing the same report back and forth while the next shift waits. Who should end the exchange?

## Learning goal

Bound model-directed handoffs.

## What you will learn

- Choose handoff and explain how the result affects the next decision.
- Inspect visit budget using the evidence in a changed case.

## Exercise outcome

Interrupt a reviewer and demonstrate the handoff limit.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

In a swarm the active agent can choose the next specialist. Limit the total work and inspect who actually ran. A successful handoff means control moved. It does not mean the recipient finished. Python uses a handoff tool here and TypeScript uses a structured routing decision.

```mermaid
flowchart LR
    A["Writer"] --> B["Choose handoff"]
    B --> C["Inspect visit budget"]
```

> [!TIP]
> Pause at **choose handoff**. How do handoff mechanisms differ across the SDKs and what bounds the work? Use the official sections below to find the answer before you implement the check.

- [Strands · swarm · how swarms work](https://strandsagents.com/docs/user-guide/sdk/multi-agent/swarm/#how-swarms-work)
- [Strands · swarm · safety mechanisms](https://strandsagents.com/docs/user-guide/sdk/multi-agent/swarm/#safety-mechanisms)
- [Strands · swarm · sdk differences](https://strandsagents.com/docs/user-guide/sdk/multi-agent/swarm/#sdk-differences)

Python returns a status at the iteration limit. TypeScript throws a step-limit error. Record visits before that exception and propagate unrelated errors.

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Use a real two-agent swarm with scripted routing. First finish locally, then delegate once. Finally interrupt the review by exhausting the step budget before it can begin. Record observed nodes rather than inferring them from the request.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "delegate": false,
  "limit": 2
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 43-swarm/starter.py 1` |
| TypeScript | `node 43-swarm/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 43-swarm/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands import Agent, tool
from strands.models import Model

class ScriptedModel(Model):
    """Emit one planned tool request per turn, then end the turn."""
    text = "Done"
    def __init__(self, plan):
        self.plan = iter(plan)

    def get_config(self):
        return {"model_id": "classroom"}

    def update_config(self, **kwargs):
        raise NotImplementedError

    def structured_output(self, *args, **kwargs):
        raise NotImplementedError

    async def stream(self, messages, *args, **kwargs):
        step = next(self.plan, None)
        yield {"messageStart": {"role": "assistant"}}
        if step:
            name, args = step
            use = {"name": name, "toolUseId": f"call{len(messages)}"}
            yield {"contentBlockStart": {"start": {"toolUse": use}, "contentBlockIndex": 0}}
            delta = {"toolUse": {"input": json.dumps(args)}}
        else:
            delta = {"text": self.text}
        yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


def worker(name, text):
    model = ScriptedModel([])
    model.text = text
    return Agent(name=name, model=model, callback_handler=None)

from strands.multiagent import Swarm

plan = [("handoff_to_agent", {"agent_name":"reviewer","message":"Check R1"})] if x["delegate"] else []
writer = Agent(name="writer",model=ScriptedModel(plan),callback_handler=None)
reviewer = worker("reviewer","Reviewed")
team = Swarm([writer,reviewer], entry_point=writer, max_handoffs=x["limit"], max_iterations=x["limit"])
result = team("Check R1")
print(result.status,file=sys.stderr)
print(" ".join(n.node_id for n in result.node_history))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 43-swarm/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Agent, Model, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
class ScriptedModel extends Model {
  text = "Done"
  plan: [string, Record<string, string>][] = []
  getConfig() { return { modelId: "classroom" } }
  updateConfig() { throw new Error("Fixed configuration") }

  async *stream(messages: Message[]): AsyncGenerator<ModelStreamEvent> {
    const step = this.plan.shift()
    yield { type: "modelMessageStartEvent", role: "assistant" }
    if (step) {
      const [name, args] = step
      const toolUseId = "call" + messages.length
      yield { type: "modelContentBlockStartEvent", start: { type: "toolUseStart", name, toolUseId } }
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "toolUseInputDelta", input: JSON.stringify(args) } }
    } else {
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: this.text } }
    }
    yield { type: "modelContentBlockStopEvent" }
    yield { type: "modelMessageStopEvent", stopReason: step ? "toolUse" : "endTurn" }
  }
}

function worker(id: string, text: string) {
  const model = new ScriptedModel()
  model.text = text
  return new Agent({id,model,printer:false})
}

import { Swarm } from "@strands-agents/sdk"
const visited: string[] = []
function member(id: string, route: Record<string,string>) {
  const model = new ScriptedModel()
  const stream = model.stream.bind(model)
  model.stream = async function* (messages: Message[]) {
    visited.push(id)
    yield* stream(messages)
  }
  model.plan = [["strands_structured_output",route]]
  return new Agent({id,description:id,model,printer:false})
}
const writer = member("writer", x.delegate ? {agentId:"reviewer",message:"Check R1"} : {message:"Done"})
const reviewer = member("reviewer",{message:"Reviewed"})
const team = new Swarm({nodes:[writer,reviewer],start:"writer",maxSteps:x.limit})
try {
  const result = await team.invoke("Check R1")
  console.log(result.results.map(r => r.nodeId).join(" "))
} catch (error) {
  if (!(error instanceof Error && error.message.endsWith("swarm reached step limit"))) throw error
  console.error(error.message)
  console.log(visited.join(" "))
}
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
writer
writer reviewer
writer
```

Cases 1 and 3 visit the same writer. Check termination status to distinguish success from exhaustion.

</details>

## From the lab to the application

Compare the SDK-specific termination status and node history. In the final case the reviewer never starts. For a human pause inside a running reviewer, use the multi-agent interrupt guide and persist the pending ID. A budget stop has no approval to resume.


## Completion checklist

- [ ] I can explain the decision at **choose handoff** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** How would you distinguish a paused reviewer awaiting input from a swarm stopped by its budget?

[Next · Can a different team own the reviewer?](../44-a2a/README.md)
