import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Inspect the simulated decisions against an explicit allowlist. Accept a public log read and require denial of a private read. A successful private read is a failed test. Treat an absent decision as inconclusive.
console.log(x)
