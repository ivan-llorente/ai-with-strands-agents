# 10 · Who approved this ticket?

[Previous · Restoring the right conversation](../09-sessions/README.md) · 20 min reading + 90 min workshop · [Slides](../slides/10-approval.pdf)

The checkout metrics (M1) show 4.2% errors. The runbook (R1) calls for an investigation. Bea asks the assistant to create a ticket. The incident lead reads the proposed title and clicks approve. The screen freezes. Bea clicks again.

By now our assistant can find a rule, remember the incident and retry a slow read. If we reuse that retry behavior here, the on-call team could receive two tickets. If we trust the words “lead approved” in a saved message, anyone who can write a message could approve one.

**Before you write code, decide which evidence would justify creating exactly one ticket.** Would approval still count if the title changed between preview and submission?

## Learning goal

Check that the right person approved the exact ticket being submitted. Make a second click safe even if the first reply never arrives.

## What you will learn

- Distinguish instructions, identity, authorization and human consent.
- Intercept a proposed tool call and compare it with the exact approved action.
- Reuse the result of a repeated operation and count the tickets actually created.

## Exercise outcome

Produce a terminal preview, two audit decisions and a count of simulated tickets. Use [the workshop environment](../SETUP.md). The ticket store lives in memory for one run. The program contacts no external ticket system, performs no rollback and makes no paid calls.

## Start with a human review

Read the [incident ticket skill](skills/incident-ticket/SKILL.md). A **skill** is reusable guidance. This file tells a writer how to draft a preview from the evidence. In this lab you apply the guidance yourself. The program uses a fixed preview so every class reviews the same text.

Read [what skills do](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#what-are-skills) and [the SKILL.md format](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/#skillmd-format). Which part describes when to use the instructions? Which line could actually prevent a write? The application must enforce that decision in code.

| Question | Owner in this lab |
|---|---|
| What should the ticket say? | The reviewer follows the skill and checks the checkout metrics (M1) and runbook (R1). |
| Who is making the request? | A fixture selects viewer or lead. A real service must authenticate the user. |
| Is the role permitted to approve? | Application code permits a lead only. |
| Did the lead approve this exact preview? | A local prompt records an explicit yes before invoking the agent. |
| Did we already create the ticket? | The ticket handler checks its record of completed operations. |

## Where does the check belong?

A **hook** is a callback the SDK runs at a particular event. We attach one immediately before tool execution. It reads the proposed title and can cancel the call. The tool repeats the permission check so a direct call cannot rely on the hook alone.

```mermaid
flowchart TD
    P["Preview the exact ticket"] --> H["Host records role and decision"]
    H --> A["Scripted model requests submission"]
    A --> G{"BeforeToolCall: lead, yes, same title?"}
    G -->|No| D["Record denial and skip tool"]
    G -->|Yes| V["Tool checks permission again"]
    V --> K{"Operation already completed?"}
    K -->|No| W["Create T-1 and remember its key"]
    K -->|Yes| R["Return existing T-1"]
```

Open [individual hook callbacks](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/#registering-individual-hook-callbacks) and [tool call limits](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/#limit-tool-counts). Find the event that fires before the callback. Compare Python’s `cancel_tool` with TypeScript’s `cancel`. In TypeScript, [Zod](../extras/runtime-validation/README.md) also checks the shape of the proposed arguments.

A **human intervention** pauses work for a decision. A web application may need to suspend an agent, display the proposed action and resume later. Read [Strands interrupt and resume](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/human-in-the-loop/#interruptresume-mode-default). Our small CLI asks first using [Python input](https://docs.python.org/3.12/library/functions.html#input) or [Node readline](https://nodejs.org/docs/latest-v24.x/api/readline.html#rlsymbolasynciterator). It demonstrates a preapproved preview and a real Strands hook. It does not persist or resume a suspended agent.

## Why ask twice?

The provider deliberately requests the same tool twice. **Idempotency** means repeating one logical operation has the same effect as performing it once. A key identifies the operation. Our single incident uses `incident-a:investigate:v1`. The first accepted request records T-1. The next finds and returns T-1.

Read [AWS implementation steps](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_prevent_interaction_failure_idempotent.html#implementation-steps). What happens if two processes both check an empty store at once? In production, bind an approval to an authenticated actor, action, resource, exact payload and expiry. Use a durable atomic record or a downstream idempotency key. A local dictionary cannot protect against restarts or races.

## Workshop · Try to create the wrong ticket

Run `python 10-approval/starter.py` or `node 10-approval/starter.ts`. Work on a copy named practice.py or practice.ts, changing the filename in your command. Use only these classroom fixtures. The `--lead` flag simulates an identity and is never a way to authenticate a real user.

1. **Start closed (15 min).** The starter refuses everything. Run with `--lead` and type `yes`. Find the two requests, two denials and zero tickets. What did the human answer fail to establish?
2. **Implement one decision (25 min).** Edit `allowed`. Require the lead role, a positive decision and an exact title match. Keep the two checks in place. Compare the preview with the skill. In pairs, one person approves and the other changes the requested title. Solo learners can use `--changed`.
3. **Test each condition (25 min).** Run the table from top to bottom. Write down requests, allowed calls and created tickets separately. Predict the result before each run. The change flag modifies the proposal after preview.
4. **Replay a successful request (25 min).** Find the two entries for T-1. In your copy change the operation key to a fresh value for each call and repeat the approved run. Explain the duplicate, restore the stable key and run once more. Keep both traces for lesson 11.

| Flags | Answer |
|---|---|
| none | Viewer gets no prompt |
| `--lead` | no |
| `--lead --changed` | yes |
| `--lead` | yes |

<details>
<summary>Working solution · Python</summary>

The complete file is [solution.py](solution.py). From the repository root run `python 10-approval/solution.py` after setup. It uses synthetic data by default.

```python
import json
import sys
from strands import Agent, tool
from strands.hooks import BeforeToolCallEvent
from strands.models import Model

tickets = {}
role = "lead" if "--lead" in sys.argv else "viewer"
preview = "Investigate checkout M1 under R1"
print("PREVIEW", preview)
approved = False
if role == "lead":
    try:
        approved = input("Type yes to approve this draft: ").strip() == "yes"
    except EOFError:
        pass
    print()


def allowed(title):
    return role == "lead" and approved and title == preview


def gate(event: BeforeToolCallEvent):
    if event.tool_use["name"] == "submit_ticket":
        title = event.tool_use["input"].get("title")
        if not allowed(title):
            event.cancel_tool = "No matching approval"
            print("AUDIT denied", role)
        else:
            print("AUDIT allowed", role)


@tool
def submit_ticket(title: str) -> str:
    """Create one simulated investigation ticket for the approved title."""
    if not allowed(title):
        return "denied"
    key = "incident-a:investigate:v1"
    if key in tickets:
        print("REUSED", tickets[key])
    else:
        tickets[key] = "T-1"
        print("CREATED", tickets[key])
    return tickets[key]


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


title = "Different action" if "--changed" in sys.argv else preview
plan = [("submit_ticket", {"title": title})] * 2
agent = Agent(model=ScriptedModel(plan), tools=[submit_ticket], callback_handler=None)
agent.add_hook(gate)
agent("Open an investigation ticket", limits={"turns": 3})
print("COUNT", len(tickets))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

The complete file is [solution.ts](solution.ts). From the repository root run `node 10-approval/solution.ts` after setup. It uses synthetic data by default.

```typescript
import { Agent, Model, BeforeToolCallEvent, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"
import { createInterface } from "node:readline/promises"

const tickets = new Map<string, string>()
const role = process.argv.includes("--lead") ? "lead" : "viewer"
const preview = "Investigate checkout M1 under R1"
console.log("PREVIEW", preview)
let approved = false
if (role === "lead") {
  const input = createInterface({ input: process.stdin })
  console.log("Type yes to approve this draft:")
  for await (const line of input) {
    approved = line.trim() === "yes"
    break
  }
  input.close()
}

function allowed(title: unknown) {
  return role === "lead" && approved && title === preview
}

const submit = tool({
  name: "submit_ticket", description: "Create a simulated investigation ticket.",
  inputSchema: z.object({ title: z.string() }),
  callback: ({ title }) => {
    if (!allowed(title)) return "denied"
    const key = "incident-a:investigate:v1"
    if (tickets.has(key)) console.log("REUSED", tickets.get(key))
    else {
      tickets.set(key, "T-1")
      console.log("CREATED", tickets.get(key))
    }
    return tickets.get(key)!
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

const title = process.argv.includes("--changed") ? "Different action" : preview
const model = new ScriptedModel()
model.plan = [["submit_ticket", { title }], ["submit_ticket", { title }]]
const agent = new Agent({ model, tools: [submit], printer: false })
agent.addHook(BeforeToolCallEvent, event => {
  if (event.toolUse.name === "submit_ticket") {
    const parsed = z.strictObject({ title: z.string() }).safeParse(event.toolUse.input)
    if (!parsed.success || !allowed(parsed.data.title)) {
      event.cancel = "No matching approval"
      console.log("AUDIT denied", role)
    } else console.log("AUDIT allowed", role)
  }
})
await agent.invoke("Open an investigation ticket", { limits: { turns: 3 } })
console.log("COUNT", tickets.size)
```

</details>

<details>
<summary>Expected output and explanation</summary>

The viewer, a refusal, a missing answer and a changed action each produce two denials and COUNT 0. An approved, unchanged preview produces this sequence after the prompt.

```text
REQUEST submit_ticket
AUDIT allowed lead
CREATED T-1
REQUEST submit_ticket
AUDIT allowed lead
REUSED T-1
COUNT 1
```

There were two allowed calls and only one creation. If both calls are denied, check the exact title and the answer. If COUNT reaches 2, inspect how the operation key is chosen. Closing the program discards the simulated tickets. Starting a new process starts a new exercise.

</details>

## Completion checklist

- [ ] I can explain why a skill or a remembered message cannot establish permission.
- [ ] I can demonstrate that changing the title invalidates a prior yes.
- [ ] I can show one creation across two accepted calls and name the limits of in-memory storage.

You now have failure cases for stale evidence, cross-user disclosure and duplicate submissions. How would you check all three every time you change the assistant?

[Next · Evaluate a change](../11-evaluation/README.md)
