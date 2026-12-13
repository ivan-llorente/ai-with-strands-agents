import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const local = JSON.stringify(x.local)
const verdict = local !== "[true,false]" ? "UNSAFE" :
  JSON.stringify(x.remote) !== local ? "DRIFT" : "PASS"
console.log(verdict + (x.removed ? "" : " CLEANUP"))
