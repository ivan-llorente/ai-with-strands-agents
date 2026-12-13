import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Mount only the supplied synthetic logs. Use a constant grep command selected by a fixed service list. Inspect the result, reproduce the faulty zero fallback and compare the correct value with the displayed one.
console.log(x)
