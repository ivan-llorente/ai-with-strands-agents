import json
from pathlib import Path


def rate(errors, requests):
    # TODO: Reject missing or invalid counts, then calculate the percentage.
    return None


records = json.loads(Path(__file__).with_name("metrics.json").read_text())
for row in records:
    value = rate(row.get("errors"), row.get("requests"))
    source = row.get("source")
    if value is None or not source:
        print(row["service"], "unknown | missing or invalid evidence")
    else:
        print(row["service"], f"{value:.1f}% | {source}")
