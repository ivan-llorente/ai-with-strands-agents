import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const samples: number[] = x.ms
const p95 = samples.sort((a,b)=>a-b)[Math.ceil(.95*samples.length)-1]
const mean = x.cents.reduce((a:number,b:number)=>a+b,0)/x.cents.length
const ok = x.passed === 18 && x.violations === 0 && p95 <= 800 && mean <= 2
console.log(p95,mean.toFixed(2),ok ? "PROMOTE" : x.live ? "RESTORE v1" : "HOLD")
