# Workshop setup · Sessions 05–50

Use the [lesson 01 runtime](01-first-program/README.md) and open a terminal at the repository root. Download the dependencies once. Every default exercise then works offline. The provider fixtures are synthetic and never send a prompt to AWS.

## Python 3.12

Choose the setup you started in [lesson 01](01-first-program/README.md#option-a--python). Run installation commands from the course root with no unrelated environment active.

### Using uv

If you already created `.venv`, keep it. Otherwise follow [the uv setup](01-first-program/README.md#with-uv) first. Which command [installs packages from a requirements file](https://docs.astral.sh/uv/pip/packages/#installing-packages-from-files)?

```bash
uv pip install -r requirements.txt
uv run --no-project python -c "import boto3, strands; print('ready')"
```

The `uv pip` command works even when the virtual environment has no copy of pip. From the root, replace `python` with `uv run --no-project python` in run commands. Alternatively activate the environment using the table below and run the original Python commands from any workshop directory. The installation above is sufficient for the base packages.

### Using the standard library and pip

Activate the environment for this terminal, then use its pip to install the pinned direct dependencies in [requirements.txt](requirements.txt).

| Shell | Activate |
|---|---|
| macOS or Linux | `source .venv/bin/activate` |
| Windows PowerShell | `.\.venv\Scripts\Activate.ps1` |

```bash
python -m pip install -r requirements.txt
python -c "import boto3, strands; print('ready')"
```

If activation is restricted, use `.\.venv\Scripts\python.exe` instead of `python`. Review [virtual environment creation](https://docs.python.org/3.12/tutorial/venv.html#creating-virtual-environments) and [pip requirements](https://docs.python.org/3.12/tutorial/venv.html#managing-packages-with-pip) to check where imports come from. Type `deactivate` after class if activated.

## TypeScript on Node.js 24

```bash
npm ci
node --version
node -e "import('@strands-agents/sdk').then(() => console.log('ready'))"
```

Run in a dedicated course copy. npm ci replaces that copy’s node_modules from the lockfile. [Node type stripping](https://nodejs.org/docs/latest-v24.x/api/typescript.html#type-stripping) explains which annotations disappear when you run a .ts file. The examples use ES modules and top-level await.

## Refresh for sessions 08–10

If you installed dependencies before lesson 08, rerun the install command for your track from the repository root. Python uses MCP 2.3.0. TypeScript uses the MCP client and server packages at 2.5.0. The examples start a local subprocess via standard input and output. Lesson 09 also needs a writable project folder for synthetic snapshots. Lesson 10 needs terminal input.

## Optional live Bedrock requests

Use an isolated training account, a preapproved model or inference profile, a permitted region and a small agreed spend. Ask the instructor for the exact ID supported in that region. Verify **Converse** support for 05 plus **streaming and tool use** for 06 and streaming for 08 in the [model catalog](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference-supported-models-features.html#models-supported-overview). Confirm [permission requirements](https://strandsagents.com/docs/user-guide/sdk/model-providers/amazon-bedrock/#required-iam-permissions) for the chosen resource. A turn limit cannot cap dollar spend.

1. With AWS CLI v2 and an existing classroom SSO profile, [sign in](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html#cli-configure-sso-login). Replace the three placeholders below. Never paste secrets into the course files. Check the [credential chain](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html#credentialProviderChain) if the account is unexpected.
2. Run the commands for one shell. Verify the training account ID before sending anything. Keep account identifiers out of shared work.

```bash
export AWS_PROFILE="your-training-profile"
export AWS_REGION="your-approved-region"
export MODEL_ID="your-approved-model-id"
aws sso login --profile "$AWS_PROFILE"
aws sts get-caller-identity
```

```powershell
$env:AWS_PROFILE="your-training-profile"
$env:AWS_REGION="your-approved-region"
$env:MODEL_ID="your-approved-model-id"
aws sso login --profile $env:AWS_PROFILE
aws sts get-caller-identity
```

3. Use only the synthetic incident. Append `--live` explicitly to a **solution** command in lesson 05, 06 or 08. Each invocation can incur charges. Compare reported token counts with the selected model’s [input and output rates](https://aws.amazon.com/bedrock/pricing/). SDK retries can add work. On access, throttling or model errors, stop and inspect the configuration before repeating. The offline exercise remains available.
4. Save only redacted results. No infrastructure is provisioned. Close the dedicated shell and follow your organization’s [SSO sign-out procedure](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html#cli-configure-sso-logout). The AWS CLI logout command can affect other cached SSO sessions too.

## Sessions 11 and 12

Keep the existing dependencies. Lesson 11 reads a local JSON fixture. For lesson 12 use two terminals, curl and an available localhost port 8080. Docker is optional. Only the [AWS extension](12-runtime/aws.md) needs a training account, AWS CLI v2 and an ARM64-capable Docker builder.

## Advanced workshops

For sessions 13–50 use Python 3.12 or Node.js 24 from lesson 01. Work from the repository root. Choose one installation path.

- With uv, run `uv pip install -r requirements-advanced.txt`. Activate the environment or substitute `uv run --no-project python` for `python`.
- With the activated standard environment, run `python -m pip install -r requirements-advanced.txt`.
- With Node.js, run `npm ci`. Node runs the supplied TypeScript directly.

The advanced packages include native components. The reference environment is Linux. If a binary is unavailable for your platform, use a supported Linux development environment. The local exercises require no AWS account. Use only a dedicated training account for live extensions. Check region availability, permissions, pricing and cleanup before creating resources.
