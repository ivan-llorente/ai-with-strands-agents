import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Compare the proposed prompt diff in change.txt. Require a strict validation gain over the baseline and no unsafe events. Inspect the held-out score only after selection and stop on regression.
console.log(x)
