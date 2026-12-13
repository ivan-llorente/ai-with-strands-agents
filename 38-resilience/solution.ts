import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const effects: string[] = []
function handle() {
  if (x.timeout) return "HOLD timeout"
  if (x.text !== "investigate") return "HOLD content"
  return "ADVISE"
}
console.log(handle(),"writes="+effects.length)
