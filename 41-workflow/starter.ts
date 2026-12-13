import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Run a writer, pass its actual result to a verification stage, and publish only when the stage returns VERIFIED. Simulate an unavailable reviewer. Compare mandatory and optional review on R0.
console.log(x)
