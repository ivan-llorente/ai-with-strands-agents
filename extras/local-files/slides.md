---
marp: true
paginate: true
---

# What survives process exit?

A user chooses bullets, closes the app and returns tomorrow.

Predict what the next process can recover from a variable and from a file.

<!-- Ask where the value lives while no process is running. -->

---

# Save once, read twice

The first run writes bullets. The next reads it. Forgetting the setting restores the default.

[Python file removal](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.unlink) · [Node file removal](https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrmsyncpath-options)

Which part of the filename should change when two people share the machine?

<!-- A single file persists but mixes users. Introduce actor scope in lesson 09. -->
