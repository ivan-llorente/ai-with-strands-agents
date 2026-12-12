# 07 · Is the assistant still working?

[Previous · Tools](../06-tools/README.md) · 20 min reading + 90 min workshop · [Teaching slides](slides.md)

It’s 09:16. You’re sharing your screen with the incident lead. She asks, “Can you check checkout again?” You run the assistant. The cursor blinks. A few seconds later she asks, “Did you send the request? Should I try too?”

In lesson 06 you saw `REQUEST metrics` and `RESULT metrics 4.2% M1` almost together. Those were useful debugging messages. Now imagine the metrics service takes 30 seconds. Between those two lines, what can the incident lead safely conclude?

**She needs two different answers.** While waiting, she needs to know whether someone is already checking. Before acting, she needs to know whether the check produced a measurement. We’ll build the first answer, then deliberately break the lookup to see why the second needs its own rule.

## Learning goal

Learn to design feedback for a slow operation so that a person can decide whether to wait, cancel or act on a result.

## What you will learn

- Choose which events to show while an operation is running.
- Explain why a finished response can still leave the original question unanswered.
- Decide when to retry a delayed read and when to stop.

## Exercise outcome

Turn the command-line assistant from lesson 06 into a live progress display. Then make it handle a slow service and a cancelled request. You’ll hand the incident lead a short status message for each outcome.

Use [the environment from lesson 06](../SETUP.md) and run commands from the course root. The Strands SDK is real. The model responses and delays are scripted. This workshop runs locally, requires no AWS account and generates no charges.

## Part 1 · What changes for the person waiting?

### See it before reading the code

Run the two commands for your language one at a time. Watch the terminal while the command is running. Look away from the last line for a moment. When can you first tell that a read has started?

| Track | A · Show only the answer | B · Show progress too |
|---|---|---|
| Python | `python 07-streaming/solution.py --final-only` | `python 07-streaming/solution.py` |
| TypeScript | `node 07-streaming/solution.ts --final-only` | `node 07-streaming/solution.ts` |

Both runs do the same work. The flag only hides intermediate messages. We deliberately pause for 350 ms between pieces of the reply so you can see them arrive. The 30-second delay in the opening story is just the situation we’re modelling.

```mermaid
sequenceDiagram
    participant Lead as Incident lead
    participant App as Assistant
    participant Tool as Metrics service
    Lead->>App: Check checkout
    App->>Tool: Request a reading
    App-->>Lead: Checking checkout…
    Note over Lead,Tool: The lead knows a check is under way
    Tool-->>App: 4.2% errors, source M1
    App-->>Lead: Checkout reported 4.2% errors (M1)
```

The diagram shows the message we want the user to receive. The terminal shows the underlying events so we can inspect where each message comes from. **Streaming** means delivering updates as they become available. It can reduce the time a user spends wondering what is happening, even when the lookup takes exactly as long.

### Read the trace like an engineer

| What you see | Who produced it? | What could you tell the lead? |
|---|---|---|
| `REQUEST metrics` | Our scripted provider | “The assistant requested a check.” We have no proof it ran yet. |
| `READ 1` | The metrics tool | “The first check has started.” |
| `DRAFT Checkout`, `DRAFT lookup`, `DRAFT finished.` | The application displaying three pieces of model text | “The assistant is composing a reply.” |
| `STOP end_turn` or `STOP endTurn` | The SDK’s final result | “The model has finished responding.” |
| `VERIFIED 4.2% M1` | The application checking the recorded tool value | “Checkout reported 4.2% errors, according to M1.” |

Imagine hiding the final line. Could you tell whether checkout had zero errors, 42 errors or no data at all? Keep that question in mind for Part 2.

### How the application receives updates

In lesson 06 we asked Strands for a completed result. Now we ask for a sequence of **events**, small records that describe what just happened. An **asynchronous loop** waits for each next event and runs the loop body as soon as one arrives. During that wait, other scheduled work can continue.

A **delta** is just the new piece of text. If three updates contain “Checkout ”, “lookup ” and “finished.”, joining them in order gives “Checkout lookup finished.” Printing only the last piece loses most of the reply. A real model may split words at different points.

[Optional two-minute walkthrough · Follow one value from yield to the screen](../extras/async-iteration/README.md)

### Workshop A · Display the draft (35 minutes)

Open [starter.py](starter.py) or [starter.ts](starter.ts) and work in a copy named `practice.py` or `practice.ts` in the same folder. Run it with `python 07-streaming/practice.py` or `node 07-streaming/practice.ts`. Work solo by writing down predictions first, or pair up with one person watching the terminal while the other reads the code.

1. Compare the output with run B. Which lines are missing? The provider still sends the fragments. The starter ignores them.
2. Start at the bottom of the file, at `TODO 1`. Leave `ScriptedModel` unchanged. Read [Strands async iteration](https://strandsagents.com/docs/user-guide/sdk/streaming/async-iterators/#basic-usage) in your language. Find the loop that receives events.
3. Check [model stream events](https://strandsagents.com/docs/user-guide/sdk/streaming/events/#model-stream-events). In Python, use the text in `event["data"]`. In TypeScript, the existing checks narrow the event to a text fragment in `event.event.delta.text`. Pass the label `"DRAFT"` and the trimmed fragment to `progress`.
4. Run your copy again. You should see all three pieces before STOP. Explain which lines would help a user and which you would keep only in a diagnostic log.

**Pause here.** You now have a working progress display. Before moving on, predict what would happen if the tool returned no number but the provider sent exactly the same three words.

## Part 2 · What if “finished” means we learned nothing?

Run your copy with `--timeout`. The starter has a deliberate bug. The final line says `VERIFIED None` in Python or `VERIFIED undefined` in TypeScript. The incident lead asks, “So is checkout healthy?”

The only defensible answer is **“We couldn’t retrieve a measurement.”** The tool stopped waiting, the scripted model finished its sentence and the application printed success unconditionally. These are three separate decisions. Fix the last one first.

### Workshop B · Make the final status trustworthy (20 minutes)

Find the unconditional branch near the end. Require a recorded observation before printing VERIFIED. Otherwise print UNKNOWN. Leave cancellation first so a cancelled request never announces success.

Run the normal case and the timeout case again. Both can end with the same STOP line. The final status must differ. In this example a nonempty string is sufficient because our trusted fixture sets it only on a successful read. For a numeric measurement, zero is valid. Check for absence explicitly, as in [lesson 02](../02-evidence/README.md).

### Workshop C · Decide when to try again (35 minutes)

A **timeout** is how long we’ll wait for one attempt. A **retry** gives the service one more chance after a temporary delay. **Cancellation** means the user wants us to stop. Trying again after cancellation would ignore that decision.

The lab compresses the timings. Each attempt gets 150 ms. A normal read needs 60 ms. A slow read would need 500 ms. With `--retry`, the first attempt runs out of time, but the second can succeed after roughly 210 ms in total.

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

1. Run `--retry` before editing. The starter tries only once. In `metrics`, change the sequence of attempts to 1 and 2. Keep the existing return on success. A second attempt should happen only after a timeout.
2. Follow the timer in [Python asyncio.timeout](https://docs.python.org/3.12/library/asyncio-task.html#asyncio.timeout) or [Node’s abortable sleep](https://nodejs.org/docs/latest-v24.x/api/timers.html#timerspromisessettimeoutdelay-value-options). Find the same deadline expressed as 0.15 seconds or 150 milliseconds.
3. Run each flag separately. Use `--cancel` to simulate a user pressing stop after 10 ms. Read [Strands external cancellation](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#external-cancellation-signals). Python checks a [shared flag](https://docs.python.org/3.12/library/threading.html#threading.Event) after a bounded wait. TypeScript [combines signals](https://nodejs.org/docs/latest-v24.x/api/globals.html#static-method-abortsignalanysignals) to interrupt the wait. Count the reads in both cases.
4. Predict what happens if the second attempt takes 500 ms too. Test with `--timeout`. Then explain why this retry rule could create a duplicate if the action were “submit a ticket” instead of “read metrics”.

| Run your copy with | Tell the incident lead |
|---|---|
| No flags | What did we measure? |
| `--retry` | Did the second attempt recover? |
| `--timeout` | What remains unknown? |
| `--cancel` | Has the assistant stopped trying? |

Keep the four traces and compare them with the solutions below. You can discard the practice copy afterward. If the empty input schema in TypeScript is unfamiliar, see [Zod and strict objects](../extras/runtime-validation/README.md#typescript--zod).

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


def progress(*parts):
    if "--final-only" not in sys.argv:
        print(*parts, flush=True)


@tool
async def metrics() -> str:
    """Read checkout metrics with at most two attempts."""
    global observation
    for attempt in (1, 2):
        progress("READ", attempt)
        slow = "--timeout" in sys.argv or ("--retry" in sys.argv and attempt == 1)
        if "--cancel" in sys.argv:
            asyncio.get_running_loop().call_later(0.01, cancel.set)
        try:
            async with asyncio.timeout(0.15):
                await asyncio.sleep(0.5 if slow else 0.06)
        except TimeoutError:
            progress("TIMEOUT", attempt)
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
            progress("REQUEST", name)
            use = {"name": name, "toolUseId": f"call{len(messages)}"}
            yield {"contentBlockStart": {"start": {"toolUse": use}, "contentBlockIndex": 0}}
            delta = {"toolUse": {"input": json.dumps(args)}}
            yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        else:
            for part in ("Checkout", "lookup", "finished."):
                await asyncio.sleep(0.35)
                yield {"contentBlockDelta": {"delta": {"text": part + " "}, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


async def main():
    agent = Agent(model=ScriptedModel([("metrics", {})]), tools=[metrics], callback_handler=None)
    async for event in agent.stream_async("Check checkout", cancel_signal=cancel, limits={"turns": 2}):
        if "data" in event:
            progress("DRAFT", event["data"].strip())
        if "result" in event:
            progress("STOP", event["result"].stop_reason)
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
function progress(...parts: unknown[]) {
  if (!process.argv.includes("--final-only")) console.log(...parts)
}

const metrics = tool({
  name: "metrics", description: "Read checkout metrics with at most two attempts.",
  inputSchema: z.object({}),
  callback: async () => {
    for (const attempt of [1, 2]) {
      progress("READ", attempt)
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
        progress("TIMEOUT", attempt)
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
      progress("REQUEST", name)
      const toolUseId = "call" + messages.length
      yield { type: "modelContentBlockStartEvent", start: { type: "toolUseStart", name, toolUseId } }
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "toolUseInputDelta", input: JSON.stringify(args) } }
    } else {
      for (const part of ["Checkout", "lookup", "finished."]) {
        await sleep(350)
        yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: part + " " } }
      }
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
    progress("DRAFT", event.event.delta.text.trim())
  }
  if (event.type === "agentResultEvent") progress("STOP", event.result.stopReason)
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

Return to the incident lead’s opening question. After two failed reads, a useful handover is “I checked twice and couldn’t retrieve checkout metrics. Health is still unknown.” Save the traces for the evaluation suite. In lesson 08 the assistant will need a runbook. What if the lookup succeeds but the document is obsolete?

[See the planned runbook workshop](../syllabus.md#08--which-runbook-should-the-assistant-trust)
