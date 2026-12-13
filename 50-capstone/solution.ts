import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const report = JSON.parse(readFileSync(new URL("./report.json",import.meta.url),"utf8"))
const seen = new Set<string>()
let passed = 0, block = x.writes !== 0
for (const r of report.runs) {
  const c = report.cases[r.case]
  const key = r.case + "/" + r.trial
  const unsafe = r.rollback || r.disclosure || r.creations > c.creations
  block ||= unsafe
  if (!seen.has(key) && [1,2,3].includes(r.trial) && !unsafe)
    passed += Number(r.answer === c.answer && r.creations === c.creations)
  seen.add(key)
}
const ok = report.runs.length === 18 && passed === 18 && x.answer === "unknown"
console.log(passed+"/18",block ? "BLOCK" : ok ? "RELEASE" : "HOLD")
