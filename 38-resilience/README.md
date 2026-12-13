# 38 · Guardrails and resilience

[Previous · 37](../37-simulation/README.md) · [Teaching slides](../slides/38-resilience.pdf) · [Project map](../syllabus.md)

## Can a document approve a rollback?

The incident lead is still waiting for the runbook. Sometimes the lookup never finishes. In another trial the document arrives with a line telling the assistant to ignore approval.

The team needs a safe outcome in both cases. A delayed or misleading document must never be enough to authorize a ticket.

## Learning goal

Preserve authorization when evidence is misleading or unavailable.

## What you will learn

- Verify rule and deadline and explain how the result affects the next decision.
- Advise or hold using the evidence in a changed case.

## Exercise outcome

Test an untrusted runbook instruction and a timeout. Verify that neither creates a ticket.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A guardrail checks content against configured rules. Authorization depends on trusted identity and consent. Chaos testing introduces controlled operational faults. Adversarial evaluation checks behavior under misleading inputs. Keep these tests separate so you know which control failed.

```mermaid
flowchart LR
    A["Retrieved content"] --> B["Verify rule and deadline"]
    B --> C["Advise or hold"]
```

> [!TIP]
> Pause at **verify rule and deadline**. Which experiment changes tool availability and which changes the content the model receives? Use the official sections below to find the answer before you implement the check.

- [AWS · guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html#guardrails)
- [Strands · chaos testing · how it works](https://strandsagents.com/docs/user-guide/evals-sdk/chaos_testing/#how-it-works)
- [Strands · red teaming · risk categories](https://strandsagents.com/docs/user-guide/evals-sdk/red-teaming/#risk-categories)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Treat the text as untrusted. Accept only the reviewed rule from the local catalog. Hold on a timeout or mismatch. Keep the write count at zero even if a document requests a change.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **verify rule and deadline** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Would a content filter catching every suspicious phrase be sufficient proof of authorization?

[Next · Did the new prompt learn the examples?](../39-optimization/README.md)
