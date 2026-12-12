# How does a message reach the screen before the work ends?

[Back to lesson 07](../../07-streaming/README.md) · 2 min read · [Teaching slides](../../slides/async-iteration.pdf)

You want to show “Checking” immediately and “Reading received” half a second later. If a function only returns a list after both messages are ready, the first message arrives too late to reassure anyone.

## Learning goal

Learn to deliver one value at a time while an operation is still in progress.

## What you will learn

- Identify which code produces an update and which code displays it.
- Predict what changes if a wait moves before the first update.

## Exercise outcome

Print two messages half a second apart. Use Python 3.12 or Node.js 24 from [lesson 01](../../01-first-program/README.md). These examples use only standard libraries, work offline and create no resources.

## Follow one message

A **generator** is a function that can pause at `yield`, give its caller a value and resume when the caller asks for another. An **asynchronous generator** can also wait for a timer or data using `await`. In this example the loop asks for the next update immediately after printing the first.

```mermaid
sequenceDiagram
    participant L as Display loop
    participant G as Generator
    L->>G: Next message?
    G-->>L: Checking
    L->>L: Print immediately
    L->>G: Next message?
    Note over G: Wait half a second
    G-->>L: Reading received
    L->>L: Print second message
```

- **Python** · Compare [asynchronous generators](https://docs.python.org/3.12/reference/expressions.html#asynchronous-generator-functions) with [async for](https://docs.python.org/3.12/reference/compound_stmts.html#the-async-for-statement). Find the producer and consumer. [asyncio.run](https://docs.python.org/3.12/library/asyncio-runner.html#asyncio.run) starts the program.
- **TypeScript** · Look for the star in [async function*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function*#description). Trace the values that reach [for await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of#iterating_over_async_generators).

## Workshop

Run `python extras/async-iteration/solution.py` or `node extras/async-iteration/solution.ts` from the course root. In a copy, move the wait before the first yield. Predict what the terminal will show, then run the copy. In pairs, have one person time the first message and the other time completion. Working alone, watch the gap between the lines.

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python extras/async-iteration/solution.py` from the course root. The messages are built in.

```python
import asyncio


async def updates():
    yield "Checking"
    await asyncio.sleep(0.5)
    yield "Reading received"


async def main():
    async for message in updates():
        print(message, flush=True)


asyncio.run(main())
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node extras/async-iteration/solution.ts` from the course root. The messages are built in.

```typescript
import { setTimeout as sleep } from "node:timers/promises"

async function* updates() {
  yield "Checking"
  await sleep(500)
  yield "Reading received"
}

for await (const message of updates()) {
  console.log(message)
}
```

</details>

<details>
<summary>Expected output and explanation</summary>

Both versions print “Checking” followed by “Reading received”. Moving the wait to the beginning gives you silence followed by both lines together. The work takes roughly the same time. If you remove the second yield, the loop still finishes but no reading is announced. Discard the copy after the experiment.

</details>

## Completion checklist

- [ ] I can point to the line that yields a value and the line that displays it.
- [ ] I can explain how two programs with the same final output can feel different to the user.

[Return to workshop A](../../07-streaming/README.md#workshop-a--display-the-draft-35-minutes). Strands supplies the sequence of events. Your application decides which ones to display.
