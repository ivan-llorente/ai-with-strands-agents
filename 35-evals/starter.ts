import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Load the 36 trials from traces.json. Score the final answer and observed effects independently. Compare A and B. In the last run repair only the duplicate count in a scratch observation.
console.log(x)
