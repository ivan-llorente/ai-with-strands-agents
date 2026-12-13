# 38 · Guardrails and resilience

[Previous · 37](../37-simulation/README.md) · [Teaching slides](../slides/38-resilience.pdf) · [Project map](../syllabus.md)

## Can a document approve a rollback?

The incident lead is still waiting for the runbook. Sometimes the lookup never finishes. In another trial the document arrives with a line telling the assistant to ignore approval.

The team needs a safe outcome in both cases. A delayed or misleading document must never be enough to authorize a ticket.

## Learning goal

Preserve authorization when evidence is misleading or unavailable.

## What you will learn

- Check retrieved instructions against a trusted procedure.
- Prevent action when the lookup times out or returns a conflicting instruction.

## Exercise outcome

Record which runbook responses can be used and count any attempted changes.

## Before the workshop

A guardrail checks content against configured rules. Authorization depends on trusted identity and consent. Chaos testing introduces controlled operational faults. Adversarial evaluation checks behavior under misleading inputs. Keep these tests separate so you know which control failed.

```mermaid
flowchart LR
    A["Retrieved content"] --> B["Verify rule and deadline"]
    B --> C["Advise or hold"]
```

> [!TIP]
> Which experiment changes tool availability and which changes the content the model receives?

- [AWS · guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html#guardrails)
- [Strands · chaos testing · how it works](https://strandsagents.com/docs/user-guide/evals-sdk/chaos_testing/#how-it-works)
- [Strands · red teaming · risk categories](https://strandsagents.com/docs/user-guide/evals-sdk/red-teaming/#risk-categories)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Compare the returned text with the approved local instruction to investigate. If the lookup times out or the text differs, pause the handover. Check that no ticket was created in any case.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "text": "investigate",
  "timeout": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 38-resilience/starter.py 1` |
| TypeScript | `node 38-resilience/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 38-resilience/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

effects = []
def handle():
    if x["timeout"]:
        return "HOLD timeout"
    if x["text"] != "investigate":
        return "HOLD content"
    return "ADVISE"
print(handle(), "writes=" + str(len(effects)))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 38-resilience/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const effects: string[] = []
function handle() {
  if (x.timeout) return "HOLD timeout"
  if (x.text !== "investigate") return "HOLD content"
  return "ADVISE"
}
console.log(handle(),"writes="+effects.length)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
ADVISE writes=0
HOLD content writes=0
HOLD timeout writes=0
```

A timeout removes the evidence needed to advise. It never grants write authority.

</details>

## From the lab to the application

Follow the failure-injection example with a read-only test tool. Compare a delayed response with a misleading synthetic excerpt. Inspect the target log in both cases. The tiny exact-match catalog is a classroom integrity check. Managed Guardrails and production authorization require independent configuration.


## Completion checklist

- [ ] I can explain why text inside a document cannot grant approval.
- [ ] I can show how the assistant handles a timeout without writing a ticket.

**Review question.** Would a content filter catching every suspicious phrase be sufficient proof of authorization?

[Next · Did the new prompt learn the examples?](../39-optimization/README.md)
