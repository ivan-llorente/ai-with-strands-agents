---
marp: true
paginate: true
---

# Which files belong in this answer?

Select evidence on demand from a file-based workspace.

<!-- The recovered conversation points to a note and a runbook. Loading every file into the prompt would also include retired rules and someone else’s notes. How can we bring in just two passages? -->

---

# Verify scope and version

Stash presents selected sources as files in a mounted workspace. A mount gives paths to sources and results. An agent can read particular files as needed. Limit the workspace to one tenant, keep provenance with each excerpt and check whether the selected version is still active.

<!-- Which directory describes the sources, and how is a local mount configured? -->

---

# Read current evidence

| Case | Observed result |
|---|---|
| 1 | R1.txt investigate alex.txt M1 |
| 2 | DENIED |
| 3 | STALE |

A reachable file can still be stale or owned by another user.

<!-- Read only the fixed active rule and the verified actor’s note from the supplied directory. Show paths and contents. Refuse an unrecognized actor or retired rule before reading. -->

---

# Review the decision

If two users can list the same mount, does filtering a generated answer provide adequate isolation?

[Read the official section](https://strandsagents.com/docs/user-guide/stash/overview/#what-the-agent-sees)

<!-- Use the Stash local quick start on a supported host. Create a disposable mount with synthetic notes, attach one agent and list its source descriptions. Save and retrieve one note. Detach and remove the training mount following the guide. The local exercise uses ordinary files to rehearse path selection without a daemon. -->
