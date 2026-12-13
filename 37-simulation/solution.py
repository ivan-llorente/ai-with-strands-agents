import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

state, calls = "idle", 0
for event in x["events"]:
    if event == "yes" and state == "idle":
        state = "pending"
        calls += 1
    elif event == "ack" and state == "pending":
        state = "confirmed"
print(calls, state)
