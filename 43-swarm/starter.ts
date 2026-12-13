import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Use a real two-agent swarm with scripted routing. First finish locally, then delegate once. Finally interrupt the review by exhausting the step budget before it can begin. Record observed nodes rather than inferring them from the request.
console.log(x)
