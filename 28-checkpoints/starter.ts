import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Serialize and reload a checkpoint. Look up its operation in the target snapshot. Distinguish an existing receipt, a confirmed absence with valid approval and an unavailable ledger.
console.log(x)
