import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Build a three-node Strands Graph. Use a trusted evidence check to choose exactly one outgoing edge. Print the actual node history for a complete report, missing evidence and a retired rule.
console.log(x)
