import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Read only the fixed active rule and the verified actor’s note from the supplied directory. Show paths and contents. Refuse an unrecognized actor or retired rule before reading.
console.log(x)
