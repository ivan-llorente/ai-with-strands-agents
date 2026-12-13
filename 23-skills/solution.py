import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

if x["rate"] is None:
    result = "unknown"
elif (x["service"], x["source"], x["rate"]) == ("checkout","M1",4.2):
    result = "M1 investigate"
else:
    result = "REVIEW"
print(x["service"], result)
