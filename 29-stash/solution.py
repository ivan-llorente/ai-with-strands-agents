import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["actor"] != "alex":
    print("DENIED")
elif x["rule"] != "R1":
    print("STALE")
else:
    root = Path(__file__).parent / "workspace"
    print(" ".join(name + " " + (root / name).read_text().strip()
                   for name in ("R1.txt","alex.txt")))
