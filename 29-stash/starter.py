import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Read only the fixed active rule and the verified actor’s note from the supplied directory. Show paths and contents. Refuse an unrecognized actor or retired rule before reading.
print(x)
