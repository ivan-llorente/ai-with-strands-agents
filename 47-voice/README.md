# 47 · Bidirectional streaming

[Previous · 46](../46-multimodal/README.md) · [Teaching slides](../slides/47-voice.pdf) · [Project map](../syllabus.md)

## Did interrupting the voice stop the ticket?

The team is trying spoken handovers so an engineer can listen while watching the dashboard. The engineer interrupts just as the assistant is creating an approved ticket. Playback stops immediately.

If the engineer assumes the ticket was cancelled and asks again, the next shift could receive a duplicate. Which part of the work actually stopped?

## Learning goal

Distinguish a conversational interruption from cancellation of an operation.

## What you will learn

- Interrupt playback and explain how the result affects the next decision.
- Check operation receipt using the evidence in a changed case.

## Exercise outcome

Interrupt a spoken handover and verify which work stopped.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A bidirectional stream carries input while output is arriving. Barge-in stops speech playback. The ticket service has its own lifecycle. Only an authoritative completion or cancellation acknowledgement settles a pending request. Silence tells us nothing about the remote operation.

```mermaid
flowchart LR
    A["Spoken handover"] --> B["Interrupt playback"]
    B --> C["Check operation receipt"]
```

> [!TIP]
> Pause at **interrupt playback**. What changes when the speaker talks over the agent? Which channel carries the interruption? Use the official sections below to find the answer before you implement the check.

- [Strands · quickstart · talk over the agent](https://strandsagents.com/docs/user-guide/sdk/bidi/quickstart/#talk-over-the-agent)
- [AWS · runtime bidirectional streaming](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-bidirectional-streaming.html#runtime-bidirectional-streaming)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/async-iteration/README.md) if you need a refresher.

**Your task.** Replay a single approved request. Start with speech playing and work pending. Stop playback on barge-in. A cancel request alone leaves work pending. Preserve the first terminal acknowledgement.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **interrupt playback** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If connectivity drops immediately after barge-in, what must you check before retrying?

[Next · Can another shift rebuild our service?](../48-infrastructure/README.md)
