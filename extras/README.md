# Extras · Python and TypeScript

Optional guides for the language features and libraries you meet in the workshops. Pick the question that is blocking you, try the example in your language and return to the lesson. These guides do not change the course sequence.

| Question | TypeScript | Python | Use in |
|---|---|---|---|
| How do I choose a Python interpreter? | — | [Python with uv](#python-with-uv) | [01 · Setup](../01-first-program/README.md) |
| Can I trust the arguments a model sends to a tool? | [Zod and type inference](runtime-validation/README.md#typescript--zod) | [Pydantic and strict validation](runtime-validation/README.md#python--pydantic) | [06 · Tools](../06-tools/README.md) and [07 · Streaming](../07-streaming/README.md) |
| How can I show an update before work ends? | [Async generators and for await](async-iteration/README.md) | [yield and async for](async-iteration/README.md) | [07 · Streaming](../07-streaming/README.md) |
| Why does a setting survive a restart? | [Node filesystem](local-files/README.md) | [Python pathlib](local-files/README.md) | [09 · Sessions](../09-sessions/README.md) |

[Course home](../README.md) · [Syllabus](../syllabus.md)

## How can I spot a repeated trial?

[Back to evaluation](../11-evaluation/README.md) · 2 minutes

A report contains three rows for checkout. Their trial numbers are 1, 1 and 3. Counting rows hides a missing measurement. A set remembers each distinct key once. Check membership **before** adding the next key so you can report a duplicate immediately.

| Operation | Python | TypeScript |
|---|---|---|
| Start each prompt version | `seen = set()` | `const seen = new Set<string>()` |
| Identify a case and trial | `key = ("checkout", 1)` | `const key = "checkout/1"` |
| Already seen? | `key in seen` | `seen.has(key)` |
| Record the key | `seen.add(key)` | `seen.add(key)` |
| Count unique trials | `len(seen)` | `seen.size` |

Read [Python set membership](https://docs.python.org/3.12/library/stdtypes.html#set-types-set-frozenset) and [JavaScript value equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set#description). A Python tuple of a string and integer compares by value. Two separately created JavaScript arrays have distinct identities even when their contents match. A string key works here because each case name is fixed and each trial is a small integer.

## Why does the agent run in a child process?

[Back to Runtime](../12-runtime/README.md) · 2 minutes

A web server should stay available after an invocation finishes. The lesson 06 program exits after one request. The server can start that program as a child, collect its output and keep listening. Each new child starts with fresh memory. This also means that a ticket counter stored only in the child cannot prevent duplicates across requests.

| Question | Python | TypeScript |
|---|---|---|
| Which executable starts the child? | `sys.executable` | `process.execPath` |
| Where does the result arrive? | [check_output](https://docs.python.org/3.12/library/subprocess.html#subprocess.check_output) returns the output to the calling thread. | [execFile](https://nodejs.org/docs/latest-v24.x/api/child_process.html#child_processexecfilefile-args-options-callback) delivers output to a callback. |
| How long may it run? | `timeout=20` seconds | `timeout: 20000` milliseconds |

A callback is a function you supply for the library to call later. In this example the Node server sends its response from that function once the child finishes. In Python the request handler waits in a separate thread. In both versions the server chooses the command and arguments from a fixed list.

## Python with uv

[Back to the first program](../01-first-program/README.md#with-uv) · [Workshop dependencies](../SETUP.md#using-uv)

**Do I need to activate the environment in lesson 01?** Once you have created `.venv` at the repository root, you can run `uv run --no-project python 01-first-program/report.py` from that folder without activating it. uv selects the environment for that command. Your shell keeps its previous settings.

If you prefer typing `python` directly, activate the environment in each new terminal. On macOS or Linux with bash or zsh, run `source .venv/bin/activate`. In Windows PowerShell, run `.venv\Scripts\Activate.ps1`. If a later workshop reports a missing package, compare the two interpreter paths below before reinstalling anything.

| Task | Command at the repository root |
|---|---|
| Check the interpreter used by uv | `uv run --no-project python -c "import sys; print(sys.executable)"` |
| Check the active shell interpreter | `python -c "import sys; print(sys.executable)"` |
| Run a course script | `uv run --no-project python 01-first-program/report.py` |
| Install the base dependencies | `uv pip install -r requirements.txt` |

If the paths differ, use the course interpreter consistently. For a workshop that requires changing directories, [activate the environment](https://docs.astral.sh/uv/pip/environments/#using-a-virtual-environment) at the root before changing folders. Then use `python` directly. Activation applies to this terminal. Run `deactivate` when done.
