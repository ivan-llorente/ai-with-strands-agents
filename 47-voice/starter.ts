import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[Number(process.argv[2]) - 1]

// TODO: Replay a single approved request. Start with speech playing and work pending. Stop playback on barge-in. A cancel request alone leaves work pending. Preserve the first terminal acknowledgement.
console.log(x)
