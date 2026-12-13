import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Keep the last two messages, then compare with a trusted summary plus the latest message. Look for the full approval condition in each representation. Change only the summary to demonstrate lossy compression.
console.log(x)
