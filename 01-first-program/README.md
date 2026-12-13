# 01 · Read, modify and run your first program

[Previous · Incident brief](../00-welcome/README.md)

**Should the next shift investigate checkout?** The checkout metrics (M1) show that 42 of the last 1,000 requests failed. The checkout runbook (R1) is the team’s guide for handling incidents. It says to investigate when **more than 2%** of requests fail.

You’ll use Python or TypeScript to calculate the percentage. You’ll then apply the rule yourself and write one sentence for the next shift.

## Learning goal

Learn to write and test a small program that calculates a percentage. Use the result to decide whether to investigate, and recognize when there’s too little information to decide.

## Why this belongs in an AI assistant

When someone asks the assistant “How often is checkout failing?”, you want an answer you can verify. Put the formula in code so the same counts always give the same result.

- **Today** you’ll run that calculation and test its limits.
- **[Lesson 02](../02-evidence/README.md)** turns it into a function that checks the inputs before dividing.
- **[Lesson 06](../06-tools/README.md)** lets a Strands agent request the rate through a tool. The model chooses when to ask. The tool does the arithmetic.

## What you will learn

- Run a script, change its inputs and predict how the result will change.
- Explain why you divide failures by the total number of requests.
- Distinguish a rate above the threshold, a rate exactly at it and a rate you cannot calculate.

## Exercise outcome

Test the supplied script with four pairs of numbers. Then write your own version from memory and give the next shift a one-sentence recommendation. Cite the measurement and the rule you used. Everything runs locally without AWS or a model.

## How to read the calculation

The **error rate** is the percentage of all requests that failed. Divide the number of failures by the total number of requests, then multiply by 100.

`42 / 1000 = 0.042`. That means 4.2 failures per 100 requests on average. The calculation gives you **4.2%**. The rule tells you to **investigate**. Neither tells you what caused the failures.

![Checkout metrics (M1) show 42 errors in 1,000 requests. The program calculates 4.2%. Under the runbook (R1), a rate above 2% calls for investigation.](checkout-rate.webp)

<details>
<summary>Compare both outcomes of the 2% rule</summary>

```mermaid
flowchart TD
    M["Checkout metrics (M1) · 42 errors in 1,000 requests"] --> C["Calculate 100 × errors / requests"]
    C --> R["Report 4.2%"]
    R --> Q{"Above the 2% threshold in the runbook (R1)?"}
    Q -->|Yes| I["Investigate"]
    Q -->|No| N["The rule does not require an investigation"]
```

</details>

> [!TIP]
> Keep the total at 1,000 and change the error count to 20. Would the team still have to investigate? Decide before you run the program.

## Before you start

Choose one language. You’ll **edit** a file in a code editor, **run** it from a terminal and **read** the result in that terminal. Python or Node.js executes the instructions in the file. The terminal displays the result so you can check your prediction.

## Clone the course repository

We assume you have a GitHub account. We will use Git to make a local working copy of the course. Open a terminal in the folder where you keep your projects. Run `git --version`. If the command is missing, [install Git](https://git-scm.com/downloads) and reopen your terminal.

Read [what git clone creates](https://git-scm.com/docs/git-clone#_description). Which directory will contain your local copy? Run these commands once. If you already cloned [the course repository](https://github.com/ivan-llorente/ai-with-strands-agents), open that copy instead.

```bash
git clone https://github.com/ivan-llorente/ai-with-strands-agents.git
cd ai-with-strands-agents
git status
```

Open this folder in your editor. In VS Code, choose **Terminal → New Terminal** and follow [Run your first command in the terminal](https://code.visualstudio.com/docs/terminal/getting-started#_run-your-first-command-in-the-terminal). Type `dir` on Windows or `ls` on macOS and Linux. You should see `README.md`, `syllabus.md` and `01-first-program` together. If you only see the scripts, move up one level with `cd ..`.

Run the commands below from this top-level folder. Choose one track.

### Option A · Python

A virtual environment keeps this course’s Python packages separate from other projects. This script uses only Python’s built-in features. We’ll create the environment now so it’s ready when the first package is needed.

Choose **uv** or **the standard library**. Both create a folder called `.venv`. If it already exists, skip the creation commands and use the run command for your setup.

#### With uv

[Install uv for your operating system](https://docs.astral.sh/uv/getting-started/installation/#installation-methods) and reopen your terminal. uv is a tool that can install Python, create an isolated environment and run commands inside it. Python still executes your script.

From the course root, run these commands in PowerShell, macOS or Linux. **You can skip activation** because `uv run` selects the environment for this command. To use `python` directly instead, [activate it in your terminal](../extras/README.md#python-with-uv).

```bash
uv --version
uv python install 3.12
uv venv --python 3.12
uv run --no-project python -c "import sys; print(sys.executable)"
uv run --no-project python 01-first-program/report.py
```

Which command [installs Python 3.12](https://docs.astral.sh/uv/guides/install-python/#installing-a-specific-version) and which [creates the environment](https://docs.astral.sh/uv/pip/environments/#creating-a-virtual-environment)? Look for `.venv` in the printed path. [The --no-project option](https://docs.astral.sh/uv/reference/cli/#uv-run--no-project) lets us run a standalone script without synchronizing a uv project. From the repository root, repeat only the last command after editing the program.

In later lessons, see [installing course packages with uv](../SETUP.md#using-uv). The [uv quick reference](../extras/README.md#python-with-uv) covers changes of directory and interpreter checks.

#### With the standard library

Install [Python 3.12](https://www.python.org/downloads/) with pip and virtual environment support. Reopen the terminal after installation. A virtual environment gives the course its own interpreter path and installed packages.

Use the [Python virtual environment tutorial](https://docs.python.org/3.12/tutorial/venv.html#creating-virtual-environments) to find what the creation command puts in `.venv`. The commands below run the interpreter inside that folder directly, so you can skip activation.

Windows PowerShell

```powershell
py -3.12 --version
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe 01-first-program\report.py
```

macOS or Linux

```bash
python3.12 --version
python3.12 -m venv .venv
.venv/bin/python 01-first-program/report.py
```

#### Read the program on either Python path

Open [report.py](report.py). Read the two lines in order.

1. `errors, requests = 42, 1000` gives names to the two counts. These names are **variables**. Changing the values lets you test another reading without changing the formula.
2. Inside the braces, `100 * errors / requests` calculates the percentage. The `:.1f` displays one decimal place. `print` sends the finished line to the terminal.

In the [Python tutorial on numbers](https://docs.python.org/3.12/tutorial/introduction.html#numbers), find the division operator. Predict the result of `42 / 1000` before multiplying by 100.

### Option B · TypeScript

Install [Node.js 24 LTS](https://nodejs.org/en/download) with npm and reopen the terminal. Node runs these examples by stripping type annotations. It does not check the types during execution.

```bash
node --version
npm --version
node 01-first-program/report.ts
```

Open [report.ts](report.ts). Read the three lines in order.

1. `const errors: number = 42` names the failure count. The `: number` annotation tells a type checker what kind of value belongs here.
2. `const requests: number = 1000` names the total. `const` prevents reassignment during a run. You can edit either value before the next run.
3. `100 * errors / requests` calculates the percentage. `toFixed(1)` displays one decimal place. `console.log` sends the finished line to the terminal.

Compare [TypeScript’s everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations-on-variables) with [Node.js 24 type stripping](https://nodejs.org/docs/latest-v24.x/api/typescript.html#type-stripping). Identify the annotation that Node removes and the arithmetic that it actually executes.

**Look up the display format.** Compare [Python formatted string literals](https://docs.python.org/3.12/tutorial/inputoutput.html#formatted-string-literals) or [JavaScript toFixed examples](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed#using_tofixed) with the final line of your script. Which character controls the number of decimal places?

## Workshop · Make a decision from the output

Run the original script. Read the three fields from left to right. The service is checkout, its error rate is 4.2%, and the source is the checkout metrics (M1).

```text
checkout | 4.2% | M1
```

Only the first row is the incident record. The other rows are experiments. The script always prints the source label `M1` because that label is fixed in the code.

For each row, predict the percentage, edit the counts, save the file and rerun it. Compare your prediction with the output. Choose **investigate**, **threshold not exceeded** or **insufficient data**. If you have a partner, compare decisions before opening the answers.

| Test | Errors | Requests |
|---|---:|---:|
| Checkout metrics (M1) | 42 | 1,000 |
| Exactly at the threshold | 20 | 1,000 |
| No failures | 0 | 1,000 |
| No traffic | 0 | 0 |

**Try it from memory.** Close the supplied script. Write a new file in the same folder that stores the original counts, calculates the percentage and prints the service, rate and source. Compare your calculation before looking at the solution.

If the final test surprised you, check [Python ZeroDivisionError](https://docs.python.org/3.12/library/exceptions.html#ZeroDivisionError) or [JavaScript division with numbers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division#division_using_numbers).

<details>
<summary>Working solution · Python</summary>

Save as `solution.py` in `01-first-program` and run `../.venv/bin/python solution.py` on macOS or Linux, or `..\.venv\Scripts\python.exe solution.py` in Windows PowerShell, from that folder. Keep the original file for comparison.

```python
errors, requests = 42, 1000
print(f"checkout | {100 * errors / requests:.1f}% | M1")
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

Save as `solution.ts` in `01-first-program` and run `node solution.ts` from that folder. Keep the original file for comparison.

```typescript
const errors: number = 42
const requests: number = 1000
console.log(`checkout | ${(100 * errors / requests).toFixed(1)}% | M1`)
```

</details>

<details>
<summary>Expected output · compare all four runs</summary>

- **4.2%** exceeds 2%. Investigate. The number alone cannot establish the cause.
- **2.0%** equals the threshold. The runbook (R1) requires investigation only above 2%.
- **0.0%** means the sample contained 1,000 requests and no failures.
- **Zero requests** gives Python a `ZeroDivisionError`. Node.js prints `NaN`, meaning “not a number”. The team needs an unknown status because there was no traffic to measure.

**Example recommendation.** “The checkout metrics (M1) show that 4.2% of requests failed, so we should investigate under the runbook’s 2% rule (R1).”

If you got 0.042, you calculated the fraction. Multiply by 100 to express it as a percentage. Compare the original [Python](report.py) or [TypeScript](report.ts) script with your edited copy.

</details>

Restore the original counts, save the file and rerun it from a new terminal at the course root. Write your recommendation using the measured rate, the rule and the action it calls for.

## Completion checklist

- [ ] I can run my own script and explain how 42 failures in 1,000 requests become 4.2%.
- [ ] I can explain why 42 and 20 errors in 1,000 requests lead to different decisions.
- [ ] I can explain why zero requests cannot establish that checkout is healthy.

Keep your run command and recommendation. In lesson 02, you’ll make the program handle the zero-requests case before it tries to divide.

[Next · Handle missing evidence](../02-evidence/README.md)
