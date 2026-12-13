import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const recent = x.history.slice(-2)
const compressed = [x.summary, ...x.history.slice(-1)]
console.log("window", Number(recent.includes("lead required")),
  "summary", Number(compressed.includes("lead required")))
