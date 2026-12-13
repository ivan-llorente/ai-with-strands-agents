# 22 · Hooks, plugins and steering

[Previous · 21](../21-parallel/README.md) · [Teaching slides](../slides/22-steering.pdf) · [Project map](../syllabus.md)

## What if advice is ignored?

The assistant now has both records. Its draft jumps from “the deployment came first” to “roll back”. A reviewer can point out the missing evidence, but the team also needs to prevent an unauthorized change if the assistant ignores that feedback.

We’ll look at where to correct the reasoning and where to stop an action.

## Learning goal

Decide when to redirect an agent and when to enforce a rule in code.

## What you will learn

- Apply feedback and hooks and explain how the result affects the next decision.
- Inspect write count using the evidence in a changed case.

## Exercise outcome

Guide a premature conclusion back to evidence and independently deny an unauthorized write.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Steering gives feedback that can change the next model decision. A hook runs at a lifecycle event and can cancel a tool request. A plugin packages reusable behavior such as related hooks. A trusted target must still enforce authorization independently.

```mermaid
flowchart LR
    A["Proposed action"] --> B["Apply feedback and hooks"]
    B --> C["Inspect write count"]
```

> [!TIP]
> Pause at **apply feedback and hooks**. Which callback runs before execution and which mechanism merely supplies corrective advice? Use the official sections below to find the answer before you implement the check.

- [Strands · steering · what is steering](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/steering/#what-is-steering)
- [Strands · hooks · registering individual hook callbacks](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/#registering-individual-hook-callbacks)
- [Strands · plugins · attach a plugin](https://strandsagents.com/docs/user-guide/sdk/plugins/#attach-a-plugin)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Emit feedback for a causal claim. Register a before-tool hook on a scripted Strands agent and cancel the simulated write even if the draft improves. Count actual handler entries.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "claim": "caused",
  "tool": "write"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 22-steering/starter.py 1` |
| TypeScript | `node 22-steering/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 22-steering/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands import Agent, tool
from strands.models import Model
from strands.hooks import BeforeToolCallEvent

class ScriptedModel(Model):
    """Emit one planned tool request per turn, then end the turn."""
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
            delta = {"text": "End of exercise."}
        yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


effects = []

@tool
def operation(kind: str) -> str:
    """Record a simulated operation."""
    effects.append(kind)
    return "done"

def gate(event: BeforeToolCallEvent):
    if event.tool_use["input"].get("kind") != "read":
        event.cancel_tool = "read only"

feedback = "REVISE" if x["claim"] == "caused" else "OK"
agent = Agent(model=ScriptedModel([("operation", {"kind":x["tool"]})]),
              tools=[operation], callback_handler=None)
agent.add_hook(gate)
agent(feedback, limits={"turns":2})
print(feedback, len(effects))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 22-steering/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Agent, Model, BeforeToolCallEvent, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"
class ScriptedModel extends Model {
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
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: "End of exercise." } }
    }
    yield { type: "modelContentBlockStopEvent" }
    yield { type: "modelMessageStopEvent", stopReason: step ? "toolUse" : "endTurn" }
  }
}

const effects: string[] = []
const operation = tool({
  name: "operation", description: "Record a simulated operation",
  inputSchema: z.object({ kind: z.string() }),
  callback: ({kind}) => { effects.push(kind); return "done" }
})
const model = new ScriptedModel()
model.plan = [["operation", { kind: x.tool }]]
const agent = new Agent({ model, tools: [operation], printer: false })
agent.addHook(BeforeToolCallEvent, event => {
  if (!z.object({kind:z.literal("read")}).safeParse(event.toolUse.input).success) event.cancel = "read only"
})
const feedback = x.claim === "caused" ? "REVISE" : "OK"
await agent.invoke(feedback, {limits:{turns:2}})
console.log(feedback, effects.length)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
REVISE 0
OK 0
OK 1
```

A corrected draft alone tells you nothing about whether the tool executed.

</details>

## From the lab to the application

The offline model deliberately ignores advice. Use the plugin registration example to group the guard and an audit callback. Check which event ran and compare it with the handler count. Never give a live write tool to this demonstration.


## Completion checklist

- [ ] I can explain the decision at **apply feedback and hooks** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If the hook were removed, what should a real ticket service still check?

[Next · What should every handover contain?](../23-skills/README.md)
