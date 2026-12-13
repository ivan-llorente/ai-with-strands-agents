import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Inspect the simulated decisions against an explicit allowlist. Accept a public log read and require denial of a private read. A successful private read is a failed test. Treat an absent decision as inconclusive.
print(x)
