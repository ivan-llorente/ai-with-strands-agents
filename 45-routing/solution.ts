import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const rows = [["Show M1","lookup",.9,"lookup"],
  ["Check the draft","review",.8,"review"], ["Check it","lookup",.6,"ask"]] as const
let correct = 0, asks = 0
for (const [,label,score,truth] of rows) {
  const route = score >= x.threshold ? label : "ask"
  correct += Number(route === truth)
  asks += Number(route === "ask")
}
console.log(correct,"correct",asks,"ask")
