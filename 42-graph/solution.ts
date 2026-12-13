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

import { Graph } from "@strands-agents/sdk"
const complete = x.metric === "M1" && x.rule === "R1"
const graph = new Graph({
  nodes:["intake","review","clarify"].map(name => worker(name,name)),
  sources:["intake"],
  edges:[
    {source:"intake", target:"review", handler:() => complete},
    {source:"intake", target:"clarify", handler:() => !complete}
  ]
})
const result = await graph.invoke(JSON.stringify(x))
console.log(result.results.map(r => r.nodeId).join(" "))
