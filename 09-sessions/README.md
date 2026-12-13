# 09 · Whose conversation did we just reopen?

[Previous · Choose a runbook](../08-runbooks/README.md) · 20 min reading + 90 min workshop · [Slides](../slides/09-sessions.pdf)

Alex closes the terminal after saving the handover from lesson 08. Ten minutes later Alex reopens the assistant and asks, “Where were we?” Repeating the investigation would waste time. Restoring the previous conversation sounds helpful.

Now Bea opens her own incident A on the same training machine. The assistant shows her Alex’s private notes. **What did the application use to decide that these were the same conversation?**

There’s a second puzzle. Alex likes handovers in bullet points. When Alex starts incident B, which should follow along, the format, the incident facts or both? Write your prediction before you run anything.

## Learning goal

Decide which details to restore when someone returns, switches incidents or shares a computer with a colleague.

## What you will learn

- Distinguish the model’s current input from a saved conversation.
- Choose separate keys for incident history and personal preferences.
- Test recovery, isolation and deletion across independent program launches.

## Exercise outcome

Produce a table showing what Alex and Bea see after restarts. Use [the workshop environment](../SETUP.md). This lab uses real Strands session storage and a local test provider. It writes synthetic data under `.course-state/`. No AWS services or paid inference are involved.

## Start with the information, then choose the storage

Imagine the assistant has room for only one sticky note. You might write “Checkout metrics (M1) show 4.2% errors. The runbook (R1) calls for investigation. Cause unknown.” That is a useful **summary**. If it says “the release caused it”, the summary has invented a conclusion. Keeping history and choosing what to show a model are separate decisions.

| Information | Needed by | Lifetime | How we handle it |
|---|---|---|---|
| The next request and relevant earlier messages | The model for this turn | Current input | Context |
| Alex’s checkout note (M1) | Alex in incident A | Across restarts | Session snapshot |
| Bullet format | Alex across incidents | Until removed | Separate preference file |
| Current runbook | Authorized readers | Until replaced | Retrieve it again as in 08 |

The **context window** limits the model’s input and generated tokens. A [sliding window](https://strandsagents.com/docs/user-guide/sdk/agents/conversation-management/#slidingwindowconversationmanager) keeps recent messages. A [summarizing manager](https://strandsagents.com/docs/user-guide/sdk/agents/conversation-management/#summarizingconversationmanager) condenses older ones. Which could lose an early source ID? Both can. Preserve critical evidence in an authoritative store.

A **session** groups related interactions. A **snapshot** saves state so a new process can resume. Read [what a session contains](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/#what-a-session-contains) and compare [agent state](https://strandsagents.com/docs/user-guide/sdk/agents/state/#agent-state) with messages. Storing a field does not automatically make it visible to a model.

```mermaid
flowchart TD
    A["Alex opens A"] --> AA["Session alex-a"]
    B["Alex opens B"] --> AB["Session alex-b"]
    C["Bea opens A"] --> BA["Session bea-a"]
    A --> P["Alex format"]
    B --> P
    C --> Q["Bea format"]
```

A **key** is the label a program uses to find stored data. Using only A merges two people. Using only Alex merges two incidents. The pair keeps both boundaries. The formatting preference needs only the actor. We use lowercase identifiers in both languages.

New to reading and writing files? Try [one persistent setting](../extras/local-files/README.md) before adding sessions.

## Watch a restart without guessing what the model remembers

The supplied Replay provider examines the messages the SDK passes to it. It excludes the current input before searching for the exact text of the checkout note (M1). Otherwise the first save would look like successful recall. `PRIOR empty` means that note was absent, even if other messages exist. FORMAT reports a separate application setting. The lab tests its storage, without asking a model to format prose.

- Open [single-agent sessions](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/#single-agent-sessions) in your language. Find Python’s SnapshotSessionManager or TypeScript’s SessionManager and the LocalFileStorage path. Read [one agent per conversation](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/#create-an-agent-per-conversation). Why can a newly constructed agent still see an earlier message?
- For the preference, locate Python [write_text](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.write_text), [read_text](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.read_text) and [unlink](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.unlink), or Node [writeFileSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fswritefilesyncfile-data-options), [readFileSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfilesyncpath-options) and [rmSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrmsyncpath-options). Which file should disappear when Alex asks to forget the format?
- Compare [AgentCore memory types](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html#memory-types-overview) with the table. The explicit local preference models one cross-session choice. Managed memory extraction and summarization are outside this exercise.

## Workshop · Close the process between every row

Work from the repository root. Start with `python 09-sessions/starter.py` or `node 09-sessions/starter.ts`. Each command is a separate process. The two tracks store data in different directories. Only use fictional records. The flags simulate identities and provide no authentication.

1. **Find the leak (15 min).** Append `--save` to store Alex’s note and preference. Repeat without flags. Now run with `--bea`. Compare SAVED and PRIOR. What key made the leak possible?
2. **Change the boundary (25 min).** Copy the starter to practice.py or practice.ts in the same folder and run that file from now on. Change the key to include actor and incident joined by a hyphen. The corrected keys are different from the starter keys. Save again. In pairs, switch driver and reviewer. Solo learners can cover the output until they have predicted each row.
3. **Prove isolation (25 min).** Run the table in order, writing down FORMAT, PRIOR and SAVED. Only use `--save` on the first row. Decide what would break if you included the incident ID in the preference filename.
4. **Forget one fact (25 min).** Implement the missing preference deletion. Use the final two rows to check persistence across a second restart. Repeat the deletion. An already absent setting should be harmless.

| Flags | Question |
|---|---|
| `--save` | What should survive when Alex closes A? |
| none | Can Alex resume A? |
| `--b` | Does the preferred format follow Alex to B? |
| `--bea` | Can Bea see Alex’s A? |
| `--bea --b` | Does changing both keys leak anything? |
| `--forget` | Which single setting should disappear? |
| none | Is the preference still gone after restart? |

In a deployed service, derive ownership from verified identity and check access before loading a snapshot. A filename is not an authorization policy. Removing a preference cannot erase copies in previous transcripts. Review [session deletion](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/#deleting-sessions) before designing a broader deletion request.

<details>
<summary>Working solution · Python</summary>

The complete file is [solution.py](solution.py). From the repository root run `python 09-sessions/solution.py` after setup. It uses synthetic data by default.

```python
import sys
from pathlib import Path
from strands import Agent
from strands.models import Model
from strands.session import SnapshotSessionManager
from strands.storage import LocalFileStorage


class Replay(Model):
    """Report which previous messages the SDK actually supplied."""
    def get_config(self):
        return {"model_id": "classroom"}

    def update_config(self, **kwargs):
        raise NotImplementedError

    def structured_output(self, *args, **kwargs):
        raise NotImplementedError

    async def stream(self, messages, *args, **kwargs):
        prior = [block.get("text") for m in messages[:-1] for block in m["content"]]
        print("PRIOR", note if note in prior else "empty")
        yield {"messageStart": {"role": "assistant"}}
        yield {"contentBlockDelta": {"delta": {"text": "OK"}, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "end_turn"}}


note = "M1 4.2% | R1 investigate"
actor = "bea" if "--bea" in sys.argv else "alex"
incident = "b" if "--b" in sys.argv else "a"
root = Path(".course-state/python")
root.mkdir(parents=True, exist_ok=True)
preference = root / f"{actor}.txt"
if "--save" in sys.argv:
    preference.write_text("bullets", encoding="utf-8")
if "--forget" in sys.argv:
    preference.unlink(missing_ok=True)
print("FORMAT", preference.read_text(encoding="utf-8") if preference.exists() else "default")
key = f"{actor}-{incident}"
session = SnapshotSessionManager(session_id=key, storage=LocalFileStorage(str(root.resolve())))
agent = Agent(model=Replay(), session_manager=session, callback_handler=None)
agent(note if "--save" in sys.argv else "Resume")
print("SAVED", key)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

The complete file is [solution.ts](solution.ts). From the repository root run `node 09-sessions/solution.ts` after setup. It uses synthetic data by default.

```typescript
import { Agent, Model, SessionManager, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { LocalFileStorage } from "@strands-agents/sdk/storage"
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

class Replay extends Model {
  getConfig() { return { modelId: "classroom" } }
  updateConfig() { throw new Error("Fixed configuration") }
  async *stream(messages: Message[]): AsyncGenerator<ModelStreamEvent> {
    const prior = messages.slice(0, -1).flatMap(m => m.content)
    const seen = prior.some(block => block.type === "textBlock" && block.text === note)
    console.log("PRIOR", seen ? note : "empty")
    yield { type: "modelMessageStartEvent", role: "assistant" }
    yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: "OK" } }
    yield { type: "modelContentBlockStopEvent" }
    yield { type: "modelMessageStopEvent", stopReason: "endTurn" }
  }
}

const note = "M1 4.2% | R1 investigate"
const actor = process.argv.includes("--bea") ? "bea" : "alex"
const incident = process.argv.includes("--b") ? "b" : "a"
const root = resolve(".course-state/typescript")
mkdirSync(root, { recursive: true })
const preference = resolve(root, actor + ".txt")
if (process.argv.includes("--save")) writeFileSync(preference, "bullets")
if (process.argv.includes("--forget")) rmSync(preference, { force: true })
console.log("FORMAT", existsSync(preference) ? readFileSync(preference, "utf8") : "default")
const key = actor + "-" + incident
const session = new SessionManager({ sessionId: key, storage: new LocalFileStorage(root) })
const agent = new Agent({ model: new Replay(), sessionManager: session, printer: false })
await agent.invoke(process.argv.includes("--save") ? note : "Resume")
console.log("SAVED", key)
```

</details>

<details>
<summary>Expected output and explanation</summary>

After `--save`, run without flags. Expect `FORMAT bullets`, `PRIOR M1 4.2% | R1 investigate` and `SAVED alex-a`. The first save itself can show a previous note if you ran this lab before.

Alex B has bullets and no checkout note. Both Bea sessions show default and no checkout note. After forgetting, Alex A shows default and still contains the checkout note (M1). If the note appears in incident B, inspect the incident part of the key. If Bea sees bullets, inspect the preference filename.

</details>

## Completion checklist

- [ ] I can demonstrate that a fresh process receives an earlier message.
- [ ] I can change one key at a time and explain the resulting visibility.
- [ ] I can remove a preference and show that the incident history survived.

For a fresh run, close the lab and move its generated `.course-state/python` or `.course-state/typescript` folder aside. Remove only your own synthetic lab data when finished. Keep the table, with no private records.

Alex’s note says “investigate”. Does restoring that note give Bea permission to open a ticket?

[Next · Review and approve a proposed action](../10-approval/README.md)
