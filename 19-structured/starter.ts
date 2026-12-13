import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Require exactly source and rate. Reject a string in place of a number. Only after schema validation compare the source and value to M1. Preserve distinct reasons for rejection.
console.log(x)
