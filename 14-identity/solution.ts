import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const ok = x.actor && x.actor === x.grant && x.scope === "notes.read"
console.log(x.actor, ok ? "READ 1" : "DENY 0")
