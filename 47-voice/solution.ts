import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

let voice = "playing", work = "pending"
for (const event of x) {
  if (event === "barge") voice = "silent"
  if (work === "pending" && ["created","cancelled"].includes(event)) work = event
}
console.log(voice,work)
