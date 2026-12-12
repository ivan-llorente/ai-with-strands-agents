# Resume the applied projects

[Course syllabus](../syllabus.md) · [Teaching guide](teaching-guide.md) · [Authoring checklist](../CONTRIBUTING.md)

Projects 2–4 assume learners can invoke a Strands agent, register a tool and interpret a trace. They have their own numbering. Keep the 00–50 incident sequence intact. Its Shell, Box, Stash and Factory sessions introduce the concepts. Project 3 applies them to software changes. Revisit overlap after piloting D1–D5.

| Track | Published | Next material to author | Evidence to keep |
|---|---|---|---|
| [C · Customer support](../projects/support-chat/README.md) | [C1 terminal prototype](../projects/support-chat/C1-retrieval/README.md), two solutions, policies, eight cases and [slides](../slides/C1-retrieval.pdf) | C2 · A web chat | Transcript, source excerpt, cancellation and session isolation checks |
| [D · Coding assistant](../projects/coding-assistant/README.md) | Project brief and D1–D25 plan only | D1 · A read-only CLI | Issue, reproduction plan, observed outputs and unchanged working tree |
| [E · Enterprise platform](../projects/enterprise-platform/README.md) | Design exercise and E1–E8 plan | E1 · Share a catalog | Resource owner, catalog visibility and a separate access decision |

**Suggested order.** Continue with C2. D1 can start immediately from a frozen C1 snapshot. Later improvements in chat retrieval should never remove the defect that the coding workshop uses.

## C2 · What does the customer see while waiting?

**Opening scene.** In C1, a shopper sees the whole response at once. In a browser they see a partial answer and press Stop before the source appears. Ask, “Which parts can the shopper still trust?”

**Learning goal.** Separate message delivery from evidence and completion. Students should be able to cancel a reply, inspect the exact source and show that two users cannot see one another’s messages.

**Build next.** Create `projects/support-chat/C2-web/`. Reuse C1’s policies and case IDs. Start with one shared browser interface and equivalent Python and TypeScript servers. Keep model credentials on the server. Use a deterministic local stream for the default exercise. Label the optional Bedrock path and its costs. Choose the transport when authoring and document how disconnects reach the server.

**Workshop checks.** Show Q1 with R2 expanded. Cancel a delayed response and label it incomplete. Start a new question and ensure late events cannot overwrite it. Open an independent browser session and demonstrate an empty transcript. Keep Q7 and Q8 visible as known limitations. Leave semantic retrieval for C4 and follow-up resolution for C5.

**Baseline.** C1 offline displays excerpts. Live mode invokes Strands with one passage and a fresh agent. The model path was checked with simulated responses. Actual Bedrock inference remains unverified. From the repository root, after [setup](../SETUP.md), run one of these commands in the indicated folder.

```bash
cd projects/support-chat/C1-retrieval
python solution.py
# Or use node solution.ts
```

Ask Q1, Q7 and Q8 from [cases.json](../projects/support-chat/cases.json), then enter `/quit`. Q1 selects R2. Q7 misses the paraphrase. Q8 selects a rule that covers unopened items only. These observations describe the baseline. The JSON states the desired customer outcomes.

## D1 · What can a coding assistant honestly claim?

**Opening scene.** A developer pastes the Q7 report into a terminal. The assistant immediately proposes a patch. Ask, “What did it inspect, and which claim would require running the code?”

**Learning goal.** Separate a reported symptom, a hypothesis and a reproducible observation. Students should be able to challenge an unsupported diagnosis before granting write access.

**Build next.** Create `projects/coding-assistant/D1-cli/`. Prepare a disposable copy of the C1 solutions and policies from course commit `73fd6c8`. Record the original revision and keep independent expectations outside the copy. Give the CLI the issue text and a supplied transcript. Have it propose a reproduction plan and label unknowns. Keep repository discovery for D2, file search for D3, proposed diffs for D4 and command execution for D5.

**Workshop checks.** Remove the transcript and verify that the agent stops claiming it reproduced the bug. Change the question to Q8 and ask whether the same fix would work. Confirm the snapshot is unchanged. No GitHub token, remote writes or cloud account are needed for the default exercise.

## E1 · Does finding a tool authorize a call?

**Opening scene.** Two teams see the internal runbook in a catalog. One team can read it. The other cannot. Ask which component should explain the difference. Use [the five requests](../projects/enterprise-platform/README.md#first-design-exercise--can-discovery-grant-access) before showing the worked example.

**Learning goal.** Separate catalog visibility, authentication, action permission and resource ownership. Require each pair to name the owner of the record and identify the first decision that can stop the call.

**Build next.** Create `projects/enterprise-platform/E1-catalog/`. Start with local synthetic catalog records, a shared request fixture and two clients. Have students demonstrate that changing a catalog description leaves access unchanged. Repeat with a different verified caller. Save the trace for E2. Make cross-account sharing an optional cloud extension with explicit costs and teardown.

**Scope.** Keep app-specific features in [their original tracks](../projects/coverage.md). E1–E8 cover decisions that span applications. A group can start E1 without implementing the other projects.

## Before publishing the next workshop

- Follow [the lesson template](lesson-template.md). Write the student material in English. Include the prior problem, transferable goal, skills, outcome, prediction, solo and paired paths, changed input, failure case and completion evidence.
- Check current official documentation at the exact sections used. Confirm language and platform support before promising equivalent APIs. Keep a shared contract where SDKs differ.
- Supply runnable Python and TypeScript solutions in closed details, Mermaid, instructor prompts and a Marp deck with its generated PDF. Keep reusable language topics in [Extras](../extras/README.md).
- Add the new case to [the course checker](../scripts/check_course.py), including its required workshop ID and reference file comparison. Register the deck in [the renderer](../scripts/render_slides.py). Run the offline examples and online link checks. Inspect the PDF and record which paid paths were tested.
- Update the project page, syllabus, gallery and this handoff. Preserve the distinction between shipped lessons and the roadmap.
