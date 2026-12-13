import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Store Alex’s preference and incident A separately. Open B as Alex and Bea. Delete the preference and return to A. Explain which observation remained reachable.
console.log(x)
