---
marp: true
paginate: true
---

# What should follow Alex to the next shift?

Choose between session history and facts retained across sessions.

<!-- The trace resolved the incident. Alex starts a different incident tomorrow and asks for the usual bullet format. Restoring yesterday’s complete conversation could also restore private notes and obsolete guidance. -->

---

# Select memory scope

Short-term events belong to a conversation. A long-term strategy extracts selected facts, such as preferences, for later retrieval. Extraction can be asynchronous. Scope the preference by verified actor and the incident history by both actor and session. Forgetting a preference and deleting its source events are separate operations.

<!-- Which strategy fits a format preference, and what identifiers must be supplied when recording and retrieving it? -->

---

# Reopen the conversation

| Case | Observed result |
|---|---|
| 1 | bullets empty |
| 2 | default empty |
| 3 | default M1 |

Deleting a formatting preference should leave incident evidence intact.

<!-- Store Alex’s preference and incident A separately. Open B as Alex and Bea. Delete the preference and return to A. Explain which observation remained reachable. -->

---

# Review the decision

If extraction runs again from retained events, how could a deleted preference return?

[Read the official section](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html#memory-built-in-strategies-desc)

<!-- Use the Memory event and retrieval guides. Create a test store with a preference strategy, record synthetic events and wait for extraction. Query actor-specific namespaces with fresh sessions. Inspect both records and source events after deletion, then remove the training store. The exercise models completed extraction in memory. -->
