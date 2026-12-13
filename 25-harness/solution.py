import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands import Agent
from strands_harness import create_harness

bare = Agent(callback_handler=None)
ready = create_harness(session=False, memory=False, skills=False,
                       background_tasks=False, builtin_tools=["read"] if x["enable"] else [])
print(bare.tool_names, ready.tool_names, file=sys.stderr)
enabled = "read" in ready.tool_names
print("SDK", int("read" in bare.tool_names), "HARNESS", int(enabled),
      "REVIEW" if enabled and not x["approved"] else "OK")
