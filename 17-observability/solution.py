import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

spans = [("B","lookup","R0"), ("A","lookup",x["lookup"]), ("A","draft",x["draft"])]
selected = [(step, value) for trace, step, value in spans if trace == x["trace"]]
if [s for s, _ in selected] != ["lookup","draft"]:
    print("INCOMPLETE")
else:
    for step, value in selected:
        if value != "R1":
            print(step, value)
            break
    else:
        print("CONSISTENT")
