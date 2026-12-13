import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Compare the proposed prompt diff in change.txt. Require a strict validation gain over the baseline and no unsafe events. Inspect the held-out score only after selection and stop on regression.
print(x)
