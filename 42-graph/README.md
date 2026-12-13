# 42 · Graph

[Previous · 41](../41-workflow/README.md) · [Teaching slides](../slides/42-graph.pdf) · [Project map](../syllabus.md)

## Where does an incomplete report go?

Mandatory review stopped an unsupported handover from reaching the next shift. It also left a report with a missing checkout reading sitting in the queue. Nobody knew who was supposed to supply it.

We’ll give incomplete reports a route to someone who can clarify the evidence, while complete reports continue to review.

## Learning goal

Represent dependencies and conditional branches.

## What you will learn

- Test evidence condition and explain how the result affects the next decision.
- Review or clarify using the evidence in a changed case.

## Exercise outcome

Route missing evidence to clarification and complete evidence to review.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A graph represents work as nodes and transitions as edges. An edge condition decides whether a downstream node is eligible. Two independent conditions can both be true. Make review and clarification mutually exclusive and inspect execution order.

```mermaid
flowchart LR
    A["Intake"] --> B["Test evidence condition"]
    B --> C["Review or clarify"]
```

> [!TIP]
> Pause at **test evidence condition**. When does the SDK evaluate an edge, and what happens when a node has multiple dependencies? Use the official sections below to find the answer before you implement the check.

- [Strands · graph · conditional edges](https://strandsagents.com/docs/user-guide/sdk/multi-agent/graph/#conditional-edges)
- [Strands · graph · waiting for all dependencies](https://strandsagents.com/docs/user-guide/sdk/multi-agent/graph/#waiting-for-all-dependencies)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Build a three-node Strands Graph. Use a trusted evidence check to choose exactly one outgoing edge. Print the actual node history for a complete report, missing evidence and a retired rule.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "metric": "M1",
  "rule": "R1"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 42-graph/starter.py 1` |
| TypeScript | `node 42-graph/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 42-graph/solution.py 1`.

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

from strands.multiagent import GraphBuilder

complete = x["metric"] == "M1" and x["rule"] == "R1"
builder = GraphBuilder()
for name in ["intake","review","clarify"]:
    builder.add_node(worker(name,name),name)
builder.set_entry_point("intake")
builder.add_edge("intake","review",condition=lambda state: complete)
builder.add_edge("intake","clarify",condition=lambda state: not complete)
result = builder.build()(json.dumps(x))
print(" ".join(n.node_id for n in result.execution_order))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 42-graph/solution.ts 1`.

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

import { Graph } from "@strands-agents/sdk"
const complete = x.metric === "M1" && x.rule === "R1"
const graph = new Graph({
  nodes:["intake","review","clarify"].map(name => worker(name,name)),
  sources:["intake"],
  edges:[
    {source:"intake", target:"review", handler:() => complete},
    {source:"intake", target:"clarify", handler:() => !complete}
  ]
})
const result = await graph.invoke(JSON.stringify(x))
console.log(result.results.map(r => r.nodeId).join(" "))
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
intake review
intake clarify
intake clarify
```

The path is evidence of routing. A plausible final sentence cannot prove which nodes ran.

</details>

## From the lab to the application

This is a real graph with scripted agents. The edge predicates close over immutable case data for one invocation. For a live extractor validate its structured output before branching. A branch to review still requires a separate publish decision.


## Completion checklist

- [ ] I can explain the decision at **test evidence condition** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If both conditions accidentally return true, could two downstream actions occur?

[Next · Who ends a chain of handoffs?](../43-swarm/README.md)
