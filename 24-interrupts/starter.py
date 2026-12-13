import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Start with pending request A1 for a lead to investigate. Validate the response ID, title and consent. Send the same response twice and count accepted operations.
print(x)
