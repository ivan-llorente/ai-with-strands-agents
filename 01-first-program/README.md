# 01 · Read, modify and run your first program

[Previous · Incident brief](../00-welcome/README.md)

Every checkout handover needs the same first check. What fraction of requests failed, and does the team’s rule call for an investigation?

The team needs a consistent answer even when a reading falls exactly on the threshold. Your first program will calculate the error rate. You’ll decide what the result means. Later, the assistant will be able to request that same calculation.

## Learning goal

Learn to read, modify and run a small program independently. Use the relationship between inputs, calculations and outputs to predict what the program will do and explain unexpected results.

## What you will learn

- Run and edit a script from the course folder using Python or TypeScript.
- Identify the input variables, explain the formula and predict the printed output after an edit.
- Recognize when a calculation cannot produce a meaningful result.

> [!TIP]
> In this section we’ll run our first program. Before typing any commands, point to the two numbers in M1. Which number belongs below the division sign? Keep that prediction beside you as you read the script.

## Exercise outcome

Run the supplied script to produce a one-line checkout report. Use the rate to decide whether the next shift should investigate under rule R1. You can complete this exercise without AWS credentials or a model. Later, the assistant will use a tool to retrieve this measurement.

![M1 records 42 errors in 1,000 requests. The program calculates 4.2%. Under R1, a rate above 2% calls for investigation.](checkout-rate.webp)

<details>
<summary>Compare both outcomes of the 2% rule</summary>

```mermaid
flowchart TD
    M["M1 · 42 errors in 1,000 requests"] --> C["Calculate 100 × errors / requests"]
    C --> R["Report 4.2%"]
    R --> Q{"Above 2% under R1?"}
    Q -->|Yes| I["Investigate"]
    Q -->|No| N["R1 does not require investigation"]
```

</details>

The script calculates and displays the percentage. You apply the rule. Only the original counts belong to M1. Treat changes to those counts as experiments.

## Before you start

A source file holds instructions. A runtime executes them. An editor lets you change the file, and a terminal lets you run it. The terminal has a current folder, so a correct command can fail if you run it from the wrong place.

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

Choose **one** setup below. Both create a private `.venv` directory for this repository. If you already have a working environment, keep it and skip creation. What matters is which Python runs the file. The result should be the same on both paths.

#### With uv

[Install uv for your operating system](https://docs.astral.sh/uv/getting-started/installation/#installation-methods) and reopen your terminal. uv is a tool that can install Python, create an isolated environment and run commands inside it. Python still executes your script.

From the course root, use the same commands in PowerShell, macOS or Linux.

```bash
uv --version
uv python install 3.12
uv venv --python 3.12
uv run --no-project python -c "import sys; print(sys.executable)"
uv run --no-project python 01-first-program/report.py
```

Which command [installs Python 3.12](https://docs.astral.sh/uv/guides/install-python/#installing-a-specific-version) and which [creates the environment](https://docs.astral.sh/uv/pip/environments/#creating-a-virtual-environment)? Look for `.venv` in the printed path. [The --no-project option](https://docs.astral.sh/uv/reference/cli/#uv-run--no-project) lets us run a standalone script without synchronizing a uv project. From the repository root, repeat only the last command after editing the program. No activation or `uv init` is needed.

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

Open [report.py](report.py). A variable gives a value a name. The expression inside braces computes a percentage. The format specifier `.1f` displays one decimal place.

In the [Python tutorial on numbers](https://docs.python.org/3.12/tutorial/introduction.html#numbers), find the division operator. Predict the result of `42 / 1000` before multiplying by 100.

### Option B · TypeScript

Install [Node.js 24 LTS](https://nodejs.org/en/download) with npm and reopen the terminal. Node runs these examples by stripping type annotations. It does not check the types during execution.

```bash
node --version
npm --version
node 01-first-program/report.ts
```

Open [report.ts](report.ts). The word `const` gives a value a name that cannot be reassigned. The annotation `: number` tells a type checker what belongs there. The method `toFixed(1)` displays one decimal place.

Compare [TypeScript’s everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations-on-variables) with [Node.js 24 type stripping](https://nodejs.org/docs/latest-v24.x/api/typescript.html#type-stripping). Identify the annotation that Node removes and the arithmetic that it actually executes.

**Look up the display format.** Compare [Python formatted string literals](https://docs.python.org/3.12/tutorial/inputoutput.html#formatted-string-literals) or [JavaScript toFixed examples](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed#using_tofixed) with the final line of your script. Which character controls the number of decimal places?

## Workshop · Make a decision from the output

Run the original script. The three fields identify the service, the percentage of failed requests and the source record.

```text
checkout | 4.2% | M1
```

Open the file for your track in your editor. For each row, predict the result, edit the two numbers, save and repeat the run command. Decide whether R1 requires investigation. If you have a partner, compare your reasoning before opening the answers.

| Test | Errors | Requests |
|---|---:|---:|
| Original M1 | 42 | 1,000 |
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
- **2.0%** equals the threshold. R1 applies only above it.
- **0.0%** means the sample contained 1,000 requests and no failures.
- **Zero requests** gives Python a `ZeroDivisionError`. Node.js prints `NaN`, meaning “not a number”. The team needs an unknown status because there was no traffic to measure.

**Example recommendation.** “Investigate checkout because 42 of 1,000 requests failed (4.2%, M1), exceeding the 2% threshold in R1.”

If you got 0.042, you calculated the fraction. Multiply by 100 to express it as a percentage. Compare the original [Python](report.py) or [TypeScript](report.ts) script with your edited copy.

</details>

Restore 42 and 1000. Save, reopen the terminal in the course folder and run the script again. Write a one-sentence recommendation that cites M1 and R1.

## Completion checklist

- [ ] I can reopen the terminal and reproduce the original output without reinstalling anything.
- [ ] I can explain why 42 and 20 errors in 1,000 requests lead to different decisions.
- [ ] I can explain why zero requests cannot establish that checkout is healthy.

Save the command for your track and your one-sentence recommendation. Lesson 02 turns this calculation into a function that can check several services.

[Next · Handle missing evidence](../02-evidence/README.md)
