from pathlib import Path
import sys

file = Path(".course-state") / "format-demo-python.txt"
file.parent.mkdir(parents=True, exist_ok=True)
if "--save" in sys.argv:
    file.write_text("bullets", encoding="utf-8")
if "--forget" in sys.argv:
    file.unlink(missing_ok=True)
print(file.read_text(encoding="utf-8") if file.exists() else "default")
