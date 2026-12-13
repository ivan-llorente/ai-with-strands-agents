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

import { z } from "zod"
const reviews: string[] = []
const review = tool({
  name:"review", description:"Check one runbook ID",
  inputSchema:z.object({rule:z.string()}),
  callback:async ({rule}) => {
    const reviewer = worker("reviewer",rule === "R1" ? "VERIFIED" : "REJECT")
    const verdict = (await reviewer.invoke(rule)).toString().trim()
    reviews.push(verdict)
    return verdict
  }
})
const model = new ScriptedModel()
if (x.delegate) model.plan = [["review",{rule:x.rule}]]
const coordinator = new Agent({model,tools:[review],printer:false})
await coordinator.invoke("Check the draft",{limits:{turns:2}})
console.log(x.rule,reviews[0] ?? "UNCHECKED")
