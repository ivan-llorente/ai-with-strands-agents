import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Compare a captured dashboard label with an independent calculation. Handle a missing feed and an actual zero separately. Retain the mismatch as evidence for the patch reviewer.
print(x)
