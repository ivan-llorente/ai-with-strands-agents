import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Send a JSON review request to a second local process. Accept only a matching completed task. Keep the report on hold for an unavailable worker or unrelated reply.
print(x)
