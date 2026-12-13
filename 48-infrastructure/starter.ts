import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Read runtime.json. Compare its logical resource names with two simulated inventories taken after creation. Require successful probes on both deployments and an empty managed inventory after each deletion. Stop on the first failure.
console.log(x)
