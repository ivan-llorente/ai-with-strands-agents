import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Inspect dashboard.svg and transcribe its labels. Treat cases.json as three manual transcriptions on the same UTC day. Compare each to checkout M1 at 09:10. Flag earlier captures as old and hold conflicts. Cite M1 when reporting its rate.
console.log(x)
