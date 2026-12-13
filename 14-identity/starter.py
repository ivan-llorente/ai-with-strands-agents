import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Check verified identity first, then match the grant owner and notes.read scope. Log only the reason and the number of downstream calls. Repeat as Bea after Alex and after revocation.
print(x)
