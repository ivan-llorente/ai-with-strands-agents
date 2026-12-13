import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Require 18 passing trials, zero violations, p95 at most 800 ms and mean cost at most 2 cents per call. Print p95 and mean cost. Hold a failing candidate before release and route back to v1 if v2 is already serving.
print(x)
