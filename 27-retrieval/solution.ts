import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const archive = new Map([["M1","42/1000"]])
console.log(x.prefix === "v1" ? "same" : "changed", archive.get(x.ref) ?? "UNKNOWN")
