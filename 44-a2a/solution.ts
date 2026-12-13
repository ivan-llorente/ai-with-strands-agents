import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { execFileSync } from "node:child_process"
if (process.argv.includes("--worker")) {
  const request = JSON.parse(readFileSync(0,"utf8"))
  if (!x.online) process.exit(2)
  console.log(JSON.stringify({id:x.reply,state:"completed",rule:request.rule}))
} else {
  try {
    const raw = execFileSync(process.execPath,[process.argv[1],process.argv[2],"--worker"],
      {input:JSON.stringify({id:"A",rule:"R1"}),encoding:"utf8",timeout:5000})
    const t = JSON.parse(raw)
    console.log(t.id === "A" && t.state === "completed" && t.rule === "R1" ? "ACCEPT A" : "HOLD mismatch")
  } catch { console.log("HOLD unavailable") }
}
