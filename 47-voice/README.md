# 47 · Bidirectional streaming

[Previous · 46](../46-multimodal/README.md) · [Teaching slides](../slides/47-voice.pdf) · [Project map](../syllabus.md)

## Did interrupting the voice stop the ticket?

The team is trying spoken handovers so an engineer can listen while watching the dashboard. The engineer interrupts just as the assistant is creating an approved ticket. Playback stops immediately.

If the engineer assumes the ticket was cancelled and asks again, the next shift could receive a duplicate. Which part of the work actually stopped?

## Learning goal

Distinguish a conversational interruption from cancellation of an operation.

## What you will learn

- Track playback and ticket creation independently.
- Distinguish a cancellation request from a confirmed cancellation.

## Exercise outcome

Replay the interruption and report what happened to the voice and the pending ticket.

## Before the workshop

A bidirectional stream carries input while output is arriving. Barge-in stops speech playback. The ticket service has its own lifecycle. Only an authoritative completion or cancellation acknowledgement settles a pending request. Silence tells us nothing about the remote operation.

```mermaid
flowchart LR
    A["Spoken handover"] --> B["Interrupt playback"]
    B --> C["Check operation receipt"]
```

> [!TIP]
> What changes when the speaker talks over the agent? Which channel carries the interruption?

- [Strands · quickstart · talk over the agent](https://strandsagents.com/docs/user-guide/sdk/bidi/quickstart/#talk-over-the-agent)
- [AWS · runtime bidirectional streaming](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-bidirectional-streaming.html#runtime-bidirectional-streaming)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Start with the assistant speaking and an approved ticket request in progress. Stop playback when the engineer interrupts. Keep the ticket pending until the service confirms creation or cancellation. Keep the first final reply.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
[
  "barge",
  "created"
]
```

| Track | Run your implementation |
|---|---|
| Python | `python 47-voice/starter.py 1` |
| TypeScript | `node 47-voice/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 47-voice/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

voice, work = "playing", "pending"
for event in x:
    if event == "barge":
        voice = "silent"
    if work == "pending" and event in ("created", "cancelled"):
        work = event
print(voice, work)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 47-voice/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

let voice = "playing", work = "pending"
for (const event of x) {
  if (event === "barge") voice = "silent"
  if (work === "pending" && ["created","cancelled"].includes(event)) work = event
}
console.log(voice,work)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
silent created
silent pending
silent cancelled
```

After a cancellation request, only an acknowledgement resolves the pending state.

</details>

## From the lab to the application

Use the Python voice quick start with a read-only time lookup. Speak over playback and record the last audio event and tool result separately. Compare the trace with the replay in either language. This lab uses synthetic events and makes no assumption of native voice support in TypeScript.


## Completion checklist

- [ ] I can name the event that confirms whether the ticket was created or cancelled.
- [ ] I can show when playback stopped and when the ticket service replied.

**Review question.** If connectivity drops immediately after barge-in, what must you check before retrying?

[Next · Can another shift rebuild our service?](../48-infrastructure/README.md)
