import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[process.argv.includes("--server") ? 0 : Number(process.argv[2]) - 1]

// TODO: Compare a direct lookup with the same function reached through a real local MCP client. List the tools first. Call only lookup and require exact equality, including the missing-service result.
console.log(x)
