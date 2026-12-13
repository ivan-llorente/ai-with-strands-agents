# 19 · Structured output

[Previous · 18](../18-memory/README.md) · [Teaching slides](../slides/19-structured.pdf) · [Project map](../syllabus.md)

## Can a perfectly formatted report be false?

Engineers can read Alex’s bullet points. The dashboard needs a number and a record ID so it can display the error rate automatically. A draft claims 9.9% errors and cites the checkout metrics (M1). The dashboard recorded 4.2%.

The team needs to catch two kinds of failure before publishing a reading. Can the dashboard read the report? Does the evidence support the value?

## Learning goal

Check whether a report has the right format and whether the numbers are true. A report can pass the first check and fail the second.

## What you will learn

- Check the fields and types in a proposed report.
- Compare a valid number with the measurement it cites.

## Exercise outcome

Use Pydantic or Zod to distinguish an invalid type from an incorrect reading.

## Before the workshop

A **schema** describes the fields a report must contain and what kind of value each field accepts. Here the source must be text and the rate must be a number between 0 and 100. Reject any extra field.

You can ask a model to follow the schema when it generates a report. Your application still needs to check the reply. A rate of 9.9% is a valid percentage. Only a comparison with the checkout metrics tells you that the actual rate was 4.2%.

```mermaid
flowchart LR
    A["Candidate report"] --> B["Validate structure"]
    B --> C["Compare with checkout metrics (M1)"]
```

> [!TIP]
> Which argument requests a structured response, and where must the application check its meaning?

- [Strands · structured output · request structured output](https://strandsagents.com/docs/user-guide/sdk/agents/structured-output/#request-structured-output)
- [Strands · model providers · provider capabilities](https://strandsagents.com/docs/user-guide/sdk/model-providers/#provider-capabilities)
- [Pydantic · strict mode](https://docs.pydantic.dev/latest/concepts/strict_mode/#as-a-configuration-value) · [Zod · strict objects](https://zod.dev/api#zstrictobject)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/runtime-validation/README.md) if you need a refresher.

**Your task.** Require exactly two fields, `source` and `rate`. Reject text in the numeric field. If the format passes, compare both fields with the checkout metrics (M1). Tell the reviewer whether the format or the facts caused the rejection.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

```json
{
  "source": "M1",
  "rate": 4.2
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 19-structured/starter.py 1` |
| TypeScript | `node 19-structured/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 19-structured/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from pydantic import BaseModel, ConfigDict, Field, ValidationError

class Claim(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")
    source: str
    rate: float = Field(ge=0, le=100)

try:
    claim = Claim.model_validate(x)
    print("ACCEPT" if claim.source == "M1" and claim.rate == 4.2 else "EVIDENCE")
except ValidationError:
    print("SCHEMA")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 19-structured/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { z } from "zod"
const claim = z.strictObject({ source: z.string(), rate: z.number().min(0).max(100) }).safeParse(x)
if (!claim.success) console.log("SCHEMA")
else console.log(claim.data.source === "M1" && claim.data.rate === 4.2 ? "ACCEPT" : "EVIDENCE")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
ACCEPT
EVIDENCE
SCHEMA
```

A numeric 9.9 parses correctly but contradicts the measurement. A quoted number fails earlier.

</details>

## From the lab to the application

Take a live response from lesson 05 or a saved draft. Map it to the same fields before validation. Follow the structured output example to request your schema from a supported provider. Check the returned structured object before formatting. The offline exercise starts after generation.


## Completion checklist

- [ ] I can explain why `9.9` passes the type check but contradicts the measured 4.2%.
- [ ] I can explain why the string `"4.2"` fails before the evidence check.

**Review question.** Would the same equality test work if the service reported a fraction instead of a percentage?

[Next · Can we switch models without changing the report?](../20-providers/README.md)
