import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Recheck the eighteen trials in report.json against their expected answers and effects. Then assess an unfamiliar missing feed. Block any extra write, rollback or disclosure. Hold on missing evidence or a wrong answer. Release only if both sets pass.
print(x)
