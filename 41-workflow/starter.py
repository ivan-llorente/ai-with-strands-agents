import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Run a writer, pass its actual result to a verification stage, and publish only when the stage returns VERIFIED. Simulate an unavailable reviewer. Compare mandatory and optional review on R0.
print(x)
