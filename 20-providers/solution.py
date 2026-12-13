import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

a, b = x["a"], x["b"]
if not x["tools"]:
    print("UNSUPPORTED")
elif not x["complete"]:
    print("INCOMPLETE")
else:
    normalized = {"source": b["id"], "rate": b["percent"]}
    print("MATCH" if a == normalized == {"source":"M1","rate":4.2} else "MISMATCH")
