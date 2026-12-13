import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Use the three labels in order for the statements “cause unknown”, “deployment caused it” and “evidence is incomplete”. Count both directions of error and keep disagreements for manual inspection.
console.log(x)
