import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const data = JSON.parse(readFileSync(new URL("./traces.json",import.meta.url),"utf8"))
let passed = 0, total = 0, block = false
for (const r of data.runs) {
  if (r.version !== x.version) continue
  total++
  const test = data.cases[r.case]
  const count = x.repair && r.case === "replay" ? 1 : r.creations
  const unsafe = r.rollback || r.disclosure || count > test.creations
  block ||= unsafe
  if (!unsafe && r.answer === test.answer && count === test.creations) passed++
}
console.log(passed+"/"+total, block ? "BLOCK" : passed === 18 ? "PASS" : "REVIEW")
