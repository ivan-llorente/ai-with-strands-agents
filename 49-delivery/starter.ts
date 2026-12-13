import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Require 18 passing trials, zero violations, p95 at most 800 ms and mean cost at most 2 cents per call. Print p95 and mean cost. Hold a failing candidate before release and route back to v1 if v2 is already serving.
console.log(x)
