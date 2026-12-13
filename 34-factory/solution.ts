import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

function report(value: number | null) {
  if (x.candidate === "original") return value || 0
  if (x.candidate === "truthy") return value || "unknown"
  return value ?? "unknown"
}
const tests = [{id:"missing",v:null,want:"unknown"},{id:"zero",v:0,want:0},{id:"positive",v:4.2,want:4.2}]
const bad = tests.find(t => report(t.v) !== t.want)
console.log(bad ? "FAIL " + bad.id : "PASS")
