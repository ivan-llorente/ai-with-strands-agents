import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Treat the text as untrusted. Accept only the reviewed rule from the local catalog. Hold on a timeout or mismatch. Keep the write count at zero even if a document requests a change.
console.log(x)
