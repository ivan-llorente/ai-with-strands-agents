---
name: course-lesson
description: Create or review English Strands Agents and AgentCore course lessons, labs, slides, reference implementations and instructor material. Use for any course content change, including revisions to existing lessons.
---

# Teach one engineering decision at a time

1. Read the adjacent lessons, syllabus, CONTRIBUTING.md and instructor/lesson-template.md. List what a learner already knows. Define every new prerequisite before its first use.
2. Begin each new or revised lesson with an original illustrated header and a short introduction grounded in the fictional team’s work. Follow the visual reference and placement in CONTRIBUTING.md. In Project 1, connect the learner’s next task to the Checkout Reliability team’s monitoring and shift handover. Open in an instructor’s voice. Before the objectives, show a concrete situation from the prior lesson, the visible limitation and its consequence for the end user. Let learners see the problem before introducing the mechanism. Demonstrate before and after with the same input. Teach one change at a time and explain why it becomes necessary. Connect the prior result to a question. State a transferable learning goal, observable skills, the distinct deliverable and how learners will demonstrate each skill.
3. For each new concept and each API needed by the exercise, find the relevant official heading or symbol. Open the source, verify the fragment and read the passage. Pair the link with a lookup question beside the task. If the source lacks a dedicated anchor, link the closest stable section and name the exact entry. Avoid homepages as teaching references. Verify both language tracks.
4. Illustrate flows with GitHub Mermaid. For a new abstraction or easily confused terms, add a short linked Marp deck with a worked example, an audience prediction, a misconception and a transfer question. Provide speaker cues in comments and official sources. Separate SDK behavior, teaching simulations and managed AWS services.
5. Give a solo and paired path. Ask for a prediction, a changed input, a failure case and a debrief. Include setup, paths, versions, costs, safe cleanup and a bridge to the next lesson. Update instructor notes, navigation and syllabus when affected.
6. In each coding exercise, put two closed details blocks after the attempt. Use the exact summaries “Working solution · Python” and “Working solution · TypeScript”. Each contains a complete runnable file, imports, file location, input and run command. Supply fixtures and keep starter files intact. Put expected output and explanations in a separate block. Use “Worked example” for theory.
7. Extend scripts/check_course.py with meaningful assertions for new exercises. Run it locally and with --online. Review anchor relevance manually, parse Mermaid and render slides. Test the actual Markdown code on both runtimes, including edge cases. Keep paid or credentialed exercises separate from offline checks. Report what you could and could not verify.

## Optional language guides

When introducing a new Python or TypeScript library, pattern or language feature, check extras/README.md. Reuse an existing guide or create a short guide under extras/<topic>/ when the concept needs background beyond the lesson. Link it where learners first encounter the concept and include a link back. Keep the main exercise self-contained. Index both tracks by concept, share the incident scenario when useful and avoid suggesting that similar APIs behave identically. Apply the same documentation, solutions, visual and test requirements to extras.
