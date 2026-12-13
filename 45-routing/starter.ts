import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: For each threshold count exact matches and clarification requests. Route scores at or above the threshold to the proposed destination. Otherwise ask. Never execute the proposal.
console.log(x)
