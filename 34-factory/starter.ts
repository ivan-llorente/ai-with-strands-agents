import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Compare the original fallback, the proposed truthiness patch and the explicit missing-value patch on identical data. Record the failed input for each candidate and review the supplied diff.
console.log(x)
