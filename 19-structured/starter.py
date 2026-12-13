import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Require exactly source and rate. Reject a string in place of a number. Only after schema validation compare the source and value to M1. Preserve distinct reasons for rejection.
print(x)
