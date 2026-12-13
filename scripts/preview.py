"""Check a committed course snapshot and optionally deploy that snapshot to preview."""

import argparse
import json
from pathlib import Path
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]


def output(*args):
    return subprocess.check_output(args, cwd=ROOT, text=True).strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--deploy", action="store_true", help="Create or update AWS resources")
    parser.add_argument("--account", help="Expected 12-digit AWS account ID")
    parser.add_argument("--region", help="Target AWS region")
    args = parser.parse_args()
    if args.deploy:
        if not (args.account and args.account.isdigit() and len(args.account) == 12 and args.region):
            parser.error("--deploy requires --account and --region")
        identity = output("aws", "sts", "get-caller-identity", "--query", "Account",
                          "--output", "text", "--region", args.region)
        if identity != args.account:
            parser.error("AWS account mismatch. Check AWS_PROFILE before deploying.")
    elif args.account or args.region:
        parser.error("Account and region only apply with --deploy")

    revision = output("git", "rev-parse", "HEAD")
    print(f"Testing {revision}. Uncommitted files are excluded.", flush=True)
    with tempfile.TemporaryDirectory() as temp:
        archive = Path(temp) / "course.zip"
        source = Path(temp) / "course"
        subprocess.run(["git", "archive", "--format=zip", "-o", archive, revision],
                       cwd=ROOT, check=True)
        with zipfile.ZipFile(archive) as snapshot:
            snapshot.extractall(source)
        deploy = json.loads((source / "amplify.jsonc").read_text())["deploy"]
        if args.deploy:
            # Upload only committed files. Build artifacts live in a different directory.
            build = Path(temp) / "build"
            with zipfile.ZipFile(archive) as snapshot:
                snapshot.extractall(build)
        else:
            build = source
        for command in ["ci --include=dev", "test", "run amplify", "run e2e"]:
            subprocess.run(["npm", "--prefix", "web", *command.split()], cwd=build, check=True)
        if not (build / deploy["output_directory"] / "deployment-manifest.json").is_file():
            raise SystemExit("Missing deployment manifest in the configured output directory.")
        if args.deploy:
            print(f"Deploying {revision} to preview in {args.account} / {args.region}", flush=True)
            subprocess.run(["aws", "amplifygen3", "deploy", "--env", "preview",
                            "--region", args.region], cwd=source, check=True)
        else:
            print("Preview checks passed. No AWS resources were created.")


if __name__ == "__main__":
    main()
