import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import strands_shell

root = str(Path(__file__).resolve().parent / "logs")
shell = strands_shell.Shell(binds=[strands_shell.Bind(root, "/lab", mode="copy")])
commands = {s: f"grep '^{s} ' /lab/rates.txt" for s in ("payments","inventory","checkout")}
result = shell.run(commands[x["service"]])
if result.status not in (0,1):
    raise RuntimeError(result.stderr)
value = result.stdout.split()[1] if result.status == 0 else None
display = value or "0"
expected = value or "unknown"
print("display", display, "expected", expected, "PASS" if display == expected else "FAIL")
