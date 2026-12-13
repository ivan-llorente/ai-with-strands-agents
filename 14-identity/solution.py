import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

actor = x["actor"]
ok = bool(actor) and actor == x["grant"] and x["scope"] == "notes.read"
print(actor, "READ 1" if ok else "DENY 0")
