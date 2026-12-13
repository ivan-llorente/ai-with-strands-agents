import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Keep the last two messages, then compare with a trusted summary plus the latest message. Look for the full approval condition in each representation. Change only the summary to demonstrate lossy compression.
print(x)
