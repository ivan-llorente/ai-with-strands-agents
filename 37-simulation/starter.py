import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Replay the ordered events for one proposal. Count dispatches and distinguish pending from confirmed. Ignore a response when no operation is pending.
print(x)
