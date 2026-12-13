import { readFileSync } from "node:fs"

const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"))
const x = cases[process.argv.includes("--server") ? 0 : Number(process.argv[2]) - 1]

import { McpClient } from "@strands-agents/sdk"
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio"
import { McpServer } from "@modelcontextprotocol/server"
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio"
import { z } from "zod"
const lookup = (service: string) => service === "checkout" ? "R1" : "UNKNOWN"
if (process.argv.includes("--server")) {
  const server = new McpServer({ name: "guidance", version: "1.0.0" })
  server.registerTool("lookup", { inputSchema: z.object({ service: z.string() }) },
    ({ service }) => ({ content: [{ type: "text", text: lookup(service) }] }))
  await server.connect(new StdioServerTransport())
} else {
  const transport = new StdioClientTransport({ command: process.execPath, args: [process.argv[1]!, "--server"] })
  const client = new McpClient({ transport })
  try {
    const tools = await client.listTools()
    if (tools.length !== 1 || tools[0].name !== "lookup") throw Error("Unexpected catalog")
    const result = await client.callTool(tools[0], { service: x.service })
    const reply = z.object({ isError: z.boolean().optional(), content: z.array(z.object({ text: z.string() })) }).parse(result)
    if (reply.isError) throw Error("Lookup failed")
    const value = reply.content[0].text
    console.log(value === lookup(x.service) ? "MATCH" : "MISMATCH", value)
  } finally { await client.disconnect() }
}
