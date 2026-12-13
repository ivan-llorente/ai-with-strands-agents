import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

template = json.loads(Path(__file__).with_name("runtime.json").read_text())
for i in (0, 3):
    resources, healthy, remaining = x[i:i+3]
    if sorted(resources) != sorted(template["Resources"]):
        print("DRIFT")
        break
    if not healthy:
        print("UNHEALTHY")
        break
    if remaining:
        print("RESIDUE")
        break
else:
    print("REBUILT")
