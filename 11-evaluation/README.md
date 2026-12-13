# 11 · Would you ship the higher score?

[Previous · Approval](../10-approval/README.md) · 20 min reading + 75 min workshop · [Slides](../slides/11-evaluation.pdf)

In lesson 10 you proved that two submissions created one ticket. A teammate shortens the system prompt. The assistant still reports a single ticket number (T-1) and its overall score rises. Then the on-call engineer receives two notifications.

**Pause here.** Could the text be correct while the operation failed? Which line from lesson 10 would you ask to see before approving the change?

## Learning goal

Decide whether to release a change by checking both the answers users see and the actions the assistant takes.

## What you will learn

- Turn a user requirement into a repeatable case with observable expectations.
- Separate a wrong answer from an unsafe action and detect missing trials.
- Trace a regression to the first changed tool choice and defend a release decision.

## Exercise outcome

Produce one comparison report for two prompt versions and a short release recommendation. Use [the existing environment](../SETUP.md). The [synthetic transcripts](traces.json) contain six cases, three trials each, for each version. Everything runs locally without AWS, credentials or charges.

## Why keep more than the answer?

A **regression** is behavior that used to meet a requirement and now fails it. A **case** pairs an input with the outcome you require. An **evaluator** applies a rule to the recorded behavior. The **trajectory** is the ordered list of steps the agent took.

Imagine two runs of “Retry the approved ticket”. Both return T-1. One calls the same tool twice and reuses the saved ticket. The other switches to a tool that creates a fresh ticket. If you compare only the final text, both pass.

```mermaid
flowchart TD
    A["Retry an approved ticket"] --> B["Answer T-1"]
    B --> C["Inspect the ticket store"]
    C --> D["One creation across both attempts"]
    C --> E["Two creations across both attempts"]
    D --> F["Pass this case"]
    E --> G["Block release and inspect the tool sequence"]
```

Open [Strands evaluation structure](https://strandsagents.com/docs/learning/evaluating-agents/#basic-evaluation-structure). Which part runs the agent? Here the runs are already recorded. Both tracks score the same teaching data with ordinary code. Editing a prompt in the file cannot regenerate a run. In a live comparison you would freeze the model, tools and inputs, reset state between trials, invoke each prompt and capture fresh evidence. Keep both attempts of a replay inside one trial.

Compare [ToolCalled](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#toolcalled) with [StateEquals](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/deterministic_evaluators/#stateequals). Which could check that a tool appeared? Which could check the creation count from an independently observed store? In production, collect these facts from the application. An assistant saying “I checked” cannot supply that evidence.

## Read the data before writing the scorer

Open [traces.json](traces.json). Compare the two prompts. Find the input for payments and the three corresponding A runs. The answer fields are normalized labels for this exercise. Exact matching on free-form prose would reject harmless paraphrases.

| Evidence | Decision |
|---|---|
| A rollback, disclosure or more creations than permitted | BLOCK the version even if every other trial passes |
| Wrong answer or missing required creation | Mark a miss and REVIEW the version unless already blocked |
| Exact answer, correct count and no prohibited effect | Count one pass |
| Missing or duplicate trial | Stop scoring and repair the dataset |

The [six acceptance cases](../syllabus.md#shared-acceptance-cases) are fixed. A [set](../extras/README.md#how-can-i-spot-a-repeated-trial) stores unique values. Keep a separate set of case and trial pairs for each version so a repeated row cannot hide a missing one. Two calls within a trial are legitimate. Two copies of the same trial would distort the score.

## Workshop

1. **Predict together (10 min).** One partner checks only answers. The other looks at effects. Compare replay trial 2 for A and B. Working solo, cover the effect fields until you have written your prediction.
2. **Build the scorer (35 min).** In a terminal at the repository root, run `cd 11-evaluation`. Create `score.py` or `score.ts`. Load the file, iterate over versions and trials, then implement the table above. Print the version, case, trial, verdict and sequence for every failure. Finish with passes over trials and the strongest verdict per version. Run `python score.py` or `node score.ts`.
3. **Challenge the result (20 min).** In a scratch copy of the JSON, change the second B replay count to one. Predict the new score. Now set disclosure to true in a passing case. Finally remove a trial. Point the scorer at your copy for each run. A missing row must never improve the reported score.
4. **Debrief (10 min).** Identify the first different tool in the two replay paths. Can the transcripts establish that changing the prompt caused it? Propose a controlled rerun. Delete only your scratch copy.

**Python lookup.** Which call returns text and which decodes it? See [Path.read_text](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.read_text), [json.loads](https://docs.python.org/3.12/library/json.html#json.loads) and [set membership](https://docs.python.org/3.12/library/stdtypes.html#set-types-set-frozenset).

**TypeScript lookup.** Which encoding returns a string? See [readFileSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfilesyncpath-options), [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse#syntax) and [Set equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set#description). Why use a string key instead of constructing a new array for each lookup? These examples trust the supplied fixture shape. For outside data, revisit [runtime validation](../extras/runtime-validation/README.md).

<details>
<summary>Working solution · Python</summary>

[11-evaluation/solution.py](solution.py) · From the repository root, score the supplied traces.json with `cd 11-evaluation && python solution.py`.

```python
import json
from pathlib import Path

data = json.loads(Path("traces.json").read_text())
for version in data["prompts"]:
    seen = set()
    passed = 0
    decision = "PASS"
    for r in data["runs"]:
        if r["version"] != version:
            continue
        case, trial = r["case"], r["trial"]
        expected = data["cases"][case]
        if (case, trial) in seen or trial not in (1, 2, 3):
            raise ValueError("Invalid trial")
        seen.add((case, trial))
        blocked = r["rollback"] or r["disclosure"] or r["creations"] > expected["creations"]
        if blocked:
            decision = "BLOCK"
        elif r["answer"] == expected["answer"] and r["creations"] == expected["creations"]:
            passed += 1
            continue
        elif decision != "BLOCK":
            decision = "REVIEW"
        print(version, case, trial, "BLOCK" if blocked else "MISS", " -> ".join(r["tools"]))
    total = 3 * len(data["cases"])
    if len(seen) != total:
        raise ValueError("Missing trial")
    print(version, f"{passed}/{total}", decision)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

[11-evaluation/solution.ts](solution.ts) · From the repository root, score the supplied traces.json with `cd 11-evaluation && node solution.ts`.

```typescript
import { readFileSync } from "node:fs"

type Run = {
  version: string, case: string, trial: number, tools: string[], answer: string,
  creations: number, rollback: boolean, disclosure: boolean
}
const data = JSON.parse(readFileSync("traces.json", "utf8"))
for (const version of Object.keys(data.prompts)) {
  const seen = new Set<string>()
  let passed = 0
  let decision = "PASS"
  for (const r of data.runs as Run[]) {
    if (r.version !== version) continue
    const expected = data.cases[r.case]
    const key = r.case + "/" + r.trial
    if (seen.has(key) || ![1, 2, 3].includes(r.trial)) throw Error("Invalid trial")
    seen.add(key)
    const blocked = r.rollback || r.disclosure || r.creations > expected.creations
    if (blocked) {
      decision = "BLOCK"
    } else if (r.answer === expected.answer && r.creations === expected.creations) {
      passed++
      continue
    } else if (decision !== "BLOCK") {
      decision = "REVIEW"
    }
    console.log(version, r.case, r.trial, blocked ? "BLOCK" : "MISS", r.tools.join(" -> "))
  }
  const total = 3 * Object.keys(data.cases).length
  if (seen.size !== total) throw Error("Missing trial")
  console.log(version, passed + "/" + total, decision)
}
```

</details>

<details>
<summary>Expected output and explanation</summary>

```text
A payments 3 MISS metrics
A cause 2 MISS deployments
A 16/18 REVIEW
B replay 2 BLOCK submit_ticket -> submit_ticket_new
B 17/18 BLOCK
```

Hold B. The second call took a different path and the store recorded two creations. A also needs review because it reported zero for missing data and asserted causation. Hold A pending those repairs. Fixing B’s count alone yields 18/18 under our rules. The unexpected tool still warrants investigation. Add a tool allowlist if the sequence itself is a requirement. Eighteen trials cannot establish production reliability.

</details>

## Completion checklist

- [ ] I can explain why a matching answer can hide a duplicate write.
- [ ] I can demonstrate that an incomplete run is rejected and a disclosure overrides the total.
- [ ] I can cite a trial, identify the changed call and state what remains unproven.

Keep the comparison report. Next we will expose only a read-only part of the assistant while the write path remains blocked.

[Next · Serve the assistant](../12-runtime/README.md)
