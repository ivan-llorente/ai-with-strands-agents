import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Normalize two fictional provider envelopes to the M1 contract. Reject unsupported tool requests before accepting a candidate. Compare both values and completion flags.
print(x)
