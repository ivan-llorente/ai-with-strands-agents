# 25 · Strands Harness and Harness SDK

[Previous · 24](../24-interrupts/README.md) · [Teaching slides](../slides/25-harness.pdf) · [Project map](../syllabus.md)

## Which tools did we just give the agent?

After adding approval checks, the team wants to simplify how it sets up new assistants. A preconfigured agent could save work, but the read-only dashboard would need another review if the defaults included tools that can change records.

Before adopting the shorter setup, we’ll compare what each assistant can do and what it remembers.

## Learning goal

Choose between a preconfigured agent and explicit assembly.

## What you will learn

- Inspect the tools available to an agent before invoking it.
- Compare the registered tools with the capabilities the team approved.

## Exercise outcome

Compare a bare agent with a configured harness and flag an unapproved file reader.

## Before the workshop

With the Strands Agents SDK you can create an agent and choose its tools yourself. Strands Harness sets up an agent with defaults for tools, conversation history and storage. Check the list of registered tools before the first request. For example, enabling a file reader lets the agent request files even if nobody mentioned files in the prompt. Amazon Bedrock AgentCore Harness is a separate managed service.

```mermaid
flowchart LR
    A["Bare agent"] --> B["Inspect harness tools"]
    B --> C["Compare with allowlist"]
```

> [!TIP]
> Which factory option selects built-in tools and what type does the factory return?

- [Strands · composing with sdk · the composition model](https://strandsagents.com/docs/user-guide/harness/composing-with-sdk/#the-composition-model)
- [Strands · tools and instructions · select or disable built in tools](https://strandsagents.com/docs/user-guide/harness/configure/tools-and-instructions/#select-or-disable-built-in-tools)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Create one agent directly and another with Strands Harness. Disable persistence so each run starts fresh. Compare the tool lists printed to the terminal’s error stream. Is the file reader available? Check its name without running it.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can identify which setting exposes the read tool without opening a file.
- [ ] I can compare the available tools with and without the harness.

**Review question.** If both versions register read, does that prove they enforce the same workspace boundary?

[Next · Which instruction fell out of view?](../26-context/README.md)
