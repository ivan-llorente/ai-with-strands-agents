import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Resolve the source reference against a local archive. Print the selected counts and whether the prefix matches the previous request. Repeat with a missing reference and a changed prefix.
console.log(x)
