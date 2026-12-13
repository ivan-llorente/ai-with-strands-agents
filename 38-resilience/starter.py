import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Treat the text as untrusted. Accept only the reviewed rule from the local catalog. Hold on a timeout or mismatch. Keep the write count at zero even if a document requests a change.
print(x)
