import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: For each threshold count exact matches and clarification requests. Route scores at or above the threshold to the proposed destination. Otherwise ask. Never execute the proposal.
print(x)
