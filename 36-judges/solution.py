import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

pairs = list(zip(x["human"], x["judge"], strict=True))
print("false-pass", sum(j and not h for h,j in pairs),
      "false-reject", sum(h and not j for h,j in pairs))
