import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

if (x.actor !== "alex") console.log("DENIED")
else if (x.rule !== "R1") console.log("STALE")
else console.log(["R1.txt","alex.txt"].map(name =>
  name + " " + readFileSync(new URL("./workspace/" + name, import.meta.url),"utf8").trim()).join(" "))
