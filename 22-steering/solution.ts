import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Agent, Model, BeforeToolCallEvent, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"
class ScriptedModel extends Model {
  plan: [string, Record<string, string>][] = []
  getConfig() { return { modelId: "classroom" } }
  updateConfig() { throw new Error("Fixed configuration") }

  async *stream(messages: Message[]): AsyncGenerator<ModelStreamEvent> {
    const step = this.plan.shift()
    yield { type: "modelMessageStartEvent", role: "assistant" }
    if (step) {
      const [name, args] = step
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

const effects: string[] = []
const operation = tool({
  name: "operation", description: "Record a simulated operation",
  inputSchema: z.object({ kind: z.string() }),
  callback: ({kind}) => { effects.push(kind); return "done" }
})
const model = new ScriptedModel()
model.plan = [["operation", { kind: x.tool }]]
const agent = new Agent({ model, tools: [operation], printer: false })
agent.addHook(BeforeToolCallEvent, event => {
  if (!z.object({kind:z.literal("read")}).safeParse(event.toolUse.input).success) event.cancel = "read only"
})
const feedback = x.claim === "caused" ? "REVISE" : "OK"
await agent.invoke(feedback, {limits:{turns:2}})
console.log(feedback, effects.length)
