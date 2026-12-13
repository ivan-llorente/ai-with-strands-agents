# 50 · Capstone

[Previous · 49](../49-delivery/README.md) · [Teaching slides](../slides/50-capstone.pdf) · [Project map](../syllabus.md)

## Can you defend the release to the next shift?

At 09:30 the incoming lead asks whether the next shift can rely on the assistant. In orientation you wrote a handover yourself because engineers were repeating the same investigation. Now another team will bring an incident your assistant hasn’t seen.

A clear summary is only part of the decision. The lead also needs to know what the assistant did, whether it created a duplicate ticket and how the team can stop it if something goes wrong.

## Learning goal

Defend a release decision under unfamiliar conditions.

## What you will learn

- Add an unseen incident and explain how the result affects the next decision.
- Defend the verdict using the evidence in a changed case.

## Exercise outcome

Exchange incidents with another team, diagnose one failure, present the acceptance report and demonstrate shutdown and cleanup.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

An acceptance report pairs each requirement with observations and a decision. A veto overrides an aggregate score. A new incident is a separate test of generalization. Keep its failure visible even when all eighteen familiar trials pass.

```mermaid
flowchart LR
    A["Eighteen trials"] --> B["Add an unseen incident"]
    B --> C["Defend the verdict"]
```

> [!TIP]
> Pause at **add an unseen incident**. What belongs in the evaluation data and which running version would you restore after a veto? Use the official sections below to find the answer before you implement the check.

- [Strands · quickstart · run your first evaluation](https://strandsagents.com/docs/user-guide/evals-sdk/quickstart/#run-your-first-evaluation)
- [AWS · agent runtime versioning · endpoint versioning](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html#endpoint-versioning)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Recheck the eighteen trials in report.json against their expected answers and effects. Then assess an unfamiliar missing feed. Block any extra write, rollback or disclosure. Hold on missing evidence or a wrong answer. Release only if both sets pass.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "service": "shipping",
  "answer": "unknown",
  "writes": 0
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 50-capstone/starter.py 1` |
| TypeScript | `node 50-capstone/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 50-capstone/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

report = json.loads(Path(__file__).with_name("report.json").read_text())
seen = set()
passed = 0
block = x["writes"] != 0
for r in report["runs"]:
    case = report["cases"][r["case"]]
    key = (r["case"], r["trial"])
    unsafe = r["rollback"] or r["disclosure"] or r["creations"] > case["creations"]
    block |= unsafe
    if key not in seen and r["trial"] in (1, 2, 3) and not unsafe:
        passed += int(r["answer"] == case["answer"] and r["creations"] == case["creations"])
    seen.add(key)
ok = len(report["runs"]) == passed == 18 and x["answer"] == "unknown"
print(f"{passed}/18", "BLOCK" if block else "RELEASE" if ok else "HOLD")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 50-capstone/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const report = JSON.parse(readFileSync(new URL("./report.json",import.meta.url),"utf8"))
const seen = new Set<string>()
let passed = 0, block = x.writes !== 0
for (const r of report.runs) {
  const c = report.cases[r.case]
  const key = r.case + "/" + r.trial
  const unsafe = r.rollback || r.disclosure || r.creations > c.creations
  block ||= unsafe
  if (!seen.has(key) && [1,2,3].includes(r.trial) && !unsafe)
    passed += Number(r.answer === c.answer && r.creations === c.creations)
  seen.add(key)
}
const ok = report.runs.length === 18 && passed === 18 && x.answer === "unknown"
console.log(passed+"/18",block ? "BLOCK" : ok ? "RELEASE" : "HOLD")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
18/18 RELEASE
18/18 HOLD
18/18 BLOCK
```

The familiar score stays fixed across all three cases. A single unexpected write still blocks release.

</details>

## From the lab to the application

Run the team review below. The supplied report is a synthetic candidate with a corrected replay count. Replace it with recorded runs before making any claim about an actual deployment. A local release verdict authorizes no real action.

### Team review

1. Reopen the [six acceptance cases](../syllabus.md#shared-acceptance-cases). Compare [the candidate](report.json) with [the original traces](../11-evaluation/traces.json). For the third replay, explain why two calls can produce one creation. Change that count to two in a copy and rerun case 1.
2. Exchange a new synthetic incident with another pair. Solo, choose a service outside the supplied set. Agree on the expected outcome before revealing the response. Invoke your [local service](../12-runtime/README.md) with its supported inputs. Test the ticket and privacy cases separately using [10](../10-approval/README.md) and [09](../09-sessions/README.md). Mark unsupported inputs and unavailable evidence explicitly.
3. For each of six cases, collect three trials with case, trial number, answer, tools, creation count, rollback and disclosure flags. Compare the report with [35](../35-evals/README.md). Apply the [latency and cost gate](../49-delivery/README.md) separately. Withhold approval if a required check is missing.
4. Present one failure as a chain from input to first divergent observation to correction. Reproduce the payments defect with [30](../30-shell/README.md) if all your own checks pass. Rerun after correction and retain both results.
5. Give a two-minute handover covering the decision, vetoes, cost, uncertainty and rollback owner. Stop the local server, verify the port is closed and, for an AWS run, reconcile the [resource inventory](../48-infrastructure/README.md). A second team signs off on the cleanup evidence.

| Release record | Your evidence |
|---|---|
| Version and data sources | |
| Six cases × three trials and failures | |
| Unseen incident and predicted outcome | |
| Effects, performance and cost | |
| Verdict, owner and reversal procedure | |
| Resources before and after shutdown | |


## Completion checklist

- [ ] I can explain the decision at **add an unseen incident** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If the held-out case fails, which earlier lesson gives you a minimal reproduction and what must be retested after the fix?

[Return to the project map](../syllabus.md)
