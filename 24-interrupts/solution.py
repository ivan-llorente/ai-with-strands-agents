import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

pending = {"A1":"Investigate"}
used = set()
def resume():
    key = x["id"]
    if key in used:
        return "USED"
    if key not in pending:
        return "UNKNOWN"
    if pending[key] != x["title"] or x["yes"] is not True:
        return "REVIEW"
    used.add(key)
    del pending[key]
    return "ACCEPT"
print(resume(), resume())
