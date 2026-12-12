import json
from pathlib import Path


def rate(errors, requests):
    if type(errors) is not int or type(requests) is not int:
        return None
    if requests <= 0 or errors < 0 or errors > requests:
        return None
    return 100 * errors / requests


records = json.loads(Path(__file__).with_name("metrics.json").read_text())
for row in records:
    value = rate(row.get("errors"), row.get("requests"))
    source = row.get("source")
    if value is None or not source:
        print(row["service"], "unknown | missing or invalid evidence")
    else:
        print(row["service"], f"{value:.1f}% | {source}")
