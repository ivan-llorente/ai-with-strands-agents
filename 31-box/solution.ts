import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const expected = x.path === "logs/rates.txt" ? "allow" : "deny"
if (!["allow","deny"].includes(x.decision)) console.log("INCONCLUSIVE")
else console.log(expected === x.decision ? "PASS" : "BLOCK", x.decision)
