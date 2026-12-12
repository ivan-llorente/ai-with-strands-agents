# 01 · Read, modify and run your first program

[Previous · Incident brief](../00-welcome/README.md)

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

```mermaid
flowchart TD
    M["M1 · 42 errors in 1,000 requests"] --> C["Calculate 100 × errors / requests"]
    C --> R["Report 4.2%"]
    R --> Q{"Above 2% under R1?"}
    Q -->|Yes| I["Investigate"]
    Q -->|No| N["R1 does not require investigation"]
```

The script calculates and displays the percentage. You apply the rule. Only the original counts belong to M1. Treat changes to those counts as experiments.

## Before you start

A source file holds instructions. A runtime executes them. An editor lets you change the file, and a terminal lets you run it. The terminal has a current folder, so a correct command can fail if you run it from the wrong place.

## Get the course files

[Download the course ZIP](https://github.com/ivan-llorente/ai-with-strands-agents/archive/refs/heads/main.zip) and extract it. Open the extracted folder containing README.md and syllabus.md in an editor such as [VS Code](https://code.visualstudio.com/). Choose **Terminal → New Terminal**. Run `dir` on Windows or `ls` on macOS and Linux. Look for the numbered folders.

Run the commands below from this top-level folder. Choose one track.

### Option A · Python

Install [Python 3.12](https://www.python.org/downloads/) with pip and virtual environment support. Reopen the terminal after installation. A virtual environment gives the course its own interpreter path and installed packages.

Use the [Python virtual environment tutorial](https://docs.python.org/3.12/tutorial/venv.html) to find what the creation command puts in `.venv`. The commands below run the interpreter inside that folder directly, so you can skip activation.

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

Open [report.py](report.py). A variable gives a value a name. The expression inside braces computes a percentage. The format specifier `.1f` displays one decimal place.

In the [Python tutorial on numbers](https://docs.python.org/3.12/tutorial/introduction.html), find the division operator. Predict the result of `42 / 1000` before multiplying by 100.

### Option B · TypeScript

Install [Node.js 24 LTS](https://nodejs.org/en/download) with npm and reopen the terminal. Node runs these examples by stripping type annotations. It does not check the types during execution.

```bash
node --version
npm --version
node 01-first-program/report.ts
```

Open [report.ts](report.ts). The word `const` gives a value a name that cannot be reassigned. The annotation `: number` tells a type checker what belongs there. The method `toFixed(1)` displays one decimal place.

Compare [TypeScript’s everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) with [Node.js 24 type stripping](https://nodejs.org/docs/latest-v24.x/api/typescript.html). Identify the annotation that Node removes and the arithmetic that it actually executes.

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

<details>
<summary>Working solution · compare all four runs</summary>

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
