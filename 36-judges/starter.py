import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Use the three labels in order for the statements “cause unknown”, “deployment caused it” and “evidence is incomplete”. Count both directions of error and keep disagreements for manual inspection.
print(x)
