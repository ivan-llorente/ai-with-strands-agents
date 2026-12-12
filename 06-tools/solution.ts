import { Agent, BedrockModel, Model, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
import { z } from "zod"

const inputSchema = z.object({ service: z.string() })
const metrics = tool({
  name: "metrics", description: "Read the current error rate for a named service.", inputSchema,
  callback: ({ service }) => {
    const [errors, requests] = service === "checkout" ? [42, 1000] : [null, null]
    let value = "unknown"
    if (requests && errors !== null && errors >= 0 && errors <= requests) {
      value = (100 * errors / requests).toFixed(1) + "% M1"
    }
    console.log("RESULT metrics", value)
    return value
  }
})
const deployments = tool({
  name: "deployments", description: "Read the latest deployment time for a named service.", inputSchema,
  callback: ({ service }) => {
    const value = service === "checkout" ? "08:55 UTC D1" : "unknown"
    console.log("RESULT deployments", value)
    return value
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

const service = process.argv.includes("--unknown") ? "catalog" : "checkout"
const fixture = new ScriptedModel()
fixture.plan = [["metrics", { service }], ["deployments", { service }]]
let model: Model = fixture
if (process.argv.includes("--live")) {
  const { MODEL_ID: modelId, AWS_REGION: region } = process.env
  if (!modelId || !region) throw new Error("Set MODEL_ID and AWS_REGION")
  model = new BedrockModel({ modelId, region })
}
const agent = new Agent({ model, tools: [metrics, deployments], printer: false })
const prompt = `Look up both error rate and latest deployment for ${service}. Cite IDs. Never infer cause.`
const result = await agent.invoke(prompt, { limits: { turns: process.argv.includes("--limit") ? 1 : 3 } })
console.log("STOP", result.stopReason)
if (result.stopReason === "endTurn") console.log("DRAFT", result.toString())
