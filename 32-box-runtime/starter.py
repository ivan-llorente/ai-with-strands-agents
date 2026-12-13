import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Compare the local and remote controls in order against an independent expectation. Report a drift, a shared unsafe baseline or missing cleanup confirmation.
print(x)
