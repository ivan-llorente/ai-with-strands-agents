---
marp: true
paginate: true
---

# Did interrupting the voice stop the ticket?

Distinguish a conversational interruption from cancellation of an operation.

<!-- The engineer speaks over a handover just as a previously approved ticket is being created. Playback goes silent. If the engineer repeats the request, could the system create a duplicate? -->

---

# Interrupt playback

A bidirectional stream carries input while output is arriving. Barge-in stops speech playback. The ticket service has its own lifecycle. Only an authoritative completion or cancellation acknowledgement settles a pending request. Silence tells us nothing about the remote operation.

<!-- What changes when the speaker talks over the agent? Which channel carries the interruption? -->

---

# Check operation receipt

| Case | Observed result |
|---|---|
| 1 | silent created |
| 2 | silent pending |
| 3 | silent cancelled |

After a cancellation request, only an acknowledgement resolves the pending state.

<!-- Replay a single approved request. Start with speech playing and work pending. Stop playback on barge-in. A cancel request alone leaves work pending. Preserve the first terminal acknowledgement. -->

---

# Review the decision

If connectivity drops immediately after barge-in, what must you check before retrying?

[Read the official section](https://strandsagents.com/docs/user-guide/sdk/bidi/quickstart/#talk-over-the-agent)

<!-- Use the Python voice quick start with a read-only time lookup. Speak over playback and record the last audio event and tool result separately. Compare the trace with the replay in either language. This lab uses synthetic events and makes no assumption of native voice support in TypeScript. -->
