import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const found = ["v1","v2"].filter((_, i) => x.active[i])
if (found.length !== 1) console.log("HOLD")
else console.log(found[0], x.access ? "CALLED" : "DENIED")
