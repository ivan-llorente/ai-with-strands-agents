# Course authoring instructions

For work on lessons, labs, slides, examples or the syllabus, read and apply [.agents/skills/course-lesson/SKILL.md](.agents/skills/course-lesson/SKILL.md) before editing. Follow it directly even if skill discovery is unavailable. Use CONTRIBUTING.md and instructor/lesson-template.md as companion resources.

Write course material in English for engineers learning GenAI from scratch. Assume readers have never seen the authoring conversation. Preserve the incident story, Python and TypeScript tracks, and independent reading followed by collaborative practice.

Separate transferable learning goals, measurable skills, the exercise deliverable and completion evidence. Teach new concepts before use. Link to verified official sections at the point of need. Include proactive visual explanations and complete runnable solutions hidden in Markdown. Never label expected output alone as a working solution.

Run `python scripts/check_course.py` from the repository root. Add `--online` to validate referenced documentation sections. Report failures and untested paths accurately. Confirm publication scope from the current user instructions.

When introducing Python or TypeScript concepts, follow the optional language guide rules in the skill. Maintain [Extras](extras/README.md) and link relevant guides at first use.

When changing a Marp deck, rebuild and inspect the PDFs and gallery as described in CONTRIBUTING.md. Publish them together with the source.

Keep the four projects independently teachable. Number incident lessons 00–50, support workshops C1–C9, coding workshops D1–D25 and enterprise platform workshops E1–E8. Consult the [capability map](projects/coverage.md) before adding a topic. Distinguish planned extensions, classroom simulations and tested cloud labs. Read [the applied project handoff](instructor/applied-projects.md) before continuing C, D or E. Use a frozen disposable chatbot copy for D and preserve the original C1 behavior. For the support track, preserve the shared customer cases and distinguish offline retrieval, live generation and planned architecture experiments. Update both language tracks and the instructor guide together.

Keep [the complete course roadmap](COURSE-ROADMAP.md) synchronized with the four project plans. When adding, renaming or publishing a session, update its row, destination and totals. Count orientation 00 separately.
