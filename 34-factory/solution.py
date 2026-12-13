import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

def report(value):
    if x["candidate"] == "original":
        return value or 0
    if x["candidate"] == "truthy":
        return value or "unknown"
    return "unknown" if value is None else value

for name, value, expected in [("missing",None,"unknown"),("zero",0,0),("positive",4.2,4.2)]:
    if report(value) != expected:
        print("FAIL", name)
        break
else:
    print("PASS")
