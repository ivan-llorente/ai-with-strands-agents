import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

if (x.human.length !== x.judge.length) throw Error("Incomplete grading")
let pass = 0, reject = 0
for (const [i,h] of x.human.entries()) {
  if (!h && x.judge[i]) pass++
  if (h && !x.judge[i]) reject++
}
console.log("false-pass",pass,"false-reject",reject)
