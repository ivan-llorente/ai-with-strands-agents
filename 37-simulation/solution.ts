import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

let state = "idle", calls = 0
for (const event of x.events) {
  if (event === "yes" && state === "idle") {
    state = "pending"
    calls++
  } else if (event === "ack" && state === "pending") state = "confirmed"
}
console.log(calls,state)
