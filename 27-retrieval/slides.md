---
marp: true
paginate: true
---

# Can we recover a line the summary dropped?

Distinguish recovering omitted evidence from reusing a stable prompt prefix.

<!-- The latest summary keeps R1 but drops the line containing the raw counts. The lead wants to verify 4.2%. Can reusing a cached prompt prefix recover those counts? -->

---

# Resolve archive reference

Offloading replaces a large result with a preview and reference. Retrieval follows the reference to recover the original. Prompt caching may reduce repeated work on a stable prefix. A cache hit alone cannot supply text omitted from the request.

<!-- Which tool retrieves archived content, and which part of the prompt is eligible for caching? -->

---

# Check live evidence

| Case | Observed result |
|---|---|
| 1 | same 42/1000 |
| 2 | same UNKNOWN |
| 3 | changed 42/1000 |

Matching prefixes can coexist with different evidence. Prefix reuse alone cannot guarantee freshness.

<!-- Resolve the source reference against a local archive. Print the selected counts and whether the prefix matches the previous request. Repeat with a missing reference and a changed prefix. -->

---

# Review the decision

What should the assistant say when a summary mentions M1 but the archive has expired?

[Read the official section](https://strandsagents.com/docs/user-guide/harness/configure/context-and-caching/#context-management)

<!-- Inspect the Harness guide for retrieve_context and prompt caching. In a saved request identify the stable prefix, preview and retrieval result separately. Prefix equality in this lab is only a comparison. Only provider usage records can demonstrate a real cache hit. -->
