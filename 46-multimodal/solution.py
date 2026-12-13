import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["service"] != "checkout" or not x.get("time"):
    print("HOLD")
elif x["time"] < "09:10":
    print("OLD M1 4.2%")
elif x["time"] == "09:10" and x["rate"] == 4.2:
    print("MATCH M1 4.2%")
else:
    print("HOLD")
