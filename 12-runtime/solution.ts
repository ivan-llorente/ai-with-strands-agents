import { createServer } from "node:http"
import { execFile } from "node:child_process"

createServer(async (req, res) => {
  function reply(status: number, value: object) {
    res.writeHead(status, { "Content-Type": "application/json" })
    res.end(JSON.stringify(value))
  }
  if (req.method === "GET" && req.url === "/ping") return reply(200, { status: "Healthy" })
  if (req.method !== "POST" || req.url !== "/invocations") return reply(404, { error: "route" })
  const size = Number(req.headers["content-length"])
  if (!(size > 0 && size <= 1024)) return reply(400, { error: "input" })
  const args = ["06-tools/solution.ts"]
  try {
    let body = ""
    for await (const chunk of req) body += chunk
    const data = JSON.parse(body)
    if (Object.keys(data).length !== 1 || !["checkout", "catalog"].includes(data.service)) {
      throw Error("input")
    }
    if (data.service === "catalog") args.push("--unknown")
  } catch {
    return reply(400, { error: "input" })
  }
  execFile(process.execPath, args, { timeout: 20000 }, (error, trace) => {
    const results = trace.split(/\r?\n/).filter(line => line.startsWith("RESULT "))
    if (error || results.length !== 2 || !trace.includes("STOP endTurn")) {
      return reply(502, { error: "agent" })
    }
    reply(200, { results })
  })
}).listen(Number(process.env.PORT ?? 8080), process.env.HOST ?? "127.0.0.1")
