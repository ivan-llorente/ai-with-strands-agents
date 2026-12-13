---
marp: true
paginate: true
---

# How much of the project should the agent see?

Define the resources a coding agent may use.

<!-- We reproduced the bug with two log lines. The coding assistant now asks to explore the entire working directory. Should a debugging task also expose a private synthetic note? -->

---

# Check isolation decision

Box applies operating-system isolation around a process. A profile describes its environment. A policy constrains operations such as file reads and network access. A denial must be verified with the decision log and a known existing test file. A missing file by itself proves little.

<!-- Which part of the decision log identifies a rejected operation, and what is the policy’s scope? -->

---

# Compare with allowlist

| Case | Observed result |
|---|---|
| 1 | PASS allow |
| 2 | PASS deny |
| 3 | BLOCK allow |

A denial can be a passing test when the requested file is private.

<!-- Inspect the simulated decisions against an explicit allowlist. Accept a public log read and require denial of a private read. A successful private read is a failed test. Treat an absent decision as inconclusive. -->

---

# Review the decision

Could an allowed write still introduce a defective patch even when the sandbox behaved correctly?

[Read the official section](https://strandsagents.com/docs/user-guide/box/how-box-works/#the-box)

<!-- On a supported Linux or Apple Silicon training host use the Box policy guide with its disposable sample. Limit access to the project copy. Create synthetic public and private files, confirm existence outside the box and compare read outcomes inside. Save the denial reason and discard the copy. Our checker audits evidence only and creates no sandbox. -->
