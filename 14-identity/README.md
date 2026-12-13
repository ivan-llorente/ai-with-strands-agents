# 14 · AgentCore Identity and OAuth

[Previous · 13](../13-gateway/README.md) · [Teaching slides](../slides/14-identity.pdf) · [Project map](../syllabus.md)

## Whose permission reaches the service?

Both dashboards can find the shared lookup. Bea signs out of the service that stores incident notes, yet her dashboard session still works. If the assistant fetches a private note now, whose permission will it use?

We’ll follow the request from the signed-in engineer to the service holding the record. That’s where we can tell whether revoking access actually worked.

## Learning goal

Distinguish the caller’s identity from the credentials a tool uses downstream.

## What you will learn

- Match owner and scope and explain how the result affects the next decision.
- Count downstream calls using the evidence in a changed case.

## Exercise outcome

Trace the same lookup for a viewer and a lead, then revoke the test grant.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

Inbound authentication establishes who called the application. An outbound credential lets the application call another service. OAuth allows delegated access with limited scopes. Here a grant is a simulated record of consent for one user and operation. Revocation removes that access even while the user is still signed in.

```mermaid
flowchart LR
    A["Verified caller"] --> B["Match owner and scope"]
    B --> C["Count downstream calls"]
```

> [!TIP]
> Pause at **match owner and scope**. Which identity belongs to the caller, and where would you configure the credential provider for the target? Use the official sections below to find the answer before you implement the check.

- [AWS · runtime oauth](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html#runtime-oauth)
- [AWS · identity outbound credential provider](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-outbound-credential-provider.html#identity-outbound-credential-provider)
- [AWS · identity getting started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-getting-started.html#identity-getting-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Check verified identity first, then match the grant owner and notes.read scope. Log only the reason and the number of downstream calls. Repeat as Bea after Alex and after revocation.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "actor": "alex",
  "grant": "alex",
  "scope": "notes.read"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 14-identity/starter.py 1` |
| TypeScript | `node 14-identity/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 14-identity/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

actor = x["actor"]
ok = bool(actor) and actor == x["grant"] and x["scope"] == "notes.read"
print(actor, "READ 1" if ok else "DENY 0")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 14-identity/solution.ts 1`.

```typescript
import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const ok = x.actor && x.actor === x.grant && x.scope === "notes.read"
console.log(x.actor, ok ? "READ 1" : "DENY 0")
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
alex READ 1
bea DENY 0
bea DENY 0
```

A grant for Alex cannot be borrowed by Bea, even when both work on checkout.

</details>

## From the lab to the application

In the Identity tutorial use a test provider and separate test users. Request read-only consent, observe a successful read and revoke the grant at the provider. Check token expiry and retry with fresh credentials. Remove the test provider and workload identity. The fixture contains post-verification claims and never verifies or issues tokens.


## Completion checklist

- [ ] I can explain the decision at **match owner and scope** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** If a cached token survives revocation, what evidence would distinguish a stale grant from a still-valid sign-in?

[Next · Can a viewer turn a read into a write?](../15-policy/README.md)
