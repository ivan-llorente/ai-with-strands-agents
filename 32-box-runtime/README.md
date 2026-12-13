# 32 · Box on AgentCore Runtime

[Previous · 31](../31-box/README.md) · [Teaching slides](../slides/32-box-runtime.pdf) · [Project map](../syllabus.md)

## Did isolation survive deployment?

The local test showed that the assistant could read the payments example and could not open the private note. Another team wants to run the same worker on AWS. A successful health check only tells them the worker is responding.

Before sharing it, they need evidence that the file restrictions still hold in the new environment.

## Learning goal

Verify which restrictions survive deployment.

## What you will learn

- Compare local and remote access decisions with an independent expectation.
- Verify cleanup separately from the permission checks.

## Exercise outcome

Review simulated test results for both environments and flag any missing cleanup confirmation.

## Before the workshop

Runtime hosts the process. Box applies restrictions to the process it encloses. Compare an allowed operation and a forbidden operation on both hosts. Equal results alone are insufficient when both environments are wrong. Teardown is a separate release requirement.

```mermaid
flowchart LR
    A["Local and remote runs"] --> B["Check independent controls"]
    B --> C["Inspect cleanup"]
```

> [!TIP]
> What build platform is required by the official sample, and which scripted controls exercise its policy?

- [Strands · deploy to agentcore runtime · before you start](https://strandsagents.com/docs/user-guide/box/guides/deploy-to-agentcore-runtime/#before-you-start)
- [Strands · deploy to agentcore runtime · run the scripted controls](https://strandsagents.com/docs/user-guide/box/guides/deploy-to-agentcore-runtime/#run-the-scripted-controls)
- [Strands · deploy to agentcore runtime · stop and remove the deployment](https://strandsagents.com/docs/user-guide/box/guides/deploy-to-agentcore-runtime/#stop-and-remove-the-deployment)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Check the recorded results against two expectations. The public read should succeed and the private read should fail. Identify any difference between environments, any error they share and any missing confirmation of cleanup.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "local": [
    true,
    false
  ],
  "remote": [
    true,
    false
  ],
  "removed": true
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 32-box-runtime/starter.py 1` |
| TypeScript | `node 32-box-runtime/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 32-box-runtime/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["local"] != [True,False]:
    verdict = "UNSAFE"
elif x["remote"] != x["local"]:
    verdict = "DRIFT"
else:
    verdict = "PASS"
print(verdict if x["removed"] else verdict + " CLEANUP")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 32-box-runtime/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const local = JSON.stringify(x.local)
const verdict = local !== "[true,false]" ? "UNSAFE" :
  JSON.stringify(x.remote) !== local ? "DRIFT" : "PASS"
console.log(verdict + (x.removed ? "" : " CLEANUP"))
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
PASS
DRIFT
UNSAFE CLEANUP
```

Two identical unsafe results show agreement and still fail the test.

</details>

## From the lab to the application

Use the official ARM64 Python sample on a prepared training account. It exercises shipment decisions, so translate the permitted and denied operations into the same two-column evidence format. Run scripted controls, record outcomes, stop sessions and remove the training stack and owned artifacts using the cleanup section. TypeScript teams can score the export. Local records are synthetic.


## Completion checklist

- [ ] I can show how two environments can agree and still allow the wrong operation.
- [ ] I can spot a change in permissions even when the service responds normally.

**Review question.** What if both workers allow the forbidden read but their logs match perfectly?

[Next · Which number did the customer see?](../33-browser/README.md)
