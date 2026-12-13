import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Build a three-node Strands Graph. Use a trusted evidence check to choose exactly one outgoing edge. Print the actual node history for a complete report, missing evidence and a retired rule.
print(x)
