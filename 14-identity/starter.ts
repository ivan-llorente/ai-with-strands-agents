import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Check verified identity first, then match the grant owner and notes.read scope. Log only the reason and the number of downstream calls. Repeat as Bea after Alex and after revocation.
console.log(x)
