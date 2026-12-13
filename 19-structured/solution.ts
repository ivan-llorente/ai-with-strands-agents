import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

import { z } from "zod"
const claim = z.strictObject({ source: z.string(), rate: z.number().min(0).max(100) }).safeParse(x)
if (!claim.success) console.log("SCHEMA")
else console.log(claim.data.source === "M1" && claim.data.rate === 4.2 ? "ACCEPT" : "EVIDENCE")
