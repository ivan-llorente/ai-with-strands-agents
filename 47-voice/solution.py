import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

voice, work = "playing", "pending"
for event in x:
    if event == "barge":
        voice = "silent"
    if work == "pending" and event in ("created", "cancelled"):
        work = event
print(voice, work)
