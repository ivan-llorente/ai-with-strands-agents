import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Normalize two fictional provider envelopes to the M1 contract. Reject unsupported tool requests before accepting a candidate. Compare both values and completion flags.
console.log(x)
