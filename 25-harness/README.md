# 25 · Strands Harness and Harness SDK

[Previous · 24](../24-interrupts/README.md) · [Teaching slides](../slides/25-harness.pdf) · [Project map](../syllabus.md)

## Which tools did we just give the agent?

After adding approval checks, the team wants to simplify how it sets up new assistants. A preconfigured agent could save work, but the read-only dashboard would need another review if the defaults included tools that can change records.

Before adopting the shorter setup, we’ll compare what each assistant can do and what it remembers.

## Learning goal

Choose between a preconfigured agent and explicit assembly.

## What you will learn

- Inspect harness tools and explain how the result affects the next decision.
- Compare with allowlist using the evidence in a changed case.

## Exercise outcome

Compare enabled tools and memory defaults before running the same handover.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

The Harness SDK provides the agent loop and building blocks. Strands Harness composes an SDK Agent with defaults for context, tools and persistence. Inspect the returned agent. Restrict its built-in tools explicitly and examine the actual registry. AgentCore Harness is a separate AWS-managed option.

```mermaid
flowchart LR
    A["Bare agent"] --> B["Inspect harness tools"]
    B --> C["Compare with allowlist"]
```

> [!TIP]
> Pause at **inspect harness tools**. Which factory option selects built-in tools and what type does the factory return? Use the official sections below to find the answer before you implement the check.

- [Strands · composing with sdk · the composition model](https://strandsagents.com/docs/user-guide/harness/composing-with-sdk/#the-composition-model)
- [Strands · tools and instructions · select or disable built in tools](https://strandsagents.com/docs/user-guide/harness/configure/tools-and-instructions/#select-or-disable-built-in-tools)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Build one bare agent and one configured harness. Inspect registration of the read tool without executing it. Compare the full lists on standard error. Disable persistent features so each run starts clean.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "enable": false,
  "approved": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 25-harness/starter.py 1` |
| TypeScript | `node 25-harness/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 25-harness/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands import Agent
from strands_harness import create_harness

bare = Agent(callback_handler=None)
ready = create_harness(session=False, memory=False, skills=False,
                       background_tasks=False, builtin_tools=["read"] if x["enable"] else [])
print(bare.tool_names, ready.tool_names, file=sys.stderr)
enabled = "read" in ready.tool_names
print("SDK", int("read" in bare.tool_names), "HARNESS", int(enabled),
      "REVIEW" if enabled and not x["approved"] else "OK")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 25-harness/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Agent } from "@strands-agents/sdk"
import { createHarness } from "@strands-agents/harness"
const bare = new Agent({printer:false})
const ready = await createHarness({ session:false, memory:false, skills:false,
  backgroundTasks:false, builtinTools:x.enable ? ["read"] : [] })
const names = (a: Agent) => a.tools.map(t => t.name)
console.error(names(bare), names(ready))
const enabled = names(ready).includes("read")
console.log("SDK", Number(names(bare).includes("read")), "HARNESS", Number(enabled),
  enabled && !x.approved ? "REVIEW" : "OK")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
SDK 0 HARNESS 0 OK
SDK 0 HARNESS 1 REVIEW
SDK 0 HARNESS 1 OK
```

Count and identity answer different questions. One unexpected tool still warrants review.

</details>

## From the lab to the application

These are real SDK and Harness objects. The lab checks only the named capability. Automatic context management can add helper tools and the two SDKs may initialize them at different times. Before any paid inference, compare the policy for the requested tool with the actual registry.


## Completion checklist

- [ ] I can explain the decision at **inspect harness tools** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If both versions register read, does that prove they enforce the same workspace boundary?

[Next · Which instruction fell out of view?](../26-context/README.md)
