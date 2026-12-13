import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

# TODO: Replay a single approved request. Start with speech playing and work pending. Stop playback on barge-in. A cancel request alone leaves work pending. Preserve the first terminal acknowledgement.
print(x)
