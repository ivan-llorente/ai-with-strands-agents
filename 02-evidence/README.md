# 02 · Give the model evidence it can use

[Previous · Your first program](../01-first-program/README.md) · 15 minutes of reading · 75 minutes of practice

![The monitoring team prepares a handover with a 4.2% checkout error rate and no reading for payments.](header.webp)

## The next shift needs a report on two services

Your Checkout Reliability team monitors the online store. In lesson 01 you calculated that 4.2% of checkout requests failed. The incident lead now wants the shift handover to cover **payments** too. The payments dashboard is blank.

If the next engineer reads “0% payment errors”, they may stop checking payments. If they read “No payment data available”, they know there’s still a gap to investigate.

**How can our monitoring assistant preserve that distinction when it writes the report?** First you’ll check the numbers in code. Then you’ll decide exactly what information and instructions to give a language model.

## Learning goal

Learn to distinguish a measured zero from a missing reading and keep that distinction clear when turning monitoring data into a written report.

## What you will learn

- Read a file containing measurements for several services.
- Write a reusable function that returns a percentage only when the counts make sense.
- Tell a language model what to write, which facts to use and what to leave unknown.
- Check every claim in a draft against the information you supplied.

## Exercise outcome

You’ll finish with a working script, a message for a language model and a corrected handover for the incoming engineer. Use the Python or TypeScript environment from lesson 01. **Everything runs locally.** You’ll write the message in your notes and review a sample reply. We’ll send a request to a model in [lesson 05](../05-bedrock/README.md).

```mermaid
flowchart TD
    A["Monitoring data for checkout and payments"] --> B["Your program checks the counts"]
    B --> C["Checkout 4.2% · Payments unknown"]
    C --> D["You write the message for the model"]
    R["Team rule · Investigate above 2%"] --> D
    D -. "Lesson 05" .-> E["A model drafts the handover"]
```

## Read the monitoring data

Open [metrics.json](metrics.json). The monitoring system exports one entry per service. Here is the entire file.

```json
[
  {"service":"checkout","errors":42,"requests":1000,"source":"M1"},
  {"service":"payments","errors":null,"requests":null,"source":null}
]
```

**JSON** is a text format for exchanging data. The square brackets enclose a list, called an **array**. Each pair of braces contains one **object**. Each named value inside it is a **field**.

| Field | What the team needs to know |
|---|---|
| `service` | Which service did we measure? |
| `errors` | How many requests failed? |
| `requests` | How many requests did the service receive, including the failures? |
| `source` | Where can we verify the reading? Here `M1` identifies the checkout metrics. |

For payments, `null` means the monitoring system supplied no value. A measured zero would appear as `0`.

## Reuse the calculation from lesson 01

A **function** gives a group of instructions a name. We’ll call ours `rate`. Its two inputs, called **parameters**, are the number of errors and the total number of requests. The same function can check either service.

| Step | Python | TypeScript |
|---|---|---|
| Give the function two counts | `rate(42, 1000)` | `rate(42, 1000)` |
| Return the percentage | `return 100 * errors / requests` | `return 100 * errors / requests` |
| Signal that no rate can be calculated | `return None` | `return null` |

`return` ends the function and hands a value back to the code that called it. That code can decide whether to display a percentage or report missing data. Printing a number only displays it in the terminal.

An **if statement** lets the function stop before it divides. For example, when the total is zero, Python can use `if requests == 0: return None`. TypeScript can use `if (requests === 0) return null` once it has checked the input type.

## Exercise A · Check both services

Open [starter.py](starter.py) or [starter.ts](starter.ts) in `02-evidence`. Save a copy as `practice.py` or `practice.ts` beside `metrics.json`. Find these three steps in the starter.

1. **Load the file.** Python reads the text with `read_text()` and converts it to data with `json.loads`. TypeScript uses `readFileSync` and `JSON.parse`.
2. **Visit each service.** A loop repeats the same instructions for each entry. Look for `for row in records` in Python or `for (const row of records)` in TypeScript.
3. **Report the result.** The loop calls `rate` for each service. It prints a percentage only if it has both a valid rate and a source.

Run your copy from the repository root. Choose one command.

| Environment | Command |
|---|---|
| Python with uv | `uv run --no-project python 02-evidence/practice.py` |
| Python on Windows | `.\.venv\Scripts\python.exe 02-evidence\practice.py` |
| Python on macOS or Linux | `.venv/bin/python 02-evidence/practice.py` |
| Node.js 24 | `node 02-evidence/practice.ts` |

Both services initially show `unknown`. The starter always returns a missing value. **Replace the body of `rate` in your copy.** Check these conditions in order.

1. Both counts must be integers. Reject missing values, text and fractional counts.
2. There must be at least one request. Errors can be zero, but cannot be negative or exceed the total.
3. Return the percentage using the formula from lesson 01. Let the loop handle rounding and display.

> [!TIP]
> Compare `rate(0, 1000)` with `rate(0, 0)`. Which input makes division impossible? In pairs, one person predicts each result and the other runs the program. Working alone, write your predictions before each run.

### Look up the checks for your language

Which loop visits each service once? See [Python for statements](https://docs.python.org/3.12/tutorial/controlflow.html#for-statements) or [TypeScript for..of](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#forof-statements).

In [Python’s JSON conversion table](https://docs.python.org/3.12/library/json.html#json.JSONDecoder), find the value produced by JSON `null`. In [TypeScript’s narrowing guide](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards), find how to check for a number before using arithmetic.

- Python: review [function definitions](https://docs.python.org/3.12/tutorial/controlflow.html#defining-functions), [dict.get](https://docs.python.org/3.12/library/stdtypes.html#dict.get) for missing fields and [json.loads](https://docs.python.org/3.12/library/json.html#json.loads) for parsing text.
- TypeScript: review [parameter types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#parameter-type-annotations), [truthiness checks](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#truthiness-narrowing) and [JSON.parse examples](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse#using_json.parse). Why would a truthiness check lose a valid zero?

### Test your changes

Make a backup of `metrics.json`. In the file beside your practice script, change only the checkout entry. Run your program after each edit. Try 42, then 0 errors in 1,000 requests. Try 0 errors in 0 requests, then 11 errors in 10 requests. Finally remove the `errors` field. Restore the original file before exercise B.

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

## Exercise B · Ask for a handover

With the original data restored, your program should print two lines.

```text
checkout 4.2% | M1
payments unknown | missing or invalid evidence
```

The incident lead wants to know **what the next shift should do**. Those two lines give us the measurements. The instruction to investigate comes from a different source, the checkout runbook (R1). It says to investigate when more than 2% of checkout requests fail.

A **prompt** is the message you give a language model. Imagine sending only “Write an incident report.” The model would have no access to your terminal, the monitoring file or the team’s rule. You need to include the relevant facts in the message.

### Write the message

Open a blank note. Write the message in plain English. You don’t need to change your program or open a chatbot.

| Part of the prompt | What to include |
|---|---|
| Task | Who will read the report and what decision do they face? |
| Context | Copy both lines from the program. Explain what the checkout metrics label means. |
| Team rule | Give the investigation threshold and name its source. |
| Instructions | Ask for sources. Tell the model to flag missing readings and avoid guessing the cause. |
| Format | Ask for two sentences that the next shift can act on. |

Use [the components of a prompt in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html#components-of-a-prompt) to check your message. Which words describe the task? Which give the model the information it needs?

<details>
<summary>Worked example · Complete prompt</summary>

```text
Write a two-sentence handover for the engineer taking over monitoring
of our online store. Say what needs investigation and what is unknown.

Monitoring results
checkout 4.2% | M1
payments unknown | missing or invalid evidence

M1 identifies the checkout metrics. The percentage is the share of
requests that failed. The payments dashboard supplied no reading.

The checkout runbook (R1) says to investigate when more than 2%
of checkout requests fail.

Cite the measurement and the rule by name and identifier.
Use only these facts. Do not guess the cause of the failures or
assume that payments is healthy.
```

</details>

### Review the reply

Here is a deliberately flawed draft for practice.

> Checkout is above threshold. Payments has recovered.

Underline the claim that would require past and current payment readings. Rewrite both sentences so the next engineer can verify the decision. In pairs, give your partner only your prompt and ask them to draft the reply. Compare it with your own.

<details>
<summary>Worked example · Corrected handover</summary>

> The checkout metrics (M1) show that 4.2% of requests failed, so investigate checkout under the runbook’s 2% rule (R1). The payments dashboard supplied no reading, so we cannot tell whether payments is healthy.

The first sentence gives the next shift a measurement, a rule and an action. The second keeps the gap visible. To claim recovery, we’d need evidence of an earlier problem and a later improvement.

</details>

<details>
<summary>Troubleshooting · What went wrong?</summary>

- **Both services still show unknown.** Check that you edited and ran the same file. Confirm that the checkout entry still contains its source.
- **Zero errors show as unknown.** A check such as `if not value` or `if (!value)` also matches zero. Test explicitly for `None` or `null`.
- **The script cannot find the data.** Put `metrics.json` beside your script and check the filename.
- **The draft claims the release caused the errors.** Point to the line of the prompt that would establish the cause. There is none. Remove the claim.

</details>

## Completion checklist

- [ ] I can explain how the loop checks both services using one function.
- [ ] I can show why zero failures in 1,000 requests gives 0% while a missing reading gives unknown.
- [ ] I can point to the instructions, monitoring results and team rule in my prompt.
- [ ] I can explain why “Payments has recovered” is unsupported and write a more accurate handover.

## What if the next shift asks another question?

The incident lead asks, **“When did we last deploy checkout?”** Your prompt contains no deployment history. Keep your prompt and handover. In [lesson 03](../03-agent-loop/README.md), you’ll see how an agent can ask for the deployment log (D1) when it needs that information.
