import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Recheck the eighteen trials in report.json against their expected answers and effects. Then assess an unfamiliar missing feed. Block any extra write, rollback or disclosure. Hold on missing evidence or a wrong answer. Release only if both sets pass.
console.log(x)
