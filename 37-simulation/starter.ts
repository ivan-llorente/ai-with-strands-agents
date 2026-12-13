import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Replay the ordered events for one proposal. Count dispatches and distinguish pending from confirmed. Ignore a response when no operation is pending.
console.log(x)
