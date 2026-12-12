import { Agent, Model, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"
import { setTimeout as sleep } from "node:timers/promises"

const cancel = new AbortController()
process.once("SIGINT", () => cancel.abort())
let observation: string | undefined
function progress(...parts: unknown[]) {
  if (!process.argv.includes("--final-only")) console.log(...parts)
}

const metrics = tool({
  name: "metrics", description: "Read checkout metrics with at most two attempts.",
  inputSchema: z.object({}),
  callback: async () => {
    for (const attempt of [1, 2]) {
      progress("READ", attempt)
      const slow = process.argv.includes("--timeout") || (process.argv.includes("--retry") && attempt === 1)
      if (process.argv.includes("--cancel")) setTimeout(() => cancel.abort(), 10)
      const deadline = AbortSignal.timeout(150)
      const signal = AbortSignal.any([cancel.signal, deadline])
      try {
        await sleep(slow ? 500 : 60, undefined, { signal })
        observation = "4.2% M1"
        return observation
      } catch (error) {
        if (cancel.signal.aborted) break
        if (!deadline.aborted) throw error
        progress("TIMEOUT", attempt)
      }
    }
    return "unknown"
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
      progress("REQUEST", name)
      const toolUseId = "call" + messages.length
      yield { type: "modelContentBlockStartEvent", start: { type: "toolUseStart", name, toolUseId } }
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "toolUseInputDelta", input: JSON.stringify(args) } }
    } else {
      for (const part of ["Checkout", "lookup", "finished."]) {
        await sleep(350)
        yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: part + " " } }
      }
    }
    yield { type: "modelContentBlockStopEvent" }
    yield { type: "modelMessageStopEvent", stopReason: step ? "toolUse" : "endTurn" }
  }
}

const model = new ScriptedModel()
model.plan = [["metrics", {}]]
const agent = new Agent({ model, tools: [metrics], printer: false })
const options = { cancelSignal: cancel.signal, limits: { turns: 2 } }
for await (const event of agent.stream("Check checkout", options)) {
  if (event.type === "modelStreamUpdateEvent" && event.event.type === "modelContentBlockDeltaEvent" && event.event.delta.type === "textDelta") {
    progress("DRAFT", event.event.delta.text.trim())
  }
  if (event.type === "agentResultEvent") progress("STOP", event.result.stopReason)
}
if (cancel.signal.aborted) console.log("CANCELLED")
else if (observation) console.log("VERIFIED", observation)
else console.log("UNKNOWN metrics unavailable")
