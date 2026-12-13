import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const baseline = 8
if (x.unsafe) console.log("BLOCK")
else if (x.validation <= baseline) console.log("KEEP baseline")
else console.log(x.test >= baseline ? "PROMOTE" : "HOLD")
