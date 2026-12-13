import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Inspect dashboard.svg and transcribe its labels. Treat cases.json as three manual transcriptions on the same UTC day. Compare each to checkout M1 at 09:10. Flag earlier captures as old and hold conflicts. Cite M1 when reporting its rate.
print(x)
