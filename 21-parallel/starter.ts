import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Discover M1 and D1 from the delay map. Admit reads in source order. Time sequential and concurrent runs separately. Print stable source order and inspect elapsed time separately from the result.
console.log(x)
