import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Build one bare agent and one configured harness. Inspect registration of the read tool without executing it. Compare the full lists on standard error. Disable persistent features so each run starts clean.
print(x)
