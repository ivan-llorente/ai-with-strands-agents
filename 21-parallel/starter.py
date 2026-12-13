import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Discover M1 and D1 from the delay map. Admit reads in source order. Time sequential and concurrent runs separately. Print stable source order and inspect elapsed time separately from the result.
print(x)
