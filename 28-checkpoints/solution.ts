import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const checkpoint = JSON.parse(JSON.stringify({ pending:x.op }))
const key = checkpoint.pending
const ledger = x.ledger
if (ledger === null) console.log("HOLD")
else if (Object.hasOwn(ledger,key)) console.log("REUSE", ledger[key])
else if (x.approved) {
  ledger[key] = "T-1"
  console.log("CREATE", ledger[key])
} else console.log("HOLD")
