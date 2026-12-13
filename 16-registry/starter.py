import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Filter two versions by lifecycle before looking at caller access. Fail closed if there are two active records. Print the selected version even when its call is denied.
print(x)
