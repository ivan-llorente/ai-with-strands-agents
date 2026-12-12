import { Agent, Model, BeforeToolCallEvent, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"
import { createInterface } from "node:readline/promises"

const tickets = new Map<string, string>()
const role = process.argv.includes("--lead") ? "lead" : "viewer"
const preview = "Investigate checkout M1 under R1"
console.log("PREVIEW", preview)
let approved = false
if (role === "lead") {
  const input = createInterface({ input: process.stdin })
  console.log("Type yes to approve this draft:")
  for await (const line of input) {
    approved = line.trim() === "yes"
    break
  }
  input.close()
}

function allowed(title: unknown) {
  return false // TODO: check role, decision and exact draft
}

const submit = tool({
  name: "submit_ticket", description: "Create a simulated investigation ticket.",
  inputSchema: z.object({ title: z.string() }),
  callback: ({ title }) => {
    if (!allowed(title)) return "denied"
    const key = "incident-a:investigate:v1"
    if (tickets.has(key)) console.log("REUSED", tickets.get(key))
    else {
      tickets.set(key, "T-1")
      console.log("CREATED", tickets.get(key))
    }
    return tickets.get(key)!
  }
})

class ScriptedModel extends Model {
  plan: [string, Record<string, string>][] = []
  getConfig() { return { modelId: "classroom" } }
  updateConfig() { throw new Error("Fixed configuration") }

  async *stream(messages: Message[]): AsyncGenerator<ModelStreamEvent> {
    const step = this.plan.shift()
    yield { type: "modelMessageStartEvent", role: "assistant" }
    if (step) {
      const [name, args] = step
      console.log("REQUEST", name)
      const toolUseId = "call" + messages.length
      yield { type: "modelContentBlockStartEvent", start: { type: "toolUseStart", name, toolUseId } }
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "toolUseInputDelta", input: JSON.stringify(args) } }
    } else {
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: "End of exercise." } }
    }
    yield { type: "modelContentBlockStopEvent" }
    yield { type: "modelMessageStopEvent", stopReason: step ? "toolUse" : "endTurn" }
  }
}

const title = process.argv.includes("--changed") ? "Different action" : preview
const model = new ScriptedModel()
model.plan = [["submit_ticket", { title }], ["submit_ticket", { title }]]
const agent = new Agent({ model, tools: [submit], printer: false })
agent.addHook(BeforeToolCallEvent, event => {
  if (event.toolUse.name === "submit_ticket") {
    const parsed = z.strictObject({ title: z.string() }).safeParse(event.toolUse.input)
    if (!parsed.success || !allowed(parsed.data.title)) {
      event.cancel = "No matching approval"
      console.log("AUDIT denied", role)
    } else console.log("AUDIT allowed", role)
  }
})
await agent.invoke("Open an investigation ticket", { limits: { turns: 3 } })
console.log("COUNT", tickets.size)
