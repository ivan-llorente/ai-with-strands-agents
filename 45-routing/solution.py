import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

rows = [("Show M1", "lookup", .9, "lookup"),
        ("Check the draft", "review", .8, "review"),
        ("Check it", "lookup", .6, "ask")]
correct = asks = 0
for text, label, score, truth in rows:
    route = label if score >= x["threshold"] else "ask"
    correct += route == truth
    asks += route == "ask"
print(correct, "correct", asks, "ask")
