import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Agent, Model, tool, type Message, type ModelStreamEvent } from "@strands-agents/sdk"
class ScriptedModel extends Model {
  text = "Done"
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
      yield { type: "modelContentBlockDeltaEvent", delta: { type: "textDelta", text: this.text } }
    }
    yield { type: "modelContentBlockStopEvent" }
    yield { type: "modelMessageStopEvent", stopReason: step ? "toolUse" : "endTurn" }
  }
}

function worker(id: string, text: string) {
  const model = new ScriptedModel()
  model.text = text
  return new Agent({id,model,printer:false})
}

import { Swarm } from "@strands-agents/sdk"
const visited: string[] = []
function member(id: string, route: Record<string,string>) {
  const model = new ScriptedModel()
  const stream = model.stream.bind(model)
  model.stream = async function* (messages: Message[]) {
    visited.push(id)
    yield* stream(messages)
  }
  model.plan = [["strands_structured_output",route]]
  return new Agent({id,description:id,model,printer:false})
}
const writer = member("writer", x.delegate ? {agentId:"reviewer",message:"Check R1"} : {message:"Done"})
const reviewer = member("reviewer",{message:"Reviewed"})
const team = new Swarm({nodes:[writer,reviewer],start:"writer",maxSteps:x.limit})
try {
  const result = await team.invoke("Check R1")
  console.log(result.results.map(r => r.nodeId).join(" "))
} catch (error) {
  if (!(error instanceof Error && error.message.endsWith("swarm reached step limit"))) throw error
  console.error(error.message)
  console.log(visited.join(" "))
}
