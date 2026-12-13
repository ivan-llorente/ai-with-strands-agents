# 41 · Workflow

[Previous · 40](../40-delegation/README.md) · [Teaching slides](../slides/41-workflow.pdf) · [Project map](../syllabus.md)

## What if verification is mandatory?

The runbook specialist can catch stale advice, but the assistant writing the report sometimes skips the review. Operations now requires every published handover to pass verification.

The team needs to decide where to enforce that order so a draft cannot go straight to the next shift.

## Learning goal

Choose a fixed order when the process is known.

## What you will learn

- Pass the writer’s actual output to the reviewer.
- Require a positive review before publishing.

## Exercise outcome

Show whether each draft is published when the reviewer agrees, rejects it or is offline.

## Before the workshop

A workflow is application code that calls stages in an explicit order. The output of one becomes input to the next. If a stage fails, downstream publication must stop. A missing verdict means the review did not complete.

```mermaid
flowchart LR
    A["Writer"] --> B["Verify the rule"]
    B --> C["Publish or hold"]
```

> [!TIP]
> Which value crosses the stage boundary and how can application code stop on failure?

- [Strands · workflow · pass results from one agent to the next](https://strandsagents.com/docs/user-guide/sdk/multi-agent/workflow/#pass-results-from-one-agent-to-the-next)
- [Strands · workflow · decide what happens when a step fails](https://strandsagents.com/docs/user-guide/sdk/multi-agent/workflow/#decide-what-happens-when-a-step-fails)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Give the reviewer the draft the writer actually produced. Publish only after a `VERIFIED` reply. Try an unavailable reviewer. Compare what happens to the retired runbook (R0) when review is required and when it is optional.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "rule": "R1",
  "online": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 41-workflow/starter.py 1` |
| TypeScript | `node 41-workflow/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 41-workflow/solution.py 1`.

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

draft = str(worker("writer",x["rule"])("Write")).strip()
verdict = "UNAVAILABLE"
if x["online"]:
    reviewer = worker("reviewer","VERIFIED" if draft == "R1" else "REJECT")
    verdict = str(reviewer(draft)).strip()
print(draft,verdict,"PUBLISH" if verdict == "VERIFIED" else "HOLD")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 41-workflow/solution.ts 1`.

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

const draft = (await worker("writer",x.rule).invoke("Write")).toString().trim()
let verdict = "UNAVAILABLE"
if (x.online) {
  const reviewer = worker("reviewer",draft === "R1" ? "VERIFIED" : "REJECT")
  verdict = (await reviewer.invoke(draft)).toString().trim()
}
console.log(draft,verdict,verdict === "VERIFIED" ? "PUBLISH" : "HOLD")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
R1 VERIFIED PUBLISH
R0 REJECT HOLD
R1 UNAVAILABLE HOLD
```

An unavailable reviewer leaves the same publication decision as a rejected draft for a different reason.

</details>

## From the lab to the application

Use the same scripted model adapter as lesson 40. Two real SDK invocations are ordered by application code. The fixture injects a reviewer outage before the second invocation. Retain the intermediate result for a retry without repeating any write.


## Completion checklist

- [ ] I can demonstrate that an unavailable reviewer leaves the draft on hold.
- [ ] I can trace the writer’s output into the verification step.

**Review question.** Would forcing a reviewer on simple status requests justify the extra latency?

[Next · Where does an incomplete report go?](../42-graph/README.md)
