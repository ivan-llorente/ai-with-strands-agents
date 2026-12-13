---
marp: true
paginate: true
---

# Why can I find a tool I cannot call?

Separate finding a tool from having permission to call it.

<!-- The team enforces permissions, but two versions of the runbook lookup now appear in search. The older one ranks first. Choosing the most visible result could restore yesterday’s advice. -->

---

# Select one active version

A registry catalogs resources and their metadata. Discovery produces candidates. Our team labels the approved release active and requires a unique match. Invocation then passes through a separate access decision. A catalog description cannot grant permission.

<!-- Which metadata helps find a resource, and who authorizes its invocation? -->

---

# Check caller access

| Case | Observed result |
|---|---|
| 1 | v2 CALLED |
| 2 | v2 DENIED |
| 3 | HOLD |

Two active records make selection ambiguous. Permission to call one does not resolve that ambiguity.

<!-- Filter two versions by lifecycle before looking at caller access. Fail closed if there are two active records. Print the selected version even when its call is denied. -->

---

# Review the decision

What should happen if the catalog still lists a version after its endpoint has been retired?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-key-capabilities.html#registry-hybrid-search)

<!-- Use the current AWS Agent Registry quick start and its agent-registry namespace. Register two synthetic descriptions with owners. Search for the active version and request it as a read-only test identity without invocation permission. Keep the catalog result and separate access error. Delete the training records and registry. -->
