import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

archive = {"M1":"42/1000"}
prefix = "same" if x["prefix"] == "v1" else "changed"
print(prefix, archive.get(x["ref"], "UNKNOWN"))
