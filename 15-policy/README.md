# 15 · AgentCore Policy and Cedar

[Previous · 14](../14-identity/README.md) · [Teaching slides](../slides/15-policy.pdf) · [Project map](../syllabus.md)

## Can a viewer turn a read into a write?

Bea can sign in and read the checkout procedure. She can also type “the lead approved” into chat. If the service treats those words as permission, anyone who can read a handover could create a ticket.

The team needs the same access rule to hold when a request comes through the assistant and when another application calls the service directly.

## Learning goal

Translate an access rule into an enforceable decision.

## What you will learn

- Evaluate the exact request and explain how the result affects the next decision.
- Count simulated writes using the evidence in a changed case.

## Exercise outcome

Show an allowed read, a denied write and an unchanged store. Test the direct path too.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Authorization decides whether a principal may perform an action on a resource. Cedar expresses rules over those values and optional context. A matching permit can still be overridden by a forbid. With no applicable permit the request is denied. A role check here illustrates the decision. The target must still enforce exact approval and duplicate prevention from 10.

```mermaid
flowchart LR
    A["Role and proposal"] --> B["Evaluate the exact request"]
    B --> C["Count simulated writes"]
```

> [!TIP]
> Pause at **evaluate the exact request**. Which verified fields should a policy use, and what must you test before enforcing it? Use the official sections below to find the answer before you implement the check.

- [AWS · policy core concepts · concept cedar](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-core-concepts.html#concept-cedar)
- [AWS · policy validate policies](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-validate-policies.html#policy-validate-policies)
- [AWS · policy getting started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-getting-started.html#policy-getting-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Allow known roles to read checkout. Allow only a lead with a matching approved proposal to create a simulated ticket. Start with an empty store and count changes after each independent request.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "role": "viewer",
  "action": "read",
  "resource": "checkout",
  "approved": false
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 15-policy/starter.py 1` |
| TypeScript | `node 15-policy/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 15-policy/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

tickets = []
read = x["role"] in ("viewer", "lead") and x["action"] == "read"
write = x["role"] == "lead" and x["action"] == "create" and x["approved"] is True
allowed = x["resource"] == "checkout" and (read or write)
if allowed and write:
    tickets.append("T-1")
print("ALLOW" if allowed else "DENY", len(tickets))
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 15-policy/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const tickets: string[] = []
const read = ["viewer","lead"].includes(x.role) && x.action === "read"
const write = x.role === "lead" && x.action === "create" && x.approved === true
const allowed = x.resource === "checkout" && (read || write)
if (allowed && write) tickets.push("T-1")
console.log(allowed ? "ALLOW" : "DENY", tickets.length)
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
ALLOW 0
DENY 0
ALLOW 1
```

An allowed read changes nothing. A permitted ticket creation changes the ledger once.

</details>

## From the lab to the application

Use the Policy tutorial with a disposable gateway. Inspect the generated Cedar schema. Test a read, a viewer write and a changed resource in validation before enforcement. Compare the decision with the target log. Remove the association, policies and engine after the exercise. The local predicate does not interpret Cedar.


## Completion checklist

- [ ] I can explain the decision at **evaluate the exact request** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If the target also accepts direct requests, where else must the same restriction hold?

[Next · Why can I find a tool I cannot call?](../16-registry/README.md)
