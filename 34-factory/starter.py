import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Compare the original fallback, the proposed truthiness patch and the explicit missing-value patch on identical data. Record the failed input for each candidate and review the supplied diff.
print(x)
