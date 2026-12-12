# 07 · Show progress without claiming success

[Previous · Tools](../06-tools/README.md) · 20 min reading + 90 min lab · [Four teaching slides](slides.md)

## Learning goal

Learn to design an asynchronous interface that remains truthful when work is slow, interrupted or incomplete.

## What you will learn

- Distinguish streamed text, tool progress, a turn ending and a verified observation.
- Apply a deadline and a bounded retry to a read.
- Handle cancellation without announcing success or launching another attempt.

> [!TIP]
> In this section we’ll watch the first tool from lesson 06 while it runs. The terminal prints “End of exercise.” Does that prove we have a measurement? Decide which line you would trust before trying the timeout case.

## Exercise outcome

Produce four terminal traces and a rule for deciding which information a user can act on. Use [the same setup](../SETUP.md). This exercise uses the real Strands streaming interface with a scripted provider and simulated delays. No cloud requests or credentials are involved.

## Read the timeline

A blocking call gives the application a result when it returns. An **asynchronous iterator** delivers events as they become available. An **await** lets the program do other work during a wait. A **delta** is a fragment of a response. Our fixture emits a single text fragment. A live model may emit many.

```mermaid
flowchart TD
    Start["Start read"] --> Wait{"What happens first?"}
    Wait -->|Data| V["Record M1"]
    Wait -->|Cancellation| C["Cancel and suppress success"]
    Wait -->|Deadline| B{"One attempt left?"}
    B -->|Yes| Wait
    B -->|No| U["Report unknown"]
    V --> F["Show verified observation"]
```

Follow three sources of output. The tool prints READ and TIMEOUT. The event consumer prints DRAFT and STOP. The application decides the final status using the cancellation flag and the observation recorded by the tool. Here VERIFIED means a value came from our trusted classroom fixture. Production code must also check source, freshness and format. Keep observations scoped to a single request in a shared service. This CLI runs once per process.

### Read the implementation with the documentation

Curious about `z.object({})` in the metrics tool? Revisit [Zod and strict objects](../extras/runtime-validation/README.md#typescript--zod).

1. Compare [Strands async iterators](https://strandsagents.com/docs/user-guide/sdk/streaming/async-iterators/#basic-usage) and [model stream events](https://strandsagents.com/docs/user-guide/sdk/streaming/events/#model-stream-events). Locate Python’s `stream_async` or TypeScript’s `stream`. TypeScript wraps the text delta inside a model stream update. Python exposes a data field.
2. For Python, follow [asyncio.run](https://docs.python.org/3.12/library/asyncio-runner.html#asyncio.run), [asyncio.timeout](https://docs.python.org/3.12/library/asyncio-task.html#asyncio.timeout) and [Event.set](https://docs.python.org/3.12/library/threading.html#threading.Event). For TypeScript, follow [for await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of#iterating_over_async_iterables), [abortable sleep](https://nodejs.org/docs/latest-v24.x/api/timers.html#timerspromisessettimeoutdelay-value-options) and [AbortSignal.any](https://nodejs.org/docs/latest-v24.x/api/globals.html#static-method-abortsignalanysignals). Identify which timeout uses seconds and which uses milliseconds.
3. Read [external cancellation](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#external-cancellation-signals). The Python tool checks a flag after its bounded wait. The TypeScript signal can interrupt the wait. In both paths we check cancellation before showing a final measurement.

## Workshop

Run `python 07-streaming/starter.py` or `node 07-streaming/starter.ts`. The starter deliberately reports success without evidence and has no retry. Run each flag separately. Solo learners can annotate the log. In pairs, have one person hide the final status while the other predicts it.

| Flag | Simulated read | Question |
|---|---|---|
| None | 60 ms | Where did the value come from? |
| `--retry` | 500 ms, then 60 ms | Can a second read recover? |
| `--timeout` | 500 ms each time | What if the model still finishes? |
| `--cancel` | Cancellation after 10 ms | Should another read start? |

1. Keep the 150 ms deadline **per attempt**. Trace the starter’s false success with `--timeout`. Identify the unconditional branch at the bottom.
2. Permit two attempts in the metrics function. Only a timeout on the first attempt should start a retry. Keep cancellation distinct. A read is safe to repeat here. Retrying an action such as submitting a ticket could create duplicates.
3. Replace unconditional success with a check for an actual observation. Keep cancellation first. Compare all four traces. You can also press Ctrl+C while running, but the flag gives a repeatable demonstration.
4. Change the second delay in the recovery case from 60 ms to 500 ms. Predict the final status. Restore the original values and explain why two attempts can take longer than one deadline.

<details>
<summary>Working solution · Python</summary>

The complete file is [solution.py](solution.py). From the repository root run `python 07-streaming/solution.py` after setup. It uses synthetic data by default.

```python
import asyncio
import json
import sys
import threading
from strands import Agent, tool
from strands.models import Model

cancel = threading.Event()
observation = None


@tool
async def metrics() -> str:
    """Read checkout metrics with at most two attempts."""
    global observation
    for attempt in (1, 2):
        print("READ", attempt, flush=True)
        slow = "--timeout" in sys.argv or ("--retry" in sys.argv and attempt == 1)
        if "--cancel" in sys.argv:
            asyncio.get_running_loop().call_later(0.01, cancel.set)
        try:
            async with asyncio.timeout(0.15):
                await asyncio.sleep(0.5 if slow else 0.06)
        except TimeoutError:
            print("TIMEOUT", attempt)
            if cancel.is_set():
                break
            continue
        if not cancel.is_set():
            observation = "4.2% M1"
            return observation
        break
    return "unknown"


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


async def main():
    agent = Agent(model=ScriptedModel([("metrics", {})]), tools=[metrics], callback_handler=None)
    async for event in agent.stream_async("Check checkout", cancel_signal=cancel, limits={"turns": 2}):
        if "data" in event:
            print("DRAFT", event["data"])
        if "result" in event:
            print("STOP", event["result"].stop_reason)
    if cancel.is_set():
        print("CANCELLED")
    elif observation:
        print("VERIFIED", observation)
    else:
        print("UNKNOWN metrics unavailable")


try:
    asyncio.run(main())
except KeyboardInterrupt:
    print("CANCELLED")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

The complete file is [solution.ts](solution.ts). From the repository root run `node 07-streaming/solution.ts` after setup. It uses synthetic data by default.

```typescript
import { Agent, Model, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"
import { setTimeout as sleep } from "node:timers/promises"

const cancel = new AbortController()
process.once("SIGINT", () => cancel.abort())
let observation: string | undefined
const metrics = tool({
  name: "metrics", description: "Read checkout metrics with at most two attempts.",
  inputSchema: z.object({}),
  callback: async () => {
    for (const attempt of [1, 2]) {
      console.log("READ", attempt)
      const slow = process.argv.includes("--timeout") || (process.argv.includes("--retry") && attempt === 1)
      if (process.argv.includes("--cancel")) setTimeout(() => cancel.abort(), 10)
      const deadline = AbortSignal.timeout(150)
      const signal = AbortSignal.any([cancel.signal, deadline])
      try {
        await sleep(slow ? 500 : 60, undefined, { signal })
        observation = "4.2% M1"
        return observation
      } catch (error) {
        if (cancel.signal.aborted) break
        if (!deadline.aborted) throw error
        console.log("TIMEOUT", attempt)
      }
    }
    return "unknown"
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

const model = new ScriptedModel()
model.plan = [["metrics", {}]]
const agent = new Agent({ model, tools: [metrics], printer: false })
const options = { cancelSignal: cancel.signal, limits: { turns: 2 } }
for await (const event of agent.stream("Check checkout", options)) {
  if (event.type === "modelStreamUpdateEvent" && event.event.type === "modelContentBlockDeltaEvent" && event.event.delta.type === "textDelta") {
    console.log("DRAFT", event.event.delta.text)
  }
  if (event.type === "agentResultEvent") console.log("STOP", event.result.stopReason)
}
if (cancel.signal.aborted) console.log("CANCELLED")
else if (observation) console.log("VERIFIED", observation)
else console.log("UNKNOWN metrics unavailable")
```

</details>

<details>
<summary>Expected output and explanation</summary>

| Flag | Reads | Timeouts | Last line |
|---|---:|---:|---|
| None | 1 | 0 | VERIFIED 4.2% M1 |
| `--retry` | 2 | 1 | VERIFIED 4.2% M1 |
| `--timeout` | 2 | 2 | UNKNOWN metrics unavailable |
| `--cancel` | 1 | 0 | CANCELLED |

With two timeouts the tool returns unknown. The scripted model still ends its turn, so STOP can look normal. Only the tool can populate the observation. Process startup and scheduling add time beyond the simulated delays.

</details>

## Completion checklist

- [ ] I can identify the producer of a progress line, text delta and final status.
- [ ] I can demonstrate one successful retry and explain why a third attempt never starts.
- [ ] I can show that a cancelled or exhausted read never yields VERIFIED.

Save the traces for the evaluation suite. In lesson 08 the assistant will need a runbook. What if the lookup succeeds but the document is obsolete?

[See the planned runbook workshop](../syllabus.md#08--which-runbook-should-the-assistant-trust)
