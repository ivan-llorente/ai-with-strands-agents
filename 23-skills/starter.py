import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Read the handover skill in this folder. Require M1 for a measured rate. When evidence is unavailable, state uncertainty. A friendly number with no source must trigger review.
print(x)
