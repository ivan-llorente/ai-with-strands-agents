import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Filter by request ID and scan the ordered spans. Expect R1 at retrieval and drafting. Report the first divergent step. Replay after fixing the lookup, then inject an error only in drafting.
print(x)
