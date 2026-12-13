import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

checkpoint = json.loads(json.dumps({"pending":x["op"]}))
key = checkpoint["pending"]
ledger = x["ledger"]
if ledger is None:
    print("HOLD")
elif key in ledger:
    print("REUSE", ledger[key])
elif x["approved"]:
    ledger[key] = "T-1"
    print("CREATE", ledger[key])
else:
    print("HOLD")
