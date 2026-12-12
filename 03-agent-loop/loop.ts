// A scripted stand-in for a model, with a separate host loop.
function metrics(missing: boolean): string {
  return missing ? "unknown" : `${(100 * 42 / 1000).toFixed(1)}% (M1)`
}

function choose(history: Map<string, string>): string {
  if (!history.has("metrics")) return "metrics"
  if (history.get("metrics") === "unknown") return "Health unknown. Restore the metrics feed."
  if (!history.has("deployments")) return "deployments"
  return "Investigate. Cause unknown. No rollback authorized."
}

function run(missing: boolean, budget: number) {
  const tools = new Map<string, () => string>([
    ["metrics", () => metrics(missing)],
    ["deployments", () => "08:55 UTC (D1)"]
  ])
  const history = new Map<string, string>()
  let calls = 0
  while (true) {
    const action = choose(history)
    const tool = tools.get(action)
    if (!tool) {
      console.log("ANSWER", action)
      return
    }
    console.log("REQUEST", action)
    if (calls >= budget) {
      console.log("STOP tool budget reached")
      return
    }
    calls++
    const result = tool()
    history.set(action, result)
    console.log("RESULT", result)
  }
}

run(process.argv.includes("--missing"), process.argv.includes("--limit") ? 1 : 2)
