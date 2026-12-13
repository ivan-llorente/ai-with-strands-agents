# 02 · Give the model evidence it can use

[Previous · Your first program](../01-first-program/README.md)

The team wants to include payments in the checkout handover. Your first script worked because you had both numbers. The payments dashboard has no current reading. Entering zero would let the calculation run and could send the next shift looking in the wrong place.

We’ll turn the calculation into a reusable function that can report when the evidence is missing.

## Learning goal

Learn to turn a calculation into a reusable function and validate its inputs so that a language model receives reliable evidence.

## What you will learn

- Trace a JSON record through a function and its return value.
- Preserve a valid zero while rejecting missing or impossible readings.
- Write a prompt that asks for sources and uncertainty.

> [!TIP]
> In this section we’ll turn the calculation into a function. Follow the payments record first. Stop at the first line that rejects it and explain why the same line should let a real zero through.

## Exercise outcome

Run the same check for checkout and payments. Write a prompt using those results, then correct the sample handover.

## Read the data

Open [metrics.json](metrics.json). JSON is a text format for sharing structured data. Square brackets contain a list. Each pair of braces holds a record with named fields. The value `null` means a reading is missing in this dataset. Zero errors in 1,000 requests would be a measurement.

## Follow one record through the program

Open [Python](check.py) or [TypeScript](check.ts). The program imports a file reader, loads the records and repeats the same steps for each service.

1. A **function** groups reusable instructions. Find the definition of `rate` and the two inputs it expects.
2. An **if** condition checks the inputs. An early return ends the function when a value is unusable. Python uses `None` and TypeScript uses `null` here.
3. For valid inputs the function returns a number. The display code checks for a source and rounds the number only for the reader.

From the course root run one command.

| Environment | Command |
|---|---|
| Python on Windows | `.\.venv\Scripts\python.exe 02-evidence\check.py` |
| Python on macOS or Linux | `.venv/bin/python 02-evidence/check.py` |
| Node.js 24 | `node 02-evidence/check.ts` |

**Follow your language track.** In [Python’s JSON conversion table](https://docs.python.org/3.12/library/json.html#json.JSONDecoder), find the Python value produced by JSON `null`. In [TypeScript’s narrowing guide](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards), look up `typeof` guards and explain why the calculation runs only after both values pass the checks.

**Rebuild the check.** In your own copy, remove the body of `rate`. Rewrite it to reject missing counts, non-integers, negative errors, zero or negative requests and more errors than requests. Keep zero errors valid. Return a percentage for valid input.

- Python: review [function definitions](https://docs.python.org/3.12/tutorial/controlflow.html#defining-functions), [dict.get](https://docs.python.org/3.12/library/stdtypes.html#dict.get) for missing fields and [json.loads](https://docs.python.org/3.12/library/json.html#json.loads) for parsing text.
- TypeScript: review [parameter types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#parameter-type-annotations), [truthiness checks](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#truthiness-narrowing) and [JSON.parse examples](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse#using_json.parse). Why would a truthiness check lose a valid zero?

## Workshop · Try to break the report

Keep M1 as the source. Try 42 and then 0 errors in 1,000 requests. Then try 11 errors in 10 requests. Next try zero requests with zero errors. Finally restore the original counts and remove the errors field. Rerun after each edit. Predict each result before revealing the table below. Restore the original file when finished.

Keep the original JSON file for the next task.

<details>
<summary>Working solution · Python</summary>

Save as `solution.py` in `02-evidence` and run `../.venv/bin/python solution.py` on macOS or Linux, or `..\.venv\Scripts\python.exe solution.py` in Windows PowerShell, from that folder. Keep [metrics.json](metrics.json) beside the file.

```python
import json
from pathlib import Path


def rate(errors, requests):
    if type(errors) is not int or type(requests) is not int:
        return None
    if requests <= 0 or errors < 0 or errors > requests:
        return None
    return 100 * errors / requests


records = json.loads(Path(__file__).with_name("metrics.json").read_text())
for row in records:
    value = rate(row.get("errors"), row.get("requests"))
    source = row.get("source")
    if value is None or not source:
        print(row["service"], "unknown | missing or invalid evidence")
    else:
        print(row["service"], f"{value:.1f}% | {source}")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Save as `solution.ts` in `02-evidence` and run `node solution.ts` from that folder. Keep [metrics.json](metrics.json) beside the file.

```typescript
import { readFileSync } from "node:fs"

function rate(errors: unknown, requests: unknown): number | null {
  if (typeof errors !== "number" || typeof requests !== "number") return null
  if (!Number.isInteger(errors) || !Number.isInteger(requests)) return null
  if (requests <= 0 || errors < 0 || errors > requests) return null
  return 100 * errors / requests
}

const file = new URL("./metrics.json", import.meta.url)
const records = JSON.parse(readFileSync(file, "utf8"))
for (const row of records) {
  const value = rate(row.errors, row.requests)
  if (value === null || !row.source) {
    console.log(row.service, "unknown | missing or invalid evidence")
  } else {
    console.log(row.service, `${value.toFixed(1)}% | ${row.source}`)
  }
}
```

</details>

<details>
<summary>Expected output · validate each record</summary>

| Errors | Requests | Expected output |
|---:|---:|---|
| 42 | 1000 | 4.2% |
| 0 | 1000 | 0.0% |
| 0 | 0 | Unknown |
| 11 | 10 | Unknown |
| Delete the errors field | 1000 | Unknown |

Payments remains unknown throughout. Checking whether a value is missing explicitly preserves a valid zero.

</details>

## Turn the output into a prompt

Write your own prompt first. Include the two program results, a request to cite sources and an instruction for handling unknown values. Compare it with the example below.

The **context window** limits the amount of information a model can consider in a request and its response. A short set of labeled facts makes a handover easier to check. A sampling setting called **temperature** can influence how much the wording varies. Read [randomness and diversity](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html#inference-randomness) and identify which tokens become more likely as temperature drops. Lowering it cannot supply a missing fact.

Use [Amazon Bedrock’s prompt engineering concepts](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html#components-of-a-prompt) to identify the task and the context in your prompt.

Try this exercise on paper. One person plays the model and another checks the draft. Working alone, review the sample below.

**Sample to review.** “Checkout is above threshold. Payments has recovered.”

Rewrite the sample before opening the solution.

<details>
<summary>Worked example · prompt and corrected handover</summary>

> Write two sentences for the incident lead. Cite the source of each measurement. Label missing readings as unknown. Do not infer a cause.
>
> Checkout 4.2% (M1). Payments unknown. The investigation threshold is above 2% (R1).

The first claim lacks the number and citations. Recovery would require evidence about payments over time. A stronger draft reads “Checkout recorded 4.2% errors (M1), above the 2% investigation threshold (R1). Payments health is unknown.”

</details>

**Exit check.** The application supplied every fact in this exercise. What should happen if the incident lead asks when checkout was last deployed? The answer is absent from the prompt.

## Completion checklist

- [ ] I can point to the inputs, the calculation and the output in my chosen language.
- [ ] My tests distinguish zero errors in 1,000 requests from zero requests and a missing field.
- [ ] My revised handover cites M1 and R1 and leaves payments health unknown.

Keep your corrected handover and one question the supplied records cannot answer. In lesson 03 you will trace how an agent requests the missing evidence.

[Next · Who chooses the next lookup?](../03-agent-loop/README.md)
