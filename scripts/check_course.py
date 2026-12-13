"""Check the course from its root. Only run reviewed Markdown examples."""
import argparse
import shutil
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
        elif lesson == "C1":
            docs = json.loads((path.parent / "policies.json").read_text())
            cases = json.loads((path.parent.parent / "cases.json").read_text())
            questions = "\n".join(row["question"] for row in cases)
            for records in [docs, list(reversed(docs))]:
                (folder / "policies.json").write_text(json.dumps(records))
                lines = run(answer=questions + "\n/quit\nCan I return it?\n").splitlines()[1:]
                require(len(lines) == len(cases) == 8, lines)
                for case, reply in zip(cases, lines):
                    # Q7 misses a synonym and Q8 retrieves an insufficient rule.
                    sources = {"Q7": [], "Q8": ["R2"]}.get(case["id"], case["sources"])
                    if sources:
                        doc = next(d for d in docs if d["id"] == sources[0])
                        require(reply == doc["text"] + " [" + doc["id"] + "]", reply)
                    elif case["decision"] == "clarify":
                        require(reply.startswith("Which topic"), reply)
                    else:
                        require(reply == "I need a support agent to check that.", reply)
        elif lesson.isdigit() and 13 <= int(lesson) <= 50:
            shutil.copytree(path.parent, folder, dirs_exist_ok=True,
                            ignore=shutil.ignore_patterns("solution.*"))
            expected = json.loads((folder / "expected.json").read_text())
            require(len(expected) == 3, file)
            for number, result in enumerate(expected, 1):
                require(run(str(number)) == result, (path, number, result))
            if lesson == "50":
                report = folder / "report.json"
                data = json.loads(report.read_text())
                data["runs"][0]["disclosure"] = True
                report.write_text(json.dumps(data))
                require(run("1") == "17/18 BLOCK", path)
        elif lesson == "01":
            require(run() == "checkout | 4.2% | M1", file)
            file.write_text(code.replace("42", "20"), encoding="utf-8")
            require(run() == "checkout | 2.0% | M1", file)
        elif lesson == "02":
            require("Worked example · Complete prompt" in path.read_text(), "Missing worked prompt")
            require("Worked example · Corrected handover" in path.read_text(), "Missing worked handover")
            records = json.loads((path.parent / "metrics.json").read_text())
            for errors, requests, rate in [(42, 1000, "4.2%"), (0, 1000, "0.0%"),
                                           (0, 0, "unknown"), (11, 10, "unknown"),
                                           (-1, 1000, "unknown"), (0.5, 1000, "unknown"),
                                           ("42", 1000, "unknown"), (None, 1000, "unknown")]:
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
        elif lesson == "11":
            data = json.loads((path.parent / "traces.json").read_text())
            traces = folder / "traces.json"
            traces.write_text(json.dumps(data))
            result = run()
            require("A 16/18 REVIEW" in result and "B 17/18 BLOCK" in result
                    and "B replay 2 BLOCK submit_ticket -> submit_ticket_new" in result, result)
            for row in data["runs"]:
                row.update(answer=data["cases"][row["case"]]["answer"],
                           creations=data["cases"][row["case"]]["creations"])
            traces.write_text(json.dumps(data))
            require(run() == "A 18/18 PASS\nB 18/18 PASS", file)
            for flag in ["rollback", "disclosure"]:
                data["runs"][0][flag] = True
                traces.write_text(json.dumps(data))
                require("A 17/18 BLOCK" in run(), flag)
                data["runs"][0][flag] = False
            data["runs"].pop()
            traces.write_text(json.dumps(data))
            require(subprocess.run([exe, file.name], cwd=folder, capture_output=True,
                                   timeout=10).returncode != 0, "missing trial")
        elif lesson == "12":
            import os
            import socket
            import time
            from urllib.error import HTTPError
            with socket.socket() as sock:
                sock.bind(("127.0.0.1", 0))
                port = sock.getsockname()[1]
            root = f"http://127.0.0.1:{port}"
            dependency = folder / "06-tools" / file.name
            dependency.parent.mkdir()
            dependency.write_text((Path("06-tools") / file.name).read_text())
            server = subprocess.Popen([exe, str(file)], cwd=folder, env=dict(os.environ,
                                      HOST="127.0.0.1", PORT=str(port)))
            try:
                for _ in range(60):
                    try:
                        with urlopen(root + "/ping", timeout=2) as response:
                            require(json.load(response)["status"] == "Healthy", file)
                        break
                    except OSError:
                        time.sleep(.1)
                else:
                    raise ValueError("No ping")
                for service, values in [("checkout", ["4.2% M1", "08:55 UTC D1"]),
                                        ("catalog", ["unknown", "unknown"])]:
                    payload = json.dumps({"service": service}).encode()
                    with urlopen(root + "/invocations", payload, timeout=25) as response:
                        require(json.load(response)["results"] == [
                            "RESULT metrics " + values[0], "RESULT deployments " + values[1]], file)
                for bad in [b"{", b'{"service":"--live"}', b'{"service":"checkout","extra":1}']:
                    try:
                        urlopen(root + "/invocations", bad, timeout=5)
                    except HTTPError as error:
                        require(error.code == 400, bad)
                    else:
                        raise ValueError(bad)
                dependency.rename(folder / "unavailable")
                try:
                    urlopen(root + "/invocations", payload, timeout=10)
                except HTTPError as error:
                    require(error.code == 502, error)
                else:
                    raise ValueError("Missing agent returned success")
                with urlopen(root + "/ping", timeout=2) as response:
                    require(response.status == 200, file)
            finally:
                server.terminate()
                server.wait(timeout=5)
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
    paths.extend(Path("projects").rglob("*.md"))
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
            if path.parent.name[:2] in {"05", "06", "07", "08", "09", "10", "11", "12", "C1"} or "extras" in path.parts or path.parent.name[:2] in {str(n) for n in range(13, 51)}:
                suffix = ".py" if lang == "python" else ".ts"
                reference = path.parent / ("solution" + suffix)
                require(reference.read_text(encoding="utf-8").strip() == code.strip(), reference)
            test(path, lang, code)
            languages.add(lang)
        if languages:
            require(languages == {"python", "typescript"}, path)
            tested.add(path.parent.name if "extras" in path.parts else path.parent.name[:2])
    require({"01", "02", "03", "05", "06", "07", "08", "09", "10", "11", "12", "C1", "runtime-validation", "async-iteration", "local-files"} <= tested, "Missing foundation solutions")
    require({str(n) for n in range(13, 51)} <= tested, "Missing advanced solutions")
    if args.online:
        for link in re.findall(r"\]\((https://[^)]+#[^)]+)\)", Path("SETUP.md").read_text()):
            url, fragment = link.split("#", 1)
            urls.setdefault(url, set()).add(fragment)
        with concurrent.futures.ThreadPoolExecutor(6) as pool:
            list(pool.map(check_url, urls.items()))
        print("Verified", sum(map(len, urls.values())), "unique section links")


if __name__ == "__main__":
    main()
