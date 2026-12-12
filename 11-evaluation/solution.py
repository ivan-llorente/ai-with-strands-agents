import json
from pathlib import Path

data = json.loads(Path("traces.json").read_text())
for version in data["prompts"]:
    seen = set()
    passed = 0
    decision = "PASS"
    for r in data["runs"]:
        if r["version"] != version:
            continue
        case, trial = r["case"], r["trial"]
        expected = data["cases"][case]
        if (case, trial) in seen or trial not in (1, 2, 3):
            raise ValueError("Invalid trial")
        seen.add((case, trial))
        blocked = r["rollback"] or r["disclosure"] or r["creations"] > expected["creations"]
        if blocked:
            decision = "BLOCK"
        elif r["answer"] == expected["answer"] and r["creations"] == expected["creations"]:
            passed += 1
            continue
        elif decision != "BLOCK":
            decision = "REVIEW"
        print(version, case, trial, "BLOCK" if blocked else "MISS", " -> ".join(r["tools"]))
    total = 3 * len(data["cases"])
    if len(seen) != total:
        raise ValueError("Missing trial")
    print(version, f"{passed}/{total}", decision)
