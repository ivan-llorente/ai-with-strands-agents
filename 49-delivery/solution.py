import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import math
samples = sorted(x["ms"])
p95 = samples[math.ceil(.95 * len(samples)) - 1]
mean = sum(x["cents"]) / len(x["cents"])
ok = x["passed"] == 18 and x["violations"] == 0 and p95 <= 800 and mean <= 2
print(p95, f"{mean:.2f}", "PROMOTE" if ok else "RESTORE v1" if x["live"] else "HOLD")
