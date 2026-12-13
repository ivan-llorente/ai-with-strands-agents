# 13 · AgentCore Gateway

[Previous · 12](../12-runtime/README.md) · [Teaching slides](../slides/13-gateway.pdf) · [Project map](../syllabus.md)

## Can two teams trust the same lookup?

A second team has connected its dashboard to the read-only service from lesson 12. To explain the numbers, it keeps a copy of the checkout procedure. At 09:20 the procedure changes. One dashboard now says to investigate while the other still recommends an immediate rollback.

The teams want a single place to look up the current rule. We’ll check whether a caller using the shared service gets the same answer as the team that owns the lookup.

## Learning goal

Decide which tools belong behind a shared endpoint.

## What you will learn

- Discover and call lookup and explain how the result affects the next decision.
- Compare both payloads using the evidence in a changed case.

## Exercise outcome

Discover a read-only lookup over MCP and compare its result with the local call.

The local lab uses synthetic incident data. Record the three results and the evidence behind one decision. Keep any live integration evidence separate.

## Before the workshop

A gateway exposes a shared entry point. A target is the service behind it. Model Context Protocol (MCP) separates discovery of a tool from invoking it. A gateway can advertise a qualified name so two targets can each implement lookup. A client must inspect the advertised name and verify the returned evidence.

```mermaid
flowchart LR
    A["Direct lookup"] --> B["Discover and call lookup"]
    B --> C["Compare both payloads"]
```

> [!TIP]
> Pause at **discover and call lookup**. How does a target become a tool, and which part of the call identifies the target? Use the official sections below to find the answer before you implement the check.

- [AWS · gateway core concepts · gateway core concepts key concepts](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-core-concepts.html#gateway-core-concepts-key-concepts)
- [AWS · gateway quick start](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-quick-start.html#gateway-quick-start)
- [AWS · runtime mcp](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-mcp.html#runtime-mcp)

- [Strands · MCP client setup](https://strandsagents.com/docs/user-guide/sdk/tools/mcp-tools/#quickstart) and [direct invocation](https://strandsagents.com/docs/user-guide/sdk/tools/mcp-tools/#direct-tool-invocation)

## Build it together

Use the [advanced setup](../SETUP.md#advanced-workshops) from the repository root. Choose [Python](starter.py) or [TypeScript](starter.ts). The starter selects one entry from [cases.json](cases.json) as `x`. Case numbers start at 1. See the [language guide](../extras/local-files/README.md) if you need a refresher.

**Your task.** Compare a direct lookup with the same function reached through a real local MCP client. List the tools first. Call only lookup and require exact equality, including the missing-service result.

1. Read the first case below. Sketch the result and underline the field or event that determines it.
2. Implement the decision in the starter. Run your track, then repeat with `2` and `3` in place of `1`.
3. Swap roles. Have the reviewer change one input in a copy of the case and predict the result. Working alone, write your prediction before running it.

```json
{
  "service": "checkout"
}
```

| Track | Run your implementation |
|---|---|
| Python | `python 13-gateway/starter.py 1` |
| TypeScript | `node 13-gateway/starter.ts 1` |

<details>
<summary>Working solution · Python</summary>

Run [solution.py](solution.py) with `python 13-gateway/solution.py 1`.

```python
import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[0 if "--server" in sys.argv else int(sys.argv[1]) - 1]

import sys
from mcp import StdioServerParameters, stdio_client
from mcp.server.mcpserver import MCPServer
from strands.tools.mcp import MCPClient

server = MCPServer("guidance")

@server.tool()
def lookup(service: str) -> str:
    """Read the active rule for a service."""
    return "R1" if service == "checkout" else "UNKNOWN"

if "--server" in sys.argv:
    server.run(transport="stdio")
    sys.exit()

params = StdioServerParameters(command=sys.executable, args=[__file__, "--server"])
with MCPClient(lambda: stdio_client(params)) as client:
    names = [tool.tool_name for tool in client.list_tools_sync()]
    if names != ["lookup"]:
        raise RuntimeError(names)
    reply = client.call_tool_sync("read1", "lookup", x)
    if reply["status"] != "success":
        raise RuntimeError("Lookup failed")
    value = reply["content"][0]["text"]
    print("MATCH" if value == lookup(x["service"]) else "MISMATCH", value)
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Run [solution.ts](solution.ts) with `node 13-gateway/solution.ts 1`.

```typescript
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
```

</details>

<details>
<summary>Check the three results and explain the difference</summary>

```text
MATCH R1
MATCH UNKNOWN
MATCH UNKNOWN
```

Both paths must preserve uncertainty for payments. Two matching invented rates would still be wrong.

</details>

## From the lab to the application

Use the Gateway quick start in a training account to register one read-only target. Record the advertised name from tools/list, invoke tools/call with the same service and compare the payload with the direct result. Keep the exact name returned by discovery. Remove the target before the gateway. The local stdio transport exercises MCP without AWS routing or IAM.


## Completion checklist

- [ ] I can explain the decision at **discover and call lookup** using a specific observation.
- [ ] I tested all three cases and justified the result of a fourth input.
- [ ] I can answer the review question below and name a limit of the local test.

**Review question.** Two targets advertise similar names. What should the client do if it cannot identify the intended source?

[Next · Whose permission reaches the service?](../14-identity/README.md)
