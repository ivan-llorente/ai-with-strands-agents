---
marp: true
paginate: true
---

# Why does an absent feed look healthy?

Limit the commands and files needed for an investigation.

<!-- Reopen the failed payments trial from 11. The report shows zero errors. The next shift wants to inspect the log without giving the agent the whole repository. Which observation would distinguish a real zero from a lost reading? -->

---

# Run fixed lookup

Strands Shell provides an in-process environment for commands. A bind maps a selected host directory into the virtual filesystem. Copy mode starts with a snapshot. A command returns standard output, errors and a status. An empty search result alone does not establish a healthy service.

<!-- Which binding mode protects the original files from edits in this exercise, and where does the exit status appear? -->

---

# Compare missing and zero

| Case | Observed result |
|---|---|
| 1 | display 0 expected unknown FAIL |
| 2 | display 0 expected 0 PASS |
| 3 | display 4.2 expected 4.2 PASS |

A failed search has no numeric observation. A recorded zero is valid evidence.

<!-- Mount only the supplied synthetic logs. Use a constant grep command selected by a fixed service list. Inspect the result, reproduce the faulty zero fallback and compare the correct value with the displayed one. -->

---

# Review the decision

If grep reports an execution error rather than no matches, how should monitoring distinguish the two?

[Read the official section](https://strandsagents.com/docs/user-guide/shell/quickstart/#programmatic-api)

<!-- This uses Strands Shell on a supported host. Read the log file first and predict each exit status. Inspect the original after running the command. Do not mount a home directory. If native bindings are unavailable, review the supplied log by hand and mark execution unverified. -->
