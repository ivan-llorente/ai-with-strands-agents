import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Store Alex’s preference and incident A separately. Open B as Alex and Bea. Delete the preference and return to A. Explain which observation remained reachable.
print(x)
