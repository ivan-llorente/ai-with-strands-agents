# Writing course material

Apply these principles to every lesson, lab, slide deck and instructor guide, in both languages.

1. **Learning goal.** Start with the transferable skill. If the example changed from checkout to inventory, would the goal still make sense?
2. **What you will learn.** Use observable verbs. Describe what learners will be able to explain, predict, implement or diagnose independently.
3. **Exercise outcome.** Separately state the concrete task, the artifact to produce and its role in the project.
4. **Completion checklist.** Match each objective to evidence learners can check. Include a changed input or scenario to test understanding beyond copying the example.

Use the [lesson template](instructor/lesson-template.md). In slides, put the skill before the demonstration. In labs, give learners a chance to predict before revealing the answer. In teaching notes, explain what a successful demonstration of understanding looks like.

## Teach the concept before showing the answer

- Open each lesson in the instructor’s voice. Connect the first new term to a previous result and ask learners to predict something they can observe.
- Link to the exact official guide beside the concept. Give a specific lookup task. Distinguish reading an API example from executing a paid request.
- Put each worked answer after the exercise in a closed HTML `details` block with a descriptive `summary`. Provide runnable solutions for both programming tracks when code changes are required. Check the expected output against the actual code.
- In the instructor guide, include a prompt to use aloud, a misconception to listen for and a follow-up question.

## Repeatable review

Read [the repository instructions](AGENTS.md) and [course authoring skill](.agents/skills/course-lesson/SKILL.md). Install **both** tracks from [setup](SETUP.md), activate the Python environment and run `python scripts/check_course.py --online` with Python 3.12 and Node.js 24. This runs the trusted local examples in the published lessons and checks linked sections. Review the content of each target manually. An existing anchor can still point to the wrong explanation.
