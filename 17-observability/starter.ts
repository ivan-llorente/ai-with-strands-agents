import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Filter by request ID and scan the ordered spans. Expect R1 at retrieval and drafting. Report the first divergent step. Replay after fixing the lookup, then inject an error only in drafting.
console.log(x)
