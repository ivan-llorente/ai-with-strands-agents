---
marp: true
paginate: true
---

# Whose conversation is this?

Learn to choose the right owner for stored information.

Alex and Bea both have an incident called A. The program uses A as the only storage key.

**Predict** what Bea sees after Alex saves a private note.

<!-- Run the starter with --save and then --bea. -->

---

# Two facts need different keys

| Value | Owner | Key |
|---|---|---|
| Incident note | Alex in A | alex-a |
| Bullet format | Alex | alex |

Alex opens B. Which value should follow?

[Strands · Session contents](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/#what-a-session-contains)

<!-- Ask what happens if only the user ID is used for both. -->

---

# What did the model actually receive?

Replay checks messages from earlier turns. It excludes the current question.

Why would looking at the current save request produce a misleading test?

[Strands · Agent state](https://strandsagents.com/docs/user-guide/sdk/agents/state/#agent-state)

<!-- The current request contains the note even without persistence. -->

---

# Forget my format

Alex asks to remove a preference. Delete the preference and restart.

Should M1 disappear? What would change if Alex asked to erase the entire incident?

[Strands · Session deletion](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/#deleting-sessions)

<!-- Discuss backup copies, prior transcripts and authorization. -->
