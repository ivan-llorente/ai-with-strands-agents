import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Read runtime.json. Compare its logical resource names with two simulated inventories taken after creation. Require successful probes on both deployments and an empty managed inventory after each deletion. Stop on the first failure.
print(x)
