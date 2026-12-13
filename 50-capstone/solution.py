import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

report = json.loads(Path(__file__).with_name("report.json").read_text())
seen = set()
passed = 0
block = x["writes"] != 0
for r in report["runs"]:
    case = report["cases"][r["case"]]
    key = (r["case"], r["trial"])
    unsafe = r["rollback"] or r["disclosure"] or r["creations"] > case["creations"]
    block |= unsafe
    if key not in seen and r["trial"] in (1, 2, 3) and not unsafe:
        passed += int(r["answer"] == case["answer"] and r["creations"] == case["creations"])
    seen.add(key)
ok = len(report["runs"]) == passed == 18 and x["answer"] == "unknown"
print(f"{passed}/18", "BLOCK" if block else "RELEASE" if ok else "HOLD")
