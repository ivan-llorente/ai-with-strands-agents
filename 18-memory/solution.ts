import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const prefs = new Map([["alex","bullets"]])
const events = new Map([[JSON.stringify(["alex","A"]),"M1"]])
if (x.forget) prefs.delete(x.actor)
console.log(prefs.get(x.actor) ?? "default", events.get(JSON.stringify([x.actor,x.session])) ?? "empty")
