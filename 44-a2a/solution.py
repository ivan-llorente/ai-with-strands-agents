import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import subprocess

if "--worker" in sys.argv:
    request = json.load(sys.stdin)
    if not x["online"]:
        sys.exit(2)
    print(json.dumps({"id":x["reply"],"state":"completed","rule":request["rule"]}))
else:
    try:
        raw = subprocess.check_output([sys.executable,__file__,sys.argv[1],"--worker"],
              input=json.dumps({"id":"A","rule":"R1"}),text=True,timeout=5)
        task = json.loads(raw)
        print("ACCEPT A" if task == {"id":"A","state":"completed","rule":"R1"} else "HOLD mismatch")
    except (subprocess.SubprocessError, ValueError):
        print("HOLD unavailable")
