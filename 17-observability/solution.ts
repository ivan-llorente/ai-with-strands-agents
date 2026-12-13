import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const spans = [["B","lookup","R0"],["A","lookup",x.lookup],["A","draft",x.draft]]
const selected = spans.filter(s => s[0] === x.trace)
const bad = selected.find(s => s[2] !== "R1")
if (selected.map(s => s[1]).join() !== "lookup,draft") console.log("INCOMPLETE")
else console.log(bad ? bad.slice(1).join(" ") : "CONSISTENT")
