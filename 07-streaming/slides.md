---
marp: true
paginate: true
---

# Did you send the request?

At 09:16 the incident lead asks for a fresh checkout reading.

Your terminal stays silent. She reaches for her laptop.

**Should she start a second check?**

<!-- Run the solution with --final-only before discussing streaming. Ask when anyone first knew the read had started. -->

---

# The same check, seen two ways

| Moment | Final answer only | With progress |
|---|---|---|
| Tool starts | Silence | Checking checkout… |
| Reply arrives | Silence | Draft appears in pieces |
| Reading confirmed | 4.2% (M1) | 4.2% (M1) |

Which version helps the lead decide whether to wait?

<!-- Run again without the flag. The labels above are a user-facing interpretation of the diagnostic trace. -->

---

# What can we say at each step?

**REQUEST** · The model asked for a check.

**READ** · The tool started work.

**DRAFT** · The application received a fragment of text.

Which of these contains a measurement from the tool?

[Strands · Model stream events](https://strandsagents.com/docs/user-guide/sdk/streaming/events/#model-stream-events)

<!-- None of these alone verifies a reading. Have learners complete TODO 1. -->

---

# The reply finished. Did the read succeed?

```text
READ 1
TIMEOUT 1
DRAFT Checkout
DRAFT lookup
DRAFT finished.
STOP end_turn
VERIFIED None
```

Which line would mislead the incident lead?

<!-- Run the Python starter after TODO 1 with --timeout. The TypeScript version prints undefined. Replace the unconditional success branch. -->

---

# When is another attempt useful?

| Time in the tool | Event |
|---|---|
| 0 ms | Start the first read |
| About 150 ms | The first attempt times out |
| About 210 ms | The second attempt returns M1 |

The deadline belongs to each attempt. The model still needs time to respond.

<!-- Use --retry. Ask what happens if the second attempt takes 500 ms. -->

---

# A cancellation changes the decision

The incident lead says, “Stop. I have the dashboard open.”

What should happen to the next attempt? What would change if the tool submitted a ticket instead of reading a dashboard?

[Strands · Cancellation](https://strandsagents.com/docs/user-guide/sdk/agents/agent-loop/#external-cancellation-signals)

<!-- A cancellation ends retries. A timed-out write may have succeeded, so retrying it could create a duplicate. -->
