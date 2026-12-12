# 01 · Calculate the checkout error rate

[Previous · Incident brief](../00-welcome/README.md)

**Goal.** Reproduce the M1 measurement from your own computer, then change the input and predict the result.

A source file holds instructions. A runtime executes them. An editor lets you change the file, and a terminal lets you run it. The terminal has a current folder, so a correct command can fail if you run it from the wrong place.

## Get the course files

[Download the course ZIP](https://github.com/ivan-llorente/ai-with-strands-agents/archive/refs/heads/main.zip) and extract it. Open the extracted folder containing README.md and syllabus.md in an editor such as [VS Code](https://code.visualstudio.com/). Choose **Terminal → New Terminal**. Run `dir` on Windows or `ls` on macOS and Linux. Look for the numbered folders.

Run the commands below from this top-level folder. Choose one track.

## Python

Install [Python 3.12](https://www.python.org/downloads/) with pip and virtual environment support. Reopen the terminal after installation. A virtual environment gives the course its own interpreter path and installed packages.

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

## TypeScript

Install [Node.js 24 LTS](https://nodejs.org/en/download) with npm and reopen the terminal. Node runs these examples by stripping type annotations. It does not check the types during execution.

```bash
node --version
npm --version
node 01-first-program/report.ts
```

Open [report.ts](report.ts). The word `const` gives a value a name that cannot be reassigned. The annotation `: number` tells a type checker what belongs there. The method `toFixed(1)` displays one decimal place.

## Workshop

1. Check that the output reads `checkout | 4.2% | M1`. Explain what the three fields mean.
2. Change 42 to 20, save and run the same command. Does R1 require investigation at exactly 2%?
3. Try zero requests. Python raises a division error and JavaScript may display Infinity. Neither result tells the team how healthy checkout is.
4. Restore the original values and run again from a new terminal. If the file cannot be found, check the current folder and the filename extension.

**Exit check.** At 20 failures in 1,000 requests the rate is exactly 2%. R1 applies only above 2%. What should the program report when the denominator is zero?

[Next · Handle missing evidence](../02-evidence/README.md)
