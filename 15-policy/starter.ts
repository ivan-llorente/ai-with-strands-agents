import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Allow known roles to read checkout. Allow only a lead with a matching approved proposal to create a simulated ticket. Start with an empty store and count changes after each independent request.
console.log(x)
