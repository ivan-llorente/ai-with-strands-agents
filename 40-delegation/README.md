# 40 · Agents as tools

[Previous · 39](../39-optimization/README.md) · [Teaching slides](../slides/40-delegation.pdf) · [Project map](../syllabus.md)

## Does a specialist catch a mistake?

The assistant can still cite a retired rule in an otherwise convincing handover. The team is considering a second agent whose only job is to check the runbook.

This starts our comparison of ways to divide work between agents. We’ll keep the incident fixed and ask whether a specialist catches an error the original assistant missed and what the extra call costs.

## Learning goal

Delegate a bounded question while retaining ownership of the answer.

## What you will learn

- Ask scoped specialist and explain how the result affects the next decision.
- Verify review result using the evidence in a changed case.

## Exercise outcome

Ask a specialist to verify R1 and compare the final handover with the baseline.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

In agents as tools, the coordinator decides whether to call a specialist and owns the final answer. The specialist receives a scoped task. A call alone is weak evidence. Record what the specialist returned and compare it with a single-agent baseline.

```mermaid
flowchart LR
    A["Draft rule"] --> B["Ask scoped specialist"]
    B --> C["Verify review result"]
```

> [!TIP]
> Pause at **ask scoped specialist**. Which agent regains control after the tool call, and how much history reaches the specialist? Use the official sections below to find the answer before you implement the check.

- [Strands · agents as tools · the concept agents as tools](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agents-as-tools/#the-concept-agents-as-tools)
- [Strands · agents as tools · creating custom agent tools](https://strandsagents.com/docs/user-guide/sdk/multi-agent/agents-as-tools/#creating-custom-agent-tools)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Wrap a scripted reviewer in a real Strands tool. Pass only the rule ID. Compare a coordinator that skips the tool with one that delegates the same R0 claim. Print the observed review separately from the draft.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "rule": "R0",
  "delegate": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 40-delegation/starter.py 1` |
| TypeScript | `node 40-delegation/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 40-delegation/solution.py 1`.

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

reviews = []

@tool
def review(rule: str) -> str:
    """Check one runbook ID."""
    reviewer = worker("reviewer", "VERIFIED" if rule == "R1" else "REJECT")
    verdict = str(reviewer(rule)).strip()
    reviews.append(verdict)
    return verdict

plan = [("review", {"rule":x["rule"]})] if x["delegate"] else []
coordinator = Agent(model=ScriptedModel(plan), tools=[review], callback_handler=None)
coordinator("Check the draft", limits={"turns":2})
print(x["rule"], reviews[0] if reviews else "UNCHECKED")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 40-delegation/solution.ts 1`.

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

import { z } from "zod"
const reviews: string[] = []
const review = tool({
  name:"review", description:"Check one runbook ID",
  inputSchema:z.object({rule:z.string()}),
  callback:async ({rule}) => {
    const reviewer = worker("reviewer",rule === "R1" ? "VERIFIED" : "REJECT")
    const verdict = (await reviewer.invoke(rule)).toString().trim()
    reviews.push(verdict)
    return verdict
  }
})
const model = new ScriptedModel()
if (x.delegate) model.plan = [["review",{rule:x.rule}]]
const coordinator = new Agent({model,tools:[review],printer:false})
await coordinator.invoke("Check the draft",{limits:{turns:2}})
console.log(x.rule,reviews[0] ?? "UNCHECKED")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
R0 UNCHECKED
R0 REJECT
R1 VERIFIED
```

An unchecked draft and a rejected draft can both contain R0. Inspect the review.

</details>

## From the lab to the application

The two SDK agents use deterministic model events. Inspect the specialist input and tool log. The host publishes only verified rules. With an approved model compare reviewer calls, latency and independent evidence on the same handovers before retaining the specialist.


## Completion checklist

- [ ] I can explain the decision at **ask scoped specialist** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** What happens to accuracy if the specialist uses the same stale source as the writer?

[Next · What if verification is mandatory?](../41-workflow/README.md)
