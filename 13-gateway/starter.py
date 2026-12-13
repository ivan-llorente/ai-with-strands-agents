import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[0 if "--server" in sys.argv else int(sys.argv[1]) - 1]

# TODO: Compare a direct lookup with the same function reached through a real local MCP client. List the tools first. Call only lookup and require exact equality, including the missing-service result.
print(x)
