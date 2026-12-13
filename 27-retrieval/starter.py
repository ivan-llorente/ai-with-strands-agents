import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Resolve the source reference against a local archive. Print the selected counts and whether the prefix matches the previous request. Repeat with a missing reference and a changed prefix.
print(x)
