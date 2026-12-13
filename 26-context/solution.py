import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

recent = x["history"][-2:]
compressed = [x["summary"]] + x["history"][-1:]
print("window", int("lead required" in recent), "summary", int("lead required" in compressed))
