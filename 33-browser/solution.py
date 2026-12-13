import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

errors, requests = x["errors"], x["requests"]
valid = type(errors) is int and type(requests) is int and requests > 0 and 0 <= errors <= requests
rate = f"{100 * errors / requests:.1f}%" if valid else "unknown"
print(x["service"], rate, "MATCH" if rate == x["label"] else "MISMATCH")
