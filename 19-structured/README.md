# 19 · Structured output

[Previous · 18](../18-memory/README.md) · [Teaching slides](../slides/19-structured.pdf) · [Project map](../syllabus.md)

## Can a perfectly formatted report be false?

Engineers can read Alex’s bullet points. The dashboard needs a number and a record ID so it can display the error rate automatically. A draft gives it both, but the value is 9.9% and the cited record is M1.

The team needs to catch two kinds of failure before publishing a reading. Can the dashboard read the report? Does the evidence support the value?

## Learning goal

Separate schema validity from factual accuracy.

## What you will learn

- Validate structure and explain how the result affects the next decision.
- Verify against M1 using the evidence in a changed case.

## Exercise outcome

Accept a well-formed handover, then reject a valid-looking claim of 9.9% using Pydantic or Zod.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A schema constrains the shape and types of a response. Structured generation asks a model for that shape. Validation checks the candidate. A separate evidence check compares its content with the source of truth. Reject unknown fields here so unreviewed claims cannot reach the dashboard.

```mermaid
flowchart LR
    A["Candidate report"] --> B["Validate structure"]
    B --> C["Verify against M1"]
```

> [!TIP]
> Pause at **validate structure**. Which argument requests a structured response, and where must the application check its meaning? Use the official sections below to find the answer before you implement the check.

- [Strands · structured output · request structured output](https://strandsagents.com/docs/user-guide/sdk/agents/structured-output/#request-structured-output)
- [Strands · model providers · provider capabilities](https://strandsagents.com/docs/user-guide/sdk/model-providers/#provider-capabilities)
- [Pydantic · strict mode](https://docs.pydantic.dev/latest/concepts/strict_mode/#as-a-configuration-value) · [Zod · strict objects](https://zod.dev/api#zstrictobject)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/runtime-validation/README.md) if you need a refresher.

**Your task.** Require exactly source and rate. Reject a string in place of a number. Only after schema validation compare the source and value to M1. Preserve distinct reasons for rejection.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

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

- [ ] I can explain the decision at **validate structure** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Would the same equality test work if the service reported a fraction instead of a percentage?

[Next · Can we switch models without changing the report?](../20-providers/README.md)
