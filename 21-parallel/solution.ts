import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { setTimeout as wait } from "node:timers/promises"
const names = ["M1","D1"].filter(s => s in x.delay).slice(0, Math.max(0,x.limit))
async function read(s: string) { await wait(x.delay[s]); return s }
const start = performance.now()
const sequential = []
for (const s of names) sequential.push(await read(s))
const middle = performance.now()
const parallel = await Promise.all(names.map(read))
console.error("ms", middle-start, performance.now()-middle)
if (parallel.join() !== sequential.join()) throw Error("Source order")
console.log(parallel.join(" ") || "STOP")
