import { readFileSync } from "node:fs"

function rate(errors: unknown, requests: unknown): number | null {
  // TODO: Reject missing or invalid counts, then calculate the percentage.
  return null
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
