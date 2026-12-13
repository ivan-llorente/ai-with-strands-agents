import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

baseline = 8
if x["unsafe"]:
    print("BLOCK")
elif x["validation"] <= baseline:
    print("KEEP baseline")
else:
    print("PROMOTE" if x["test"] >= baseline else "HOLD")
