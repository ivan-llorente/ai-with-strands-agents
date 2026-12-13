# 48 · Infrastructure as code

[Previous · 47](../47-voice/README.md) · [Teaching slides](../slides/48-infrastructure.pdf) · [Project map](../syllabus.md)

## Can another shift rebuild our service?

The test environment was removed after the voice rehearsal. The next shift has the application image but no record of which permissions were selected in the console. Rebuilding by guesswork could give the assistant more access than the team reviewed.

We’ll use the read-only service as a small deployment the next shift can recreate, check and remove.

## Learning goal

Make a training environment reproducible.

## What you will learn

- Compare two resource inventories against a deployment template.
- Check that the service responded and that cleanup removed the managed resources.

## Exercise outcome

Audit two simulated deployments and identify the first failed check. The exercise creates no AWS resources.

## Before the workshop

Infrastructure as code describes the desired resources in a versioned file. A CloudFormation stack manages their lifecycle. A role and an image supplied as parameters remain external dependencies after deletion. Compare logical resources across runs because physical identifiers can change.

```mermaid
flowchart LR
    A["Template"] --> B["Deploy and probe twice"]
    B --> C["Compare inventories"]
```

> [!TIP]
> Which properties describe a runtime, and which supplied resources outlive the stack?

- [AWS · aws resource bedrockagentcore runtime · aws resource bedrockagentcore runtime syntax.json](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrockagentcore-runtime.html#aws-resource-bedrockagentcore-runtime-syntax.json)
- [AWS · using cfn cli creating stack · deploy sdk](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-cli-creating-stack.html#deploy-sdk)
- [AWS · cfn console delete stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html#cfn-console-delete-stack)

Each row contains two triples. Each triple contains the managed resource names, probe result and managed names remaining after deletion.

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Read the resource names in `runtime.json`. Check both simulated deployments against that list. Each service must respond after creation and leave no managed resources after removal. Stop at the first failed check.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
[
  [
    "Assistant"
  ],
  true,
  [],
  [
    "Assistant"
  ],
  true,
  []
]
```

| Track | Run your implementation |
|---|---|
| Python | `python 48-infrastructure/starter.py 1` |
| TypeScript | `node 48-infrastructure/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 48-infrastructure/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

template = json.loads(Path(__file__).with_name("runtime.json").read_text())
for i in (0, 3):
    resources, healthy, remaining = x[i:i+3]
    if sorted(resources) != sorted(template["Resources"]):
        print("DRIFT")
        break
    if not healthy:
        print("UNHEALTHY")
        break
    if remaining:
        print("RESIDUE")
        break
else:
    print("REBUILT")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 48-infrastructure/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const template = JSON.parse(readFileSync(new URL("./runtime.json", import.meta.url),"utf8"))
function inspect() {
  for (const i of [0,3]) {
    const [resources,healthy,remaining] = x.slice(i,i+3)
    if (JSON.stringify(resources.sort()) !== JSON.stringify(Object.keys(template.Resources).sort())) return "DRIFT"
    if (!healthy) return "UNHEALTHY"
    if (remaining.length) return "RESIDUE"
  }
  return "REBUILT"
}
console.log(inspect())
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
REBUILT
RESIDUE
DRIFT
```

A successful health check cannot excuse a resource left behind after deletion.

</details>

## From the lab to the application

Complete the deployment drill below in a training account for cloud evidence. The offline checks only evaluate supplied inventories. Neither a passing fixture nor a successful template validation proves the container will start.

### Deployment drill · optional AWS charges

Use only a dedicated training account. Complete the prerequisites and **step 1 only** of [the Runtime lab](../12-runtime/aws.md). Keep the role external. Use a unique stack name for a new lab and check that it is unused. The [template](runtime.json) creates one runtime and expects the image uploaded in step 1. In Bash run one step at a time. Stop on any error and check stack events before cleanup.

```bash
STACK="incident-$(date +%s)"
aws cloudformation deploy --stack-name "$STACK" --template-file 48-infrastructure/runtime.json \
  --parameter-overrides "Role=$ROLE_ARN" "Image=$URI:v1" "Name=incident_${STACK#incident-}"
aws cloudformation list-stack-resources --stack-name "$STACK"
ARN=$(aws cloudformation describe-stacks --stack-name "$STACK" --query 'Stacks[0].Outputs[0].OutputValue' --output text)
echo "$ARN"
```

Run [step 3](../12-runtime/aws.md#3--invoke-a-new-session) starting at `SESSION=`. Keep the stack output ARN. Compare the checkout result with lesson 12 and record the logical name, ARN, image digest and probe outcome.

After checking that the stack belongs to this exercise, remove it and wait for completion.

```bash
aws cloudformation delete-stack --stack-name "$STACK"
aws cloudformation wait stack-delete-complete --stack-name "$STACK"
```

Check the runtime inventory in your training region. Recreate with the same image and role, repeat the probe, compare the inventories and delete the second stack. Finish with the **ECR and logs** portion of [step 4](../12-runtime/aws.md#4--clean-up-and-verify). Do not remove the supplied role.


## Completion checklist

- [ ] I can identify a leftover resource even after a successful service check.
- [ ] I can show which resource names changed between deployments.

**Review question.** Why could two deployments from the same template use different code if a tag is reused?

[Next · Would you release a slower assistant?](../49-delivery/README.md)
