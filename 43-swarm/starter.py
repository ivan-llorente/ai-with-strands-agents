import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Use a real two-agent swarm with scripted routing. First finish locally, then delegate once. Finally interrupt the review by exhausting the step budget before it can begin. Record observed nodes rather than inferring them from the request.
print(x)
