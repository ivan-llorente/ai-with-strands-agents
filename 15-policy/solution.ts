import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const tickets: string[] = []
const read = ["viewer","lead"].includes(x.role) && x.action === "read"
const write = x.role === "lead" && x.action === "create" && x.approved === true
const allowed = x.resource === "checkout" && (read || write)
if (allowed && write) tickets.push("T-1")
console.log(allowed ? "ALLOW" : "DENY", tickets.length)
