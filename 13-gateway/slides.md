---
marp: true
paginate: true
---

# Can two teams trust the same lookup?

Decide which tools belong behind a shared endpoint.

<!-- The dashboard can now call the service from 12. A second team copies the runbook into its own application. At 09:20 the original changes and the copy still recommends rollback. If both teams could call one lookup, what should remain identical? -->

---

# Discover and call lookup

A gateway exposes a shared entry point. A target is the service behind it. Model Context Protocol (MCP) separates discovery of a tool from invoking it. A gateway can advertise a qualified name so two targets can each implement lookup. A client must inspect the advertised name and verify the returned evidence.

<!-- How does a target become a tool, and which part of the call identifies the target? -->

---

# Compare both payloads

| Case | Observed result |
|---|---|
| 1 | MATCH R1 |
| 2 | MATCH UNKNOWN |
| 3 | MATCH UNKNOWN |

Both paths must preserve uncertainty for payments. Two matching invented rates would still be wrong.

<!-- Compare a direct lookup with the same function reached through a real local MCP client. List the tools first. Call only lookup and require exact equality, including the missing-service result. -->

---

# Review the decision

Two targets advertise similar names. What should the client do if it cannot identify the intended source?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-core-concepts.html#gateway-core-concepts-key-concepts)

<!-- Use the Gateway quick start in a training account to register one read-only target. Record the advertised name from tools/list, invoke tools/call with the same service and compare the payload with the direct result. Keep the exact name returned by discovery. Remove the target before the gateway. The local stdio transport exercises MCP without AWS routing or IAM. -->
