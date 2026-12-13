# Writing course material

Apply these principles to every lesson, lab, slide deck and instructor guide, in both languages.

1. **Learning goal.** Start with the transferable skill. If the example changed from checkout to inventory, would the goal still make sense?
2. **What you will learn.** Use observable verbs. Describe what learners will be able to explain, predict, implement or diagnose independently.
3. **Exercise outcome.** Separately state the concrete task, the artifact to produce and its role in the project.
4. **Completion checklist.** Match each objective to evidence learners can check. Include a changed input or scenario to test understanding beyond copying the example.

Use the [lesson template](instructor/lesson-template.md). In slides, put the skill before the demonstration. In labs, give learners a chance to predict before revealing the answer. In teaching notes, explain what a successful demonstration of understanding looks like.

## Give the work a purpose

Introduce each project through the team the learner joins, the recurring problem, who is affected and what the team wants to build. Keep each project understandable on its own.

Before a lesson’s objectives, explain which part of the project already works, what still gets in the way and why this lesson matters. A short paragraph may be enough. Keep dialogue only when it reveals a real decision or misunderstanding. Cut details that add reading time without helping someone understand the work. When reviewing context, leave the exercise, inputs, success criteria and solutions intact.

### Open each lesson with a team decision and an illustration

For every new or revised lesson, place a wide original illustration after the navigation and before the opening paragraph. Use the [monitoring handover](02-evidence/header.webp) as the visual reference. Aim for a 3:1 composition, pale mint background, navy ink outlines, teal accents, restrained amber highlights and subtle halftone shading. Show the problem the team faces. Keep labels short, verify every value against the exercise and check legibility on a phone. Keep the title in Markdown. Save the image alongside the lesson as `header.webp` and include meaningful alt text. Use Mermaid for technical flows that benefit from exact steps.

In Project 1, introduce each lesson through the Checkout Reliability team’s monitoring work. Name the previous result, the gap the team now faces and the decision the learner will help make. For the other projects, use their respective teams and products. Avoid repeating the team biography.

## Write for a first-time reader

- Open with a question the learner can answer by the end. Explain who needs the answer and what they will do with it.
- Use concrete nouns and active verbs. Name the person, program or service that makes each decision. Describe technical terms in plain English when they first matter.
- Give a source its everyday name before its identifier, such as “checkout metrics (M1)”. Keep exact identifiers in code, data and output. Use the name alone when the reader already knows the source.
- Show a small example before asking learners to generalize. Explain what changes when one input changes. Say which parts run locally, which are simulated and which require a live service.
- Read each objective and completion check without the lesson title. If it could fit an unrelated lesson, name the specific skill or evidence. Remove repeated instructions and sentences that merely announce the next heading.

## Teach the concept before showing the answer

- Open each lesson in the instructor’s voice. Connect the first new term to a previous result and ask learners to predict something they can observe.
- Link to the exact official guide beside the concept. Give a specific lookup task. Distinguish reading an API example from executing a paid request.
- Put each worked answer after the exercise in a closed HTML `details` block with a descriptive `summary`. Provide runnable solutions for both programming tracks when code changes are required. Check the expected output against the actual code.
- In the instructor guide, include a prompt to use aloud, a misconception to listen for and a follow-up question.

## Repeatable review

Read [the repository instructions](AGENTS.md) and [course authoring skill](.agents/skills/course-lesson/SKILL.md). Install **both** tracks from [setup](SETUP.md), activate the Python environment and run `python scripts/check_course.py --online` with Python 3.12 and Node.js 24. This runs the trusted local examples in the published lessons and checks linked sections. Review the content of each target manually. An existing anchor can still point to the wrong explanation.

## Publish teaching slides

Edit the Marp Markdown in the lesson or extra. For a new deck, add its path and
topic to `DECKS` in [the renderer](scripts/render_slides.py). Link the PDF from
the reading. The shared [print theme](scripts/slides.css) supports the course's
Markdown headings, paragraphs, code, links and tables. Use standalone `---`
separators and HTML comments for speaker cues. The PDF renderer skips
Marp directives and comments. Speaker cues remain public in the source files.

Run from the repository root in a separate authoring environment with Python 3.12,
Chromium and Liberation Sans and Mono installed. If Chromium is absent from PATH,
run `python -m playwright install chromium` after installing the dependencies.

```sh
python -m pip install markdown-it-py==4.3.0 playwright==1.62.0 pymupdf==1.26.6
python scripts/render_slides.py
```

Review the [gallery](slides/README.md), open the combined PDF, check the bookmarks
and inspect each page at presentation size. Commit the generated files under
`slides/` with the source changes.
