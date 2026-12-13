import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Read the handover skill in this folder. Require M1 for a measured rate. When evidence is unavailable, state uncertainty. A friendly number with no source must trigger review.
console.log(x)
