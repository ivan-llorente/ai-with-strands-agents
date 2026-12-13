import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

versions = ["v1", "v2"]
found = [v for i, v in enumerate(versions) if x["active"][i]]
if len(found) != 1:
    print("HOLD")
else:
    print(found[0], "CALLED" if x["access"] else "DENIED")
