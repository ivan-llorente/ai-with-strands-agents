"""Check the course from its root. Only run reviewed Markdown examples."""
import argparse
import concurrent.futures
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit
from urllib.request import Request, urlopen


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_url(item):
    url, fragments = item
    request = Request(url, headers={
        "User-Agent": "CourseLinkChecker/1.0 (+https://github.com/ivan-llorente/ai-with-strands-agents)"
    })
    with urlopen(request, timeout=25) as response:
        html = response.read().decode("utf-8", "replace")
    ids = set(re.findall(r"""\bid=["']([^"']+)["']""", html))
    require(fragments <= ids, f"{url} missing {fragments - ids}")


def test(path, language, code):
    with tempfile.TemporaryDirectory(dir=Path.cwd()) as tmp:
        folder = Path(tmp)
        exe, suffix = (sys.executable, "py") if language == "python" else ("node", "ts")
        file = folder / ("solution." + suffix)
        file.write_text(code, encoding="utf-8")

        def run(*args, answer=""):
            return subprocess.check_output(
                [exe, file.name, *args], cwd=folder, text=True, input=answer, timeout=30
            ).strip()

        lesson = path.parent.name[:2]
        if path.parent.name == "local-files":
            values = [run("--save"), run(), run("--forget"), run("--forget")]
            require(values == ["bullets", "bullets", "default", "default"], values)
        elif path.parent.name == "async-iteration":
            require(run().splitlines() == ["Checking", "Reading received"], file)
            short = code.replace('yield "Reading received"', '')
            file.write_text(short, encoding="utf-8")
            require(run() == "Checking", file)
        elif path.parent.name == "runtime-validation":
            extra = "extra" if language == "python" else "object"
            expected = ["FOUND", "INVALID minutes", "INVALID minutes",
                        "INVALID " + extra, "UNKNOWN"]
            require(run().splitlines() == expected, path)
            key = '"minutes": 5' if language == "python" else "minutes: 5"
            for value, verdict in [(60, "FOUND"), (61, "INVALID minutes"),
                                   (1.5, "INVALID minutes")]:
                changed = code.replace(key, key[:-1] + str(value), 1)
                file.write_text(changed, encoding="utf-8")
                require(run().splitlines()[0] == verdict, value)
        elif lesson == "01":
            require(run() == "checkout | 4.2% | M1", file)
            file.write_text(code.replace("42", "20"), encoding="utf-8")
            require(run() == "checkout | 2.0% | M1", file)
        elif lesson == "02":
            records = json.loads((path.parent / "metrics.json").read_text())
            for errors, requests, rate in [(42, 1000, "4.2%"), (0, 1000, "0.0%"),
                                           (0, 0, "unknown"), (11, 10, "unknown"),
                                           (None, 1000, "unknown")]:
                records[0].update(errors=errors, requests=requests)
                if errors is None:
                    del records[0]["errors"]
                (folder / "metrics.json").write_text(json.dumps(records))
                lines = run().splitlines()
                require(lines[0].startswith("checkout " + rate) and
                        lines[1].startswith("payments unknown"), lines)
        elif lesson == "03":
            require("RESULT 4.2% (M1)" in run(), file)
            missing = run("--missing")
            require(missing.count("REQUEST deployments") == 1 and
                    "ANSWER Health unknown" in missing, missing)
            require(run("--missing", "--limit").splitlines() == [
                "REQUEST metrics", "RESULT unknown", "REQUEST deployments",
                "STOP tool budget reached"], file)
        elif lesson == "05":
            require(run().endswith("ACCEPT"), file)
            require(run("--omit").endswith("REJECT"), file)
            for bad in ["9.9% errors", "4.2% errors (altered)"]:
                file.write_text(code.replace('"M1":"4.2% errors"', f'"M1":"{bad}"'), encoding="utf-8")
                require(run().endswith("REJECT"), bad)
        elif lesson == "06":
            normal = run()
            require("RESULT metrics 4.2% M1" in normal and
                    "RESULT deployments 08:55 UTC D1" in normal, normal)
            unknown = run("--unknown")
            require(unknown.count("unknown") == 2 and "D1" not in unknown, unknown)
            limited = run("--limit")
            require("RESULT metrics" in limited and "RESULT deployments" not in limited
                    and "STOP limit" in limited, limited)
        elif lesson == "07":
            require(run("--final-only") == "VERIFIED 4.2% M1", file)
            for flag, reads, timeouts, last in [
                ([], 1, 0, "VERIFIED 4.2% M1"),
                (["--retry"], 2, 1, "VERIFIED 4.2% M1"),
                (["--timeout"], 2, 2, "UNKNOWN metrics unavailable"),
                (["--cancel"], 1, 0, "CANCELLED"),
            ]:
                trace = run(*flag)
                require(trace.endswith(last) and trace.count("READ ") == reads
                        and trace.count("TIMEOUT ") == timeouts, trace)
                if flag != ["--cancel"]:
                    chunks = [line for line in trace.splitlines() if line.startswith("DRAFT ")]
                    require(chunks == ["DRAFT Checkout", "DRAFT lookup", "DRAFT finished."], trace)
                    require(trace.index("READ 1") < trace.index("DRAFT") < trace.index("STOP"), trace)
                if last.startswith("VERIFIED"):
                    require("DRAFT" in trace, trace)
                else:
                    require("VERIFIED" not in trace, trace)
        elif lesson == "08":
            normal = run()
            require("lookup" in normal and "R1 | Above 2%" in normal and
                    "M1 | checkout 4.2%" in normal and "R0" not in normal, normal)
            require("HOLD" in run("--missing"), "unknown service")
            file.write_text(code.replace('"retired"', '"active"'), encoding="utf-8")
            require("HOLD" in run(), "conflicting versions")
        elif lesson == "09":
            require("SAVED alex-a" in run("--save"), file)
            require("PRIOR M1 4.2% | R1 investigate" in run(), file)
            require("FORMAT bullets\nPRIOR empty" in run("--b"), file)
            for args in [("--bea",), ("--bea", "--b")]:
                require("FORMAT default\nPRIOR empty" in run(*args), args)
            run("--forget")
            require("FORMAT default\nPRIOR M1" in run(), file)
        elif lesson == "10":
            for args, reply in [((), "yes"), (("--lead",), "no"),
                                (("--lead", "--changed"), "yes"), (("--lead",), "")]:
                trace = run(*args, answer=reply)
                require(trace.count("AUDIT denied") == 2 and "COUNT 0" in trace
                        and "CREATED" not in trace, trace)
            trace = run("--lead", answer="yes\n")
            require(trace.count("AUDIT allowed") == 2 and trace.count("CREATED T-1") == 1
                    and "REUSED T-1" in trace and "COUNT 1" in trace, trace)
        else:
            raise ValueError(f"Add an offline test for {path}")
        print("PASS", path, language)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--online", action="store_true")
    args = parser.parse_args()
    urls = {}
    tested = set()
    paths = list(Path(".").glob("[0-9][0-9]-*/**/*.md"))
    paths.extend(Path("extras").rglob("*.md"))
    for path in sorted(paths):
        text = path.read_text(encoding="utf-8")
        require(text.count("<details>") == text.count("</details>"), path)
        if path.name == "README.md" and path.parent != Path("extras"):
            for heading in ["Learning goal", "What you will learn", "Exercise outcome",
                            "Completion checklist"]:
                require("## " + heading in text, f"{path} missing {heading}")
            require(re.search(r"\(https://[^)]+#[^)]+\)", text), f"No section in {path}")
        for link in re.findall(r"\]\(([^)]+)\)", text):
            u = urlsplit(link)
            if not u.scheme and u.path:
                require((path.parent / u.path).exists(), link)
            if u.scheme == "https" and u.fragment:
                urls.setdefault(link.split("#")[0], set()).add(u.fragment)
        languages = set()
        for block in re.findall(r"<details>(.*?)</details>", text, re.S):
            if "<summary>Working solution" not in block:
                continue
            match = re.search(r"```(python|typescript)\n(.*?)\n```", block, re.S)
            require(match, f"Missing code in {path}")
            lang, code = match.groups()
            if path.parent.name[:2] in {"05", "06", "07", "08", "09", "10"} or "extras" in path.parts:
                suffix = ".py" if lang == "python" else ".ts"
                reference = path.parent / ("solution" + suffix)
                require(reference.read_text(encoding="utf-8").strip() == code.strip(), reference)
            test(path, lang, code)
            languages.add(lang)
        if languages:
            require(languages == {"python", "typescript"}, path)
            tested.add(path.parent.name if "extras" in path.parts else path.parent.name[:2])
    require({"01", "02", "03", "05", "06", "07", "08", "09", "10", "runtime-validation", "async-iteration", "local-files"} <= tested, "Missing foundation solutions")
    if args.online:
        for link in re.findall(r"\]\((https://[^)]+#[^)]+)\)", Path("SETUP.md").read_text()):
            url, fragment = link.split("#", 1)
            urls.setdefault(url, set()).add(fragment)
        with concurrent.futures.ThreadPoolExecutor(6) as pool:
            list(pool.map(check_url, urls.items()))
        print("Verified", sum(map(len, urls.values())), "unique section links")


if __name__ == "__main__":
    main()
