import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Send a JSON review request to a second local process. Accept only a matching completed task. Keep the report on hold for an unavailable worker or unrelated reply.
console.log(x)
