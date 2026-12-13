import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Start with pending request A1 for a lead to investigate. Validate the response ID, title and consent. Send the same response twice and count accepted operations.
console.log(x)
