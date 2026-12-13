import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

tickets = []
read = x["role"] in ("viewer", "lead") and x["action"] == "read"
write = x["role"] == "lead" and x["action"] == "create" and x["approved"] is True
allowed = x["resource"] == "checkout" and (read or write)
if allowed and write:
    tickets.append("T-1")
print("ALLOW" if allowed else "DENY", len(tickets))
