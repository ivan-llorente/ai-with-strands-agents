import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Compare the local and remote controls in order against an independent expectation. Report a drift, a shared unsafe baseline or missing cleanup confirmation.
console.log(x)
