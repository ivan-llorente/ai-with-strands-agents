import { setTimeout as sleep } from "node:timers/promises"

async function* updates() {
  yield "Checking"
  await sleep(500)
  yield "Reading received"
}

for await (const message of updates()) {
  console.log(message)
}
