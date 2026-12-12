---
marp: true
paginate: true
---

# When does the first message appear?

Learn to distinguish the first visible update from completion.

**Predict** · A program waits half a second and then prints two lines. What would change if it printed the first line before waiting?

<!-- Ask the room to watch the terminal rather than the final transcript. -->

---

# Follow one update

The generator yields “Checking”. The loop prints it.

The next request waits for the timer. The generator then yields “Reading received”.

[Python async for](https://docs.python.org/3.12/reference/compound_stmts.html#the-async-for-statement) · [TypeScript for await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of#iterating_over_async_generators)

<!-- Move the wait above the first yield. The final output stays the same. -->

---

# What if the loop ends early?

Only “Checking” appeared.

Would you report that the service was healthy? Which update would you need before reporting a value?

<!-- Finishing iteration is not proof of a successful lookup. Return to the metrics tool. -->
