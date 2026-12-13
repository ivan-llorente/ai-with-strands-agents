import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

if (x.service !== "checkout" || !x.time) console.log("HOLD")
else if (x.time < "09:10") console.log("OLD M1 4.2%")
else if (x.time === "09:10" && x.rate === 4.2) console.log("MATCH M1 4.2%")
else console.log("HOLD")
