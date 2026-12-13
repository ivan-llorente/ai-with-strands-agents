import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Agent } from "@strands-agents/sdk"
import { createHarness } from "@strands-agents/harness"
const bare = new Agent({printer:false})
const ready = await createHarness({ session:false, memory:false, skills:false,
  backgroundTasks:false, builtinTools:x.enable ? ["read"] : [] })
const names = (a: Agent) => a.tools.map(t => t.name)
console.error(names(bare), names(ready))
const enabled = names(ready).includes("read")
console.log("SDK", Number(names(bare).includes("read")), "HARNESS", Number(enabled),
  enabled && !x.approved ? "REVIEW" : "OK")
