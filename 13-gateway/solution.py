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
