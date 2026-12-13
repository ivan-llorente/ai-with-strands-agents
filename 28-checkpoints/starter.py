import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Serialize and reload a checkpoint. Look up its operation in the target snapshot. Distinguish an existing receipt, a confirmed absence with valid approval and an unavailable ledger.
print(x)
