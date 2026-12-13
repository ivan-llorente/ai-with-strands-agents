import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Wrap a scripted reviewer in a real Strands tool. Pass only the rule ID. Compare a coordinator that skips the tool with one that delegates the same R0 claim. Print the observed review separately from the draft.
console.log(x)
