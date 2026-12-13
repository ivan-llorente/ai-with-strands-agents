import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const ok = x.service === "checkout" && x.source === "M1" && x.rate === 4.2
console.log(x.service, x.rate === null ? "unknown" : ok ? "M1 investigate" : "REVIEW")
