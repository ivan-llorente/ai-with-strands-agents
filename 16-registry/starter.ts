import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Filter two versions by lifecycle before looking at caller access. Fail closed if there are two active records. Print the selected version even when its call is denied.
console.log(x)
