import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Compare a captured dashboard label with an independent calculation. Handle a missing feed and an actual zero separately. Retain the mismatch as evidence for the patch reviewer.
console.log(x)
