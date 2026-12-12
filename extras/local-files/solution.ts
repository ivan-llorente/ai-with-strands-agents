import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"

const file = ".course-state/format-demo-typescript.txt"
mkdirSync(".course-state", { recursive: true })
if (process.argv.includes("--save")) writeFileSync(file, "bullets")
if (process.argv.includes("--forget")) rmSync(file, { force: true })
console.log(existsSync(file) ? readFileSync(file, "utf8") : "default")
