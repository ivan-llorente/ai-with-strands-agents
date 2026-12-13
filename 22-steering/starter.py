import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Emit feedback for a causal claim. Register a before-tool hook on a scripted Strands agent and cancel the simulated write even if the draft improves. Count actual handler entries.
print(x)
