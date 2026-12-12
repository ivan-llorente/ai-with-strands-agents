# Why does a setting survive a restart?

[Extras](../README.md) · 5 minutes · [Slides](../../slides/local-files.pdf)

Close a terminal and a variable disappears. Open the assistant tomorrow and it still uses bullet points. Where did the setting live while the program was closed?

## Learning goal

Learn to distinguish process memory from a value persisted in a local file.

## What you will learn

- Locate the working directory used for relative paths.
- Save, read and remove one setting across independent processes.

## Exercise outcome

Run a tiny preference store in Python 3.12 or Node 24. No dependencies or network access are needed. Use a course copy and the supplied fictional setting only.

```mermaid
flowchart LR
    A["First process"] -->|write| F["Preference file"]
    F -->|read| B["Next process"]
    C["Forget setting"] -->|remove| F
```

All commands start in the repository root. A relative path begins at the working directory. Running from a different directory can make a saved preference appear to be missing.

- Python · Follow [mkdir](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.mkdir), [write_text](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.write_text), [read_text](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.read_text) and [unlink](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.unlink). What does missing_ok do?
- TypeScript · Compare [mkdirSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsmkdirsyncpath-options), [writeFileSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fswritefilesyncfile-data-options), [readFileSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfilesyncpath-options) and [rmSync](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrmsyncpath-options). What happens with force when the file is absent?

## Workshop

Run `python extras/local-files/solution.py` or `node extras/local-files/solution.ts` four times. First append `--save`, then use no flag, then `--forget`, then `--forget` again. Predict the output on paper or take turns predicting with a partner. The final command leaves no demo file.

<details>
<summary>Working solution · TypeScript</summary>

Run `node extras/local-files/solution.ts --save` from the repository root.

```typescript
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"

const file = ".course-state/format-demo-typescript.txt"
mkdirSync(".course-state", { recursive: true })
if (process.argv.includes("--save")) writeFileSync(file, "bullets")
if (process.argv.includes("--forget")) rmSync(file, { force: true })
console.log(existsSync(file) ? readFileSync(file, "utf8") : "default")
```

</details>

<details>
<summary>Working solution · Python</summary>

Run `python extras/local-files/solution.py --save` from the repository root.

```python
from pathlib import Path
import sys

file = Path(".course-state") / "format-demo-python.txt"
file.parent.mkdir(parents=True, exist_ok=True)
if "--save" in sys.argv:
    file.write_text("bullets", encoding="utf-8")
if "--forget" in sys.argv:
    file.unlink(missing_ok=True)
print(file.read_text(encoding="utf-8") if file.exists() else "default")
```

</details>

<details>
<summary>Expected output and explanation</summary>

The four lines are bullets, bullets, default and default. The second launch finds a file even though the first process has exited. The final deletion tolerates an absent file.

</details>

## Completion checklist

- [ ] I can locate the file and explain why the launch folder matters.
- [ ] I can change the stored value without touching a conversation.

[Back to lesson 09](../../09-sessions/README.md). Which additional key would keep Bea from reading Alex’s format in this shared example?
