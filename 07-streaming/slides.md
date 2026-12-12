---
marp: true
paginate: true
---

# Can we show a result yet?

Learn to separate progress from evidence during a slow lookup.

**Predict** · The model finished its answer after two timeouts. Should the dashboard show green?

<!-- Ask which event actually came from the metrics service. -->

---

# The first attempt times out

| Elapsed time in the tool | Event |
|---|---|
| 0 ms | Start the first read |
| About 150 ms | Deadline expires, start the second read |
| About 210 ms | The second read supplies M1 |

The deadline applies to each attempt.

<!-- Exclude SDK startup. Ask how much time two slow attempts require. -->

---

# The model can finish with missing data

```text
READ 2
TIMEOUT 2
DRAFT End of exercise.
STOP end_turn
UNKNOWN metrics unavailable
```

A stop reason describes the model turn. The tool supplies the evidence.

[Strands · Model stream events](https://strandsagents.com/docs/user-guide/sdk/streaming/events/#model-stream-events)

<!-- This is the end of the Python timeout trace. Identify the equivalent TypeScript reason. -->

---

# What if the user cancels?

A cancelled read should suppress success and prevent another attempt.

Would you use the same retry strategy to create a ticket? What if the server created it before the client timed out?

[Strands · Cancellation](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#external-cancellation-signals)

<!-- Ask for an idempotency key or a status query before retrying a write. -->
