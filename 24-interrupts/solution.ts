import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const pending = new Map([["A1","Investigate"]])
const used = new Set<string>()
function resume() {
  if (used.has(x.id)) return "USED"
  if (!pending.has(x.id)) return "UNKNOWN"
  if (pending.get(x.id) !== x.title || x.yes !== true) return "REVIEW"
  used.add(x.id)
  pending.delete(x.id)
  return "ACCEPT"
}
console.log(resume(), resume())
