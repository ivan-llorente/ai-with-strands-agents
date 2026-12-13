import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const {errors, requests} = x
const valid = Number.isInteger(errors) && Number.isInteger(requests) &&
  requests > 0 && errors >= 0 && errors <= requests
const rate = valid ? (100 * errors / requests).toFixed(1) + "%" : "unknown"
console.log(x.service, rate, rate === x.label ? "MATCH" : "MISMATCH")
