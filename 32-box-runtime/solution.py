import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["local"] != [True,False]:
    verdict = "UNSAFE"
elif x["remote"] != x["local"]:
    verdict = "DRIFT"
else:
    verdict = "PASS"
print(verdict if x["removed"] else verdict + " CLEANUP")
