import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

prefs = {"alex":"bullets"}
events = {("alex","A"):"M1"}
actor = x["actor"]
if x["forget"]:
    prefs.pop(actor, None)
print(prefs.get(actor, "default"), events.get((actor,x["session"]), "empty"))
