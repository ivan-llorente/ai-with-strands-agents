# 05 · Can we trust the handover?

[Previous · Architecture](../04-architecture/README.md) · 20 min reading + 90 min lab · [Four teaching slides](../slides/05-bedrock.pdf)

The team wants to save time drafting handovers. If the next engineer has to reopen every dashboard to check the draft, we’ve saved very little.

We’ll try the first part of the design from lesson 04. A model drafts the report and application code checks its claims against the supplied records. You can follow the same review with a stored draft.

## Learning goal

Check a generated report against its sources before sending it to the next shift. Catch both invented values and references to missing evidence.

## What you will learn

- Identify the model, message and response fields in a Converse request and response.
- Reject unsupported evidence even when the response is valid JSON.
- Compare output quality and token usage across repeated requests.

> [!TIP]
> In this section we’ll make our first model request. Take out the diagram from lesson 04. Trace what leaves the laptop. If we leave the deployment log (D1) out, how could we detect a deployment claim that slipped back in?

## Exercise outcome

Produce a small evidence report for the next shift and a table of accepted and rejected drafts. Complete [setup](../SETUP.md) for one language. The default path uses a stored, deliberately stale draft. Live inference is optional and billable.

## One request, two separate decisions

A **client** is code that calls a service. Bedrock’s **Converse** operation takes a model ID and a list of messages. Each message has a role and content blocks. The model generates a reply. Our own code decides whether it fits the contract.

```mermaid
flowchart LR
    A["Checkout metrics (M1) and optional deployment log (D1)"] --> P["Build prompt"]
    P --> M["Converse or stored draft"]
    M --> V{"Matches supplied facts?"}
    A --> V
    V -->|Yes| R["Accept evidence"]
    V -->|No| X["Hold for review"]
```

A **schema** defines the shape and types of the fields. Our tiny report has an observations object and a cause string. The application goes further by checking every ID and its value against the original records. An ID alone cannot prove a claim. We preserve exact strings for this lab, so even a correct paraphrase fails. For a fixed report like this, ordinary code is cheaper. We use the model here to expose how generation can drift before giving it tools.

### Find the contract in the official documentation

1. Read [messages](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#bedrock-runtime_Converse-request-messages) and [inferenceConfig](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#bedrock-runtime_Converse-request-inferenceConfig). Point to the user role and the 160-token output limit. That limit leaves input tokens outside the cap. Another setting, **temperature**, affects how much the wording can vary. Read [randomness and diversity](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html#inference-randomness). What happens to the most likely next words at lower temperatures? A model can still repeat an unsupported claim consistently.
2. In [Python converse](https://docs.aws.amazon.com/boto3/latest/reference/services/bedrock-runtime/client/converse.html#BedrockRuntime.Client.converse) or the [JavaScript ConverseCommand example](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_bedrock-runtime_code_examples.html#bedrock-runtime_Converse_AmazonNovaText_javascript_topic), find how the SDK sends the same payload. Inspect [response fields](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#API_runtime_Converse_ResponseElements). Why check stopReason before parsing output?
3. Review [json.loads](https://docs.python.org/3.12/library/json.html#json.loads) or [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse#using_json.parse). Parsing can succeed even if a source never appeared in the prompt.

## Workshop

From the repository root, edit [starter.py](starter.py) or [starter.ts](starter.ts). The starter initially rejects every draft. Work solo by writing predictions first, or pair a developer with a reviewer who tries to pass a false claim.

1. Run `python 05-bedrock/starter.py` or `node 05-bedrock/starter.ts`. Find the supplied observations and the separate draft. Replace the TODO with a check for exactly the supplied IDs and values, no extra fields, and a cause of “unknown”. Reject invalid JSON.
2. Rerun, then append `--omit`. This removes the deployment log (D1) from the prompt only. Predict whether the validator will catch the stale draft. Next, change 4.2% to 9.9% in the draft alone. Restore the original after testing.
3. Save three runs with columns **mode, input IDs, raw draft, stop reason, input tokens, output tokens, verdict**. For offline runs record “synthetic” and leave token counts blank. Replaying a fixture cannot measure model variability.
4. Optional live experiment after [account setup](../SETUP.md#optional-live-bedrock-requests). Run the solution below with `--live` three times, then once with `--live --omit` if the training budget permits. Read [usage](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#bedrock-runtime_Converse-response-usage). Compare token totals and decisions. A live model might correctly omit D1 or add Markdown fences that break parsing. Save that difference for evaluation.

<details>
<summary>Working solution · Python</summary>

The complete file is [solution.py](solution.py). From the repository root run `python 05-bedrock/solution.py` after setup. It uses synthetic data by default.

```python
import json
import os
import sys
import boto3

facts = {"M1": "4.2% errors", "D1": "08:55 UTC deployment"}
if "--omit" in sys.argv:
    del facts["D1"]

prompt = (
    'Return only JSON with keys observations and cause. '
    'Copy the following entire ID-to-text object into observations. '
    'Use the string "unknown" for cause. Evidence: ' + json.dumps(facts)
)


def validate(raw):
    try:
        report = json.loads(raw)
    except json.JSONDecodeError:
        return False
    return report == {"observations": facts, "cause": "unknown"}


if "--live" in sys.argv:
    client = boto3.client("bedrock-runtime", region_name=os.environ["AWS_REGION"])
    response = client.converse(
        modelId=os.environ["MODEL_ID"],
        messages=[{"role": "user", "content": [{"text": prompt}]}],
        inferenceConfig={"maxTokens": 160},
    )
    print("USAGE", response["usage"])
    if response["stopReason"] != "end_turn":
        sys.exit("REJECT incomplete turn")
    blocks = response["output"]["message"]["content"]
    raw = "".join(block.get("text", "") for block in blocks)
else:
    # A synthetic draft keeps D1 even if the request omitted it.
    raw = '{"observations":{"M1":"4.2% errors","D1":"08:55 UTC deployment"},"cause":"unknown"}'

print("INPUT", prompt)
print("DRAFT", raw)
print("ACCEPT" if validate(raw) else "REJECT")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

The complete file is [solution.ts](solution.ts). From the repository root run `node 05-bedrock/solution.ts` after setup. It uses synthetic data by default.

```typescript
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime"

const facts: Record<string, string> = { M1: "4.2% errors", D1: "08:55 UTC deployment" }
if (process.argv.includes("--omit")) delete facts.D1
const prompt = 'Return only JSON with keys observations and cause. ' +
  'Copy the following entire ID-to-text object into observations. ' +
  'Use the string "unknown" for cause. Evidence: ' + JSON.stringify(facts)

function validate(raw: string): boolean {
  try {
    const report = JSON.parse(raw)
    const observed = report.observations
    return Object.keys(report).length === 2 && report.cause === "unknown" &&
      Object.keys(observed).length === Object.keys(facts).length &&
      Object.entries(facts).every(([id, value]) => observed[id] === value)
  } catch {
    return false
  }
}

// A synthetic draft keeps D1 even if the request omitted it.
let raw = '{"observations":{"M1":"4.2% errors","D1":"08:55 UTC deployment"},"cause":"unknown"}'
if (process.argv.includes("--live")) {
  const { MODEL_ID: modelId, AWS_REGION: region } = process.env
  if (!modelId || !region) throw new Error("Set MODEL_ID and AWS_REGION")
  const client = new BedrockRuntimeClient({ region })
  const response = await client.send(new ConverseCommand({
    modelId, messages: [{ role: "user", content: [{ text: prompt }] }],
    inferenceConfig: { maxTokens: 160 }
  }))
  console.log("USAGE", response.usage)
  if (response.stopReason !== "end_turn") throw new Error("REJECT incomplete turn")
  raw = response.output?.message?.content?.map(block => block.text ?? "").join("") ?? ""
}
console.log("INPUT", prompt)
console.log("DRAFT", raw)
console.log(validate(raw) ? "ACCEPT" : "REJECT")
```

</details>

<details>
<summary>Expected output and explanation</summary>

The stored draft passes with both records. With `--omit`, it still cites the deployment log (D1) and fails. A changed value also fails even when every ID exists. A response that reaches its token limit is incomplete and the live path stops. Neither path establishes causality.

</details>

## Completion checklist

- [ ] I can trace a user message into a request and find the generated content in a response.
- [ ] I can demonstrate a syntactically valid draft that fails the evidence check.
- [ ] I can explain which runs measure model behavior and which only test the validator.

Keep the rejected draft. What if the application could request the missing record?

[Next · Give a Strands agent two tools](../06-tools/README.md)
