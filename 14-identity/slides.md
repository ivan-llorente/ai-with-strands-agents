---
marp: true
paginate: true
---

# Whose permission reaches the service?

Distinguish the caller’s identity from the credentials a tool uses downstream.

<!-- Both dashboards can discover the same lookup. Bea signs out of the downstream service, yet her dashboard session still works. Can a successful sign-in prove that the agent may fetch a private incident note? -->

---

# Match owner and scope

Inbound authentication establishes who called the application. An outbound credential lets the application call another service. OAuth allows delegated access with limited scopes. Here a grant is a simulated record of consent for one user and operation. Revocation removes that access even while the user is still signed in.

<!-- Which identity belongs to the caller, and where would you configure the credential provider for the target? -->

---

# Count downstream calls

| Case | Observed result |
|---|---|
| 1 | alex READ 1 |
| 2 | bea DENY 0 |
| 3 | bea DENY 0 |

A grant for Alex cannot be borrowed by Bea, even when both work on checkout.

<!-- Check verified identity first, then match the grant owner and notes.read scope. Log only the reason and the number of downstream calls. Repeat as Bea after Alex and after revocation. -->

---

# Review the decision

If a cached token survives revocation, what evidence would distinguish a stale grant from a still-valid sign-in?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html#runtime-oauth)

<!-- In the Identity tutorial use a test provider and separate test users. Request read-only consent, observe a successful read and revoke the grant at the provider. Check token expiry and retry with fresh credentials. Remove the test provider and workload identity. The fixture contains post-verification claims and never verifies or issues tokens. -->
