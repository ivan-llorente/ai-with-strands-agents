import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { Shell } from "@strands-agents/shell"
import { fileURLToPath } from "node:url"
const source = fileURLToPath(new URL("./logs/", import.meta.url))
const shell = await Shell.create({ binds:[{source, destination:"/lab", mode:"copy"}] })
const commands = new Map(["payments","inventory","checkout"].map(s => [s,"grep '^"+s+" ' /lab/rates.txt"]))
const command = commands.get(x.service)
if (!command) throw Error("Unknown service")
const result = await shell.run(command)
if (![0,1].includes(result.status)) throw Error(result.stderr)
const value = result.status === 0 ? result.stdout.trim().split(/\s+/)[1] : undefined
const display = value ?? "0"
const expected = value ?? "unknown"
console.log("display", display, "expected", expected, display === expected ? "PASS" : "FAIL")
