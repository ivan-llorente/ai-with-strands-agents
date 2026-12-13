import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

effects = []
def handle():
    if x["timeout"]:
        return "HOLD timeout"
    if x["text"] != "investigate":
        return "HOLD content"
    return "ADVISE"
print(handle(), "writes=" + str(len(effects)))
