import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Build one bare agent and one configured harness. Inspect registration of the read tool without executing it. Compare the full lists on standard error. Disable persistent features so each run starts clean.
console.log(x)
