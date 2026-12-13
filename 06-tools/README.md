# 06 · Give a Strands agent two tools

[Previous · Trustworthy handovers](../05-bedrock/README.md) · 20 min reading + 90 min lab · [Four teaching slides](../slides/06-tools.pdf)

Our checks can catch a draft that cites a missing deployment record. An engineer still has to find that record and copy it into the prompt.

In this lesson you’ll build your first working Strands agent. It can ask for checkout metrics and deployment history as needed. Both tools are read-only, so the team can inspect what the agent does before giving it any ability to change the incident.

## Learning goal

Learn to design a narrow, read-only tool contract and trace how an agent requests, executes and stops work.

## What you will learn

- Translate a function into a tool with a name, description and typed input.
- Distinguish tool selection from execution by reading the trace.
- Bound the number of turns and interpret incomplete work.

> [!TIP]
> In lesson 05 a missing record forced us to reject a draft. Today we’ll instantiate our first working Strands Agent. Before reading the code, describe a tool that could retrieve D1. What should happen if the service has never been deployed?

## Exercise outcome

Register two tools with a real Strands agent. Save a normal trace, a trace for a missing service and a trace stopped by the host. Use [the same environment as 05](../SETUP.md). The default exercise runs without AWS.

## From function to capability

The function from lesson 02 calculated a rate. Here we reuse its calculation on a fixed, known dataset. A tool adds a name the model can request, a description explaining when to choose it and a schema describing valid arguments. A string schema accepts both “checkout” and “catalog”. Only the lookup knows whether the named service exists.

```mermaid
sequenceDiagram
    participant H as Strands host
    participant M as Model provider
    participant T as Local tools
    H->>M: Goal and available tool descriptions
    M-->>H: Request metrics for checkout
    H->>T: Execute metrics
    T-->>H: 4.2% M1
    alt Another turn allowed
        H->>M: Add the result
        M-->>H: Request deployments
        H->>T: Execute deployments
        T-->>H: 08:55 UTC D1
        H->>M: Add the result
        M-->>H: End turn
    else Turn budget exhausted
        H-->>H: Stop after metrics
    end
```

**Read the code in three passes.** First find the two functions. Next jump to the Agent constructor at the bottom. Last, inspect the supplied ScriptedModel. This teaching fixture sends predetermined requests through the actual Strands interface. It ignores prompt wording and ends with a fixed message. Only the optional live provider makes model-driven choices. The fixture lets us test dispatch, missing tools and limits without evaluating a model.

### Find the implementation details

First time using Zod? Try the optional [Zod and Pydantic lab](../extras/runtime-validation/README.md) before registering a tool.

- In [custom tool creation](https://strandsagents.com/docs/user-guide/sdk/tools/custom-tools/#basic-example), select your language. Python’s `@tool` decorator wraps a function and uses annotations and documentation. TypeScript’s `tool` accepts a callback and [Zod object schema](https://zod.dev/api#objects). Locate the field corresponding to the service name.
- Compare [tool descriptions](https://strandsagents.com/docs/user-guide/sdk/tools/custom-tools/#write-effective-tool-descriptions) and the [registration example in Python](https://strandsagents.com/docs/user-guide/sdk/quickstart/python/#add-tools-to-your-agent) or [TypeScript](https://strandsagents.com/docs/user-guide/sdk/quickstart/typescript/#add-tools-to-your-agent). Which line exposes a function to the agent?
- Read [how the provider streams events](https://strandsagents.com/docs/user-guide/sdk/model-providers/custom_model_provider/#2-implement-the-stream-method) and [tool execution](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#tool-execution). Find the request ID, the name and the JSON arguments in the fixture. The printed REQUEST line comes from that fixture. RESULT comes from our tool.
- Check [invocation limits](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#invocation-limits). A turn includes one model call plus the tool calls it requests. One turn can contain several tool calls. The fixture requests one at a time.

## Workshop

Use [starter.py](starter.py) or [starter.ts](starter.ts). Work solo by sketching a sequence diagram first. In pairs, have the reviewer call out who owns each line of the trace.

1. Run `python 06-tools/starter.py` or `node 06-tools/starter.ts`. The fixture asks for deployments, but the starter registers only metrics. Look for an actual **RESULT deployments** line. A request or a polite ending cannot prove execution.
2. Implement the lookup so that checkout returns “08:55 UTC D1” and other services return “unknown”. Add deployments beside metrics in the agent’s tool list. Repeat and check both evidence records.
3. Append `--unknown` to request catalog. Then replace it with `--limit`. Which record disappears in each case? Contrast the limit with the tool-call budget from lesson 03.
4. Save the logs and write your own two-sentence handover using only returned records. The fixed ending is a test marker. Treat any generated text as an unverified draft, just as in lesson 05.

**Optional live comparison.** Check [Bedrock provider configuration](https://strandsagents.com/docs/user-guide/sdk/model-providers/amazon-bedrock/#custom-configuration) and [classroom access](../SETUP.md). Run the solution with `--live` only with a tool-capable model and streaming permission. One invocation may bill multiple calls. Look for RESULT lines, which originate inside the functions. The model may request both tools together or skip one. Never claim a record was retrieved without evidence. Close the training session after use.

<details>
<summary>Working solution · Python</summary>

The complete file is [solution.py](solution.py). From the repository root run `python 06-tools/solution.py` after setup. It uses synthetic data by default.

```python
import json
import os
import sys
from strands import Agent, tool
from strands.models import BedrockModel, Model


@tool
def metrics(service: str) -> str:
    """Read the current error rate for a named service."""
    errors, requests = (42, 1000) if service == "checkout" else (None, None)
    value = "unknown"
    if requests and errors is not None and 0 <= errors <= requests:
        value = f"{100 * errors / requests:.1f}% M1"
    print("RESULT metrics", value)
    return value


@tool
def deployments(service: str) -> str:
    """Read the latest deployment time for a named service."""
    value = "08:55 UTC D1" if service == "checkout" else "unknown"
    print("RESULT deployments", value)
    return value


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
            print("REQUEST", name)
            use = {"name": name, "toolUseId": f"call{len(messages)}"}
            yield {"contentBlockStart": {"start": {"toolUse": use}, "contentBlockIndex": 0}}
            delta = {"toolUse": {"input": json.dumps(args)}}
        else:
            delta = {"text": "End of exercise."}
        yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


service = "catalog" if "--unknown" in sys.argv else "checkout"
if "--live" in sys.argv:
    model = BedrockModel(model_id=os.environ["MODEL_ID"], region_name=os.environ["AWS_REGION"])
else:
    model = ScriptedModel([(name, {"service": service}) for name in ("metrics", "deployments")])

agent = Agent(model=model, tools=[metrics, deployments], callback_handler=None)
prompt = f"Look up both error rate and latest deployment for {service}. Cite IDs. Never infer cause."
result = agent(prompt, limits={"turns": 1 if "--limit" in sys.argv else 3})
print("STOP", result.stop_reason)
if result.stop_reason == "end_turn":
    print("DRAFT", str(result))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

The complete file is [solution.ts](solution.ts). From the repository root run `node 06-tools/solution.ts` after setup. It uses synthetic data by default.

```typescript
import { Agent, BedrockModel, Model, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"

const inputSchema = z.object({ service: z.string() })
const metrics = tool({
  name: "metrics", description: "Read the current error rate for a named service.", inputSchema,
  callback: ({ service }) => {
    const [errors, requests] = service === "checkout" ? [42, 1000] : [null, null]
    let value = "unknown"
    if (requests && errors !== null && errors >= 0 && errors <= requests) {
      value = (100 * errors / requests).toFixed(1) + "% M1"
    }
    console.log("RESULT metrics", value)
    return value
  }
})
const deployments = tool({
  name: "deployments", description: "Read the latest deployment time for a named service.", inputSchema,
  callback: ({ service }) => {
    const value = service === "checkout" ? "08:55 UTC D1" : "unknown"
    console.log("RESULT deployments", value)
    return value
  }
})

class ScriptedModel extends Model {
  plan: [string, Record<string, string>][] = []
  getConfig() { return { modelId: "classroom" } }
  updateConfig() { throw new Error("Fixed configuration") }

  async *stream(messages: Message[]): AsyncGenerator<ModelStreamEvent> {
    const step = this.plan.shift()
    yield { type: "modelMessageStartEvent", role: "assistant" }
    if (step) {
      const [name, args] = step
      console.log("REQUEST", name)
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

const service = process.argv.includes("--unknown") ? "catalog" : "checkout"
const fixture = new ScriptedModel()
fixture.plan = [["metrics", { service }], ["deployments", { service }]]
let model: Model = fixture
if (process.argv.includes("--live")) {
  const { MODEL_ID: modelId, AWS_REGION: region } = process.env
  if (!modelId || !region) throw new Error("Set MODEL_ID and AWS_REGION")
  model = new BedrockModel({ modelId, region })
}
const agent = new Agent({ model, tools: [metrics, deployments], printer: false })
const prompt = `Look up both error rate and latest deployment for ${service}. Cite IDs. Never infer cause.`
const result = await agent.invoke(prompt, { limits: { turns: process.argv.includes("--limit") ? 1 : 3 } })
console.log("STOP", result.stopReason)
if (result.stopReason === "endTurn") console.log("DRAFT", result.toString())
```

</details>

<details>
<summary>Expected output and explanation</summary>

For the offline solution the first four lines are identical across tracks.

```text
REQUEST metrics
RESULT metrics 4.2% M1
REQUEST deployments
RESULT deployments 08:55 UTC D1
```

Python ends with `end_turn` and TypeScript with `endTurn`. With `--unknown` both results are unknown. With `--limit` only metrics executes and the stop reason becomes `limit_turns` or `limitTurns`. A limit is a controlled stop. It supplies no deployment evidence.

</details>

## Completion checklist

- [ ] I can locate the tool schema, callback and registration point.
- [ ] I can show evidence that a request did or did not execute.
- [ ] I can explain why a one-turn limit does not guarantee a one-tool limit.

Keep your normal trace. Cover everything after `REQUEST metrics`. Imagine the metrics service takes 30 seconds to respond. Would you send the request again, wait or cancel? Your debug log tells you what the model asked for. The person waiting still needs to know whether the check has actually started.

In lesson 07 we’ll turn those internal events into feedback the incident lead can use. Then we’ll make the lookup fail and see which messages are still safe to show.

[Next · Stream progress and handle timeouts](../07-streaming/README.md)
