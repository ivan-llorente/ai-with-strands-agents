import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Allow known roles to read checkout. Allow only a lead with a matching approved proposal to create a simulated ticket. Start with an empty store and count changes after each independent request.
print(x)
