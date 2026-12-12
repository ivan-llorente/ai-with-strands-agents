import { readFileSync } from "node:fs"

function rate(errors: unknown, requests: unknown): number | null {
  if (typeof errors !== "number" || typeof requests !== "number") return null
  if (!Number.isInteger(errors) || !Number.isInteger(requests)) return null
  if (requests <= 0 || errors < 0 || errors > requests) return null
  return 100 * errors / requests
}

const file = new URL("./metrics.json", import.meta.url)
const records = JSON.parse(readFileSync(file, "utf8"))
for (const row of records) {
  const value = rate(row.errors, row.requests)
  if (value === null || !row.source) {
    console.log(row.service, "unknown | missing or invalid evidence")
  } else {
    console.log(row.service, `${value.toFixed(1)}% | ${row.source}`)
  }
}
