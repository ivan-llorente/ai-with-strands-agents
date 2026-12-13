import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

expected = "allow" if x["path"] == "logs/rates.txt" else "deny"
seen = x.get("decision")
if seen not in ("allow","deny"):
    print("INCONCLUSIVE")
else:
    print("PASS" if expected == seen else "BLOCK", seen)
