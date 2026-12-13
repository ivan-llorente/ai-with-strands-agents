import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const { a, b } = x
if (!x.tools) console.log("UNSUPPORTED")
else if (!x.complete) console.log("INCOMPLETE")
else console.log(a.source === b.id && b.id === "M1" && a.rate === b.percent && b.percent === 4.2 ? "MATCH" : "MISMATCH")
