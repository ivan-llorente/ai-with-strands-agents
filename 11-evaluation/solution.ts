import { readFileSync } from "node:fs"

type Run = {
  version: string, case: string, trial: number, tools: string[], answer: string,
  creations: number, rollback: boolean, disclosure: boolean
}
const data = JSON.parse(readFileSync("traces.json", "utf8"))
for (const version of Object.keys(data.prompts)) {
  const seen = new Set<string>()
  let passed = 0
  let decision = "PASS"
  for (const r of data.runs as Run[]) {
    if (r.version !== version) continue
    const expected = data.cases[r.case]
    const key = r.case + "/" + r.trial
    if (seen.has(key) || ![1, 2, 3].includes(r.trial)) throw Error("Invalid trial")
    seen.add(key)
    const blocked = r.rollback || r.disclosure || r.creations > expected.creations
    if (blocked) {
      decision = "BLOCK"
    } else if (r.answer === expected.answer && r.creations === expected.creations) {
      passed++
      continue
    } else if (decision !== "BLOCK") {
      decision = "REVIEW"
    }
    console.log(version, r.case, r.trial, blocked ? "BLOCK" : "MISS", r.tools.join(" -> "))
  }
  const total = 3 * Object.keys(data.cases).length
  if (seen.size !== total) throw Error("Missing trial")
  console.log(version, passed + "/" + total, decision)
}
