# Validate tool inputs with Zod and Pydantic

[Extras](../README.md) · 15 minutes · [Teaching slides](../../slides/runtime-validation.pdf) · [Return to lesson 06](../../06-tools/README.md)

## Learning goal

Learn to check data at the point where it enters an application and distinguish an invalid request from a valid request with no matching data.

## What you will learn

- Explain when a static type helps and when a runtime check must run.
- Define required fields, reject unexpected keys and constrain an integer.
- Route only validated input to a lookup.

> [!TIP]
> In lesson 06 the metrics tool accepts a service name. Here we’ll add a time window. Predict what happens if the model sends `"5"` instead of `5`. Would you notice the difference in a terminal log?

## Exercise outcome

Write a validator for a simulated metrics lookup. Accept a nonempty service name and an integer from 1 through 60 minutes. Reject extra keys. Only checkout has a record. The time window is a new constraint for this exercise. Leave the lesson 06 files unchanged.

```mermaid
flowchart TD
    A["External input"] --> B{"Matches the schema?"}
    B -->|No| C["INVALID · skip lookup"]
    B -->|Yes| D{"Service in catalog?"}
    D -->|No| E["UNKNOWN"]
    D -->|Yes| F["FOUND"]
```

A **schema** describes the data a function accepts. A type checker reviews code before it runs. A runtime validator inspects actual values arriving from outside the program. Neither can prove that a well-formed service exists or that the caller may access it.

## TypeScript · Zod

Zod is a library for building executable schemas. TypeScript’s `type` declarations disappear at runtime. A Zod schema remains a JavaScript value with methods you can call.

1. Open [the TypeScript starter](starter.ts). Compare [objects](https://zod.dev/api#objects) and [strict objects](https://zod.dev/api#zstrictobject). By default Zod strips unknown keys. Which constructor makes them an error?
2. Read [integers](https://zod.dev/api#integers). Use `z.int()` with inclusive bounds. A string containing digits must fail.
3. Compare [parse and safeParse](https://zod.dev/basics#handling-errors). The first throws on invalid input. The second returns a result with a success flag. Find where the code checks that flag before calling the lookup.
4. Read [type inference](https://zod.dev/basics#inferring-types). `z.infer<typeof Query>` gives the lookup its TypeScript type. Which line checks the incoming value while the program runs?

## Python · Pydantic

Pydantic builds a validator from an annotated model. An ordinary Python function annotation by itself does not validate its arguments.

1. Open [the Python starter](starter.py). Inspect [strict configuration](https://docs.pydantic.dev/latest/concepts/strict_mode/#strict-mode-with-configdict) and [extra data](https://docs.pydantic.dev/latest/concepts/models/#extra-data). Strict mode prevents conversion of the string to an integer. Rejecting extra keys needs a separate setting.
2. Use [field constraints](https://docs.pydantic.dev/latest/concepts/fields/#field-constraints) to express inclusive limits with `ge` and `le`.
3. Read [validating data](https://docs.pydantic.dev/latest/concepts/models/#validating-data) and [error handling](https://docs.pydantic.dev/latest/concepts/models/#error-handling). Follow the exception path. Why does the lookup never run after validation fails?

## Workshop

Follow [setup](../../SETUP.md) for your language and run from the repository root. Node.js 24 uses Zod 4. Python 3.12 uses Pydantic 2. Everything runs locally after installation. No credentials, charges or cleanup are required.

| Track | Run the starter |
|---|---|
| TypeScript | `node extras/runtime-validation/starter.ts` |
| Python | `python extras/runtime-validation/starter.py` |

1. Copy your starter to a scratch file beside it. Predict the five outcomes. In pairs, have one person explain a prediction while the other runs the file. Solo learners can record predictions next to the inputs.
2. Tighten only the schema in the copy. Keep the lookup unchanged. Compare before and after, especially the quoted number and the extra field.
3. Change the first input to 60, then 61, then 1.5 minutes. Finally try a valid query for catalog. Explain why only some requests reach the lookup.

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node extras/runtime-validation/solution.ts` from the course root. The five inputs are included.

```typescript
import { z } from "zod"

const Query = z.strictObject({
  service: z.string().min(1),
  minutes: z.int().min(1).max(60)
})
type QueryInput = z.infer<typeof Query>

function lookup(query: QueryInput) {
  return query.service === "checkout" ? "FOUND" : "UNKNOWN"
}

const inputs: unknown[] = [
  { service: "checkout", minutes: 5 },
  { service: "checkout", minutes: "5" },
  { service: "checkout", minutes: 0 },
  { service: "checkout", minutes: 5, extra: true },
  { service: "catalog", minutes: 5 }
]
for (const input of inputs) {
  const result = Query.safeParse(input)
  if (result.success) console.log(lookup(result.data))
  else console.log("INVALID", result.error.issues[0].path[0] ?? "object")
}
```

</details>

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python extras/runtime-validation/solution.py` from the course root. The five inputs are included.

```python
from pydantic import BaseModel, ConfigDict, Field, ValidationError


class Query(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")
    service: str = Field(min_length=1)
    minutes: int = Field(ge=1, le=60)


def lookup(query: Query) -> str:
    return "FOUND" if query.service == "checkout" else "UNKNOWN"


inputs = [
    {"service": "checkout", "minutes": 5},
    {"service": "checkout", "minutes": "5"},
    {"service": "checkout", "minutes": 0},
    {"service": "checkout", "minutes": 5, "extra": True},
    {"service": "catalog", "minutes": 5},
]
for item in inputs:
    try:
        query = Query.model_validate(item)
    except ValidationError as error:
        print("INVALID", error.errors()[0]["loc"][0])
    else:
        print(lookup(query))
```

</details>

<details>
<summary>Expected output and explanation</summary>

| Input | Result | Reason |
|---|---|---|
| checkout, 5 | FOUND | The service exists. |
| checkout, "5" | INVALID minutes | A string was supplied. |
| checkout, 0 | INVALID minutes | The lower bound is 1. |
| checkout, 5, extra key | INVALID object or INVALID extra | Zod reports the object here. Pydantic identifies the extra field. |
| catalog, 5 | UNKNOWN | Validation passed. The lookup found no record. |

60 is accepted. 61 exceeds the limit. 1.5 fails the integer requirement.

</details>

## Completion checklist

- [ ] I can identify the line that validates incoming values.
- [ ] I can explain which settings reject extra keys and quoted numbers.
- [ ] I can demonstrate a valid request with an unknown service.

**Back to Strands.** Compare the [custom tool example](https://strandsagents.com/docs/user-guide/sdk/tools/custom-tools/#basic-example) with [lesson 06](../../06-tools/README.md#find-the-implementation-details). TypeScript supplies a Zod schema as `inputSchema`. Python’s decorator derives the tool description and input schema from the function. Our standalone Pydantic rules apply when we explicitly call them. In [lesson 07](../../07-streaming/README.md), explain why a tool with no arguments can use `z.object({})` and what changes if it uses `z.strictObject({})`.
