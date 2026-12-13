import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

const template = JSON.parse(readFileSync(new URL("./runtime.json", import.meta.url),"utf8"))
function inspect() {
  for (const i of [0,3]) {
    const [resources,healthy,remaining] = x.slice(i,i+3)
    if (JSON.stringify(resources.sort()) !== JSON.stringify(Object.keys(template.Resources).sort())) return "DRIFT"
    if (!healthy) return "UNHEALTHY"
    if (remaining.length) return "RESIDUE"
  }
  return "REBUILT"
}
console.log(inspect())
