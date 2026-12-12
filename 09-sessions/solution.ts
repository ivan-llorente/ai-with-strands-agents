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
