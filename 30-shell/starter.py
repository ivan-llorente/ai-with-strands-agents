import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Mount only the supplied synthetic logs. Use a constant grep command selected by a fixed service list. Inspect the result, reproduce the faulty zero fallback and compare the correct value with the displayed one.
print(x)
