import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Wrap a scripted reviewer in a real Strands tool. Pass only the rule ID. Compare a coordinator that skips the tool with one that delegates the same R0 claim. Print the observed review separately from the draft.
print(x)
