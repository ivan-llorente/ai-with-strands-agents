# 14 · AgentCore Identity and OAuth

[Previous · 13](../13-gateway/README.md) · [Teaching slides](../slides/14-identity.pdf) · [Project map](../syllabus.md)

## Whose permission reaches the service?

Both dashboards can find the shared lookup. Bea signs out of the service that stores incident notes, yet her dashboard session still works. If the assistant fetches a private note now, whose permission will it use?

We’ll follow the request from the signed-in engineer to the service holding the record. That’s where we can tell whether revoking access actually worked.

## Learning goal

Distinguish the caller’s identity from the credentials a tool uses downstream.

## What you will learn

- Check that the signed-in person owns the grant to read notes.
- Predict how revoking a grant changes what reaches the notes service.

## Exercise outcome

Record who can read a note and how many calls reach the simulated service.

## Before the workshop

Inbound authentication establishes who called the application. An outbound credential lets the application call another service. OAuth allows delegated access with limited scopes. Here a grant is a simulated record of consent for one user and operation. Revocation removes that access even while the user is still signed in.

```mermaid
flowchart LR
    A["Verified caller"] --> B["Match owner and scope"]
    B --> C["Count downstream calls"]
```

> [!TIP]
> Which identity belongs to the caller, and where would you configure the credential provider for the target?

- [AWS · runtime oauth](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html#runtime-oauth)
- [AWS · identity outbound credential provider](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-outbound-credential-provider.html#identity-outbound-credential-provider)
- [AWS · identity getting started](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-getting-started.html#identity-getting-started)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter loads the case you choose from [cases.json](cases.json) into the variable `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Check who signed in. Before reading a note, verify that the grant belongs to that person and includes `notes.read`. Try Alex, then Bea, then revoke access. Report why the request passed or failed and how many calls reached the service. Keep the note private.

1. Predict the result for the example below. Which input led you to that prediction?
2. Complete the starter. Run the command for your language three times, changing the last number from `1` to `2` and then `3`.
3. Create a fourth case by changing one input in a copy. Predict the outcome before running it. In pairs, swap roles for this test.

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

- [ ] I can show why Bea cannot use Alex’s grant even when both can sign in.
- [ ] I can show that a revoked grant results in zero calls to the notes service.

**Review question.** If a cached token survives revocation, what evidence would distinguish a stale grant from a still-valid sign-in?

[Next · Can a viewer turn a read into a write?](../15-policy/README.md)
