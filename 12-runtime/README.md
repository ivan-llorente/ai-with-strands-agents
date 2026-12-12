# 12 · Can another team run our agent?

[Previous · Evaluation](../11-evaluation/README.md) · 20 min reading + 90 min workshop · [Slides](../slides/12-runtime.pdf)

After the release review, the incident lead agrees to share the read-only lookup. Ticket creation stays disabled. Another team wants to show the checkout reading on its dashboard. Running a command in your terminal works, but their dashboard has no copy of your Python environment.

In this section we will put the [lesson 06 Strands agent](../06-tools/README.md) behind a small web service. First predict what a successful health check proves. Could it succeed while the checkout lookup is broken?

## Learning goal

Learn to expose a tested agent through a stable interface and verify its behavior independently of where it runs.

## What you will learn

- Distinguish application readiness from evidence that a specific invocation worked.
- Translate a limited JSON request into a read-only agent run and handle invalid input.
- Compare local and packaged behavior and identify what a cloud deployment adds.

## Exercise outcome

Deliver a running service and a three-row comparison for checkout, catalog and an invalid request. Both tracks use the real Strands SDK with a scripted model. The default [local setup](../SETUP.md) needs Python 3.12 or Node.js 24 and curl. No AWS account or model charges. Docker is optional for packaging. The [training deployment](aws.md) is a separate, billed extension.

## Give the other team a contract

HTTP is how the dashboard sends a request to a server. A **route** combines a method (what kind of request) and a path (where it goes). The response contains a status code and, here, a JSON body. A **contract** is what both sides agree to send and accept.

| Request | What to check | What remains unknown |
|---|---|---|
| GET /ping | 200 and Healthy | Whether a tool returned evidence |
| POST /invocations with checkout | 200 and both tool observations | Whether a deployment caused the incident |
| POST /invocations with catalog | 200 and two unknown observations | The actual health of catalog |
| POST /invocations with an unsupported service | 400 before starting the agent | Any facts about that service |

Read the AWS [health check](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html#ping-endpoint) and [invocation contract](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html#invocations-endpoint). Which route carries user input? AWS defines the default endpoints. Our application chooses the service field and [JSON response](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html#json-response).

```mermaid
flowchart TD
    A["Dashboard"] --> B{"Local HTTP server"}
    B -->|GET /ping| C["200 Healthy"]
    B -->|POST /invocations| D{"One allowed service?"}
    D -->|No| E["400 Invalid input"]
    D -->|Yes| F["Run lesson 06 in a child process"]
    F --> G{"Complete turn and two results?"}
    G -->|Yes| H["200 Tool observations"]
    G -->|No| I["502 Agent failed"]
```

A [child process](../extras/README.md#why-does-the-agent-run-in-a-child-process) is another program started by the server. This lets us reuse lesson 06 without changing its command line. Checkout uses the default command. Catalog selects the fixed `--unknown` flag. Never pass the incoming text as a command or flag. A request containing `--live` must fail even if the machine has credentials.

Run the original command from the repository root, `python 06-tools/solution.py` or `node 06-tools/solution.ts`. Find the two RESULT lines. The scripted model's final draft says “End of exercise.” Returning that draft would discard the evidence the dashboard needs.

## Workshop

**Design (15 min).** Pair a dashboard developer with a service developer. Agree on the three responses before showing each other code. Solo, write your expected table first. Keep both terminals at the repository root. Activate the environment in the server terminal.

**Implement (40 min).** Create `12-runtime/server.py` or `12-runtime/server.ts`. Listen on 127.0.0.1 port 8080. Start with GET. Then accept a POST with a declared body length of 1–1024 bytes and exactly one service field, either checkout or catalog. Reject malformed JSON. Run the fixed command with a 20-second timeout. Require two RESULT lines and the SDK’s normal stop marker. Return 502 if that check fails. For the reference implementation, replace server with solution in the filename.

- Python uses a class with a method for each HTTP verb. Find how [BaseHTTPRequestHandler](https://docs.python.org/3.12/library/http.server.html#http.server.BaseHTTPRequestHandler) dispatches a POST. Which [check_output](https://docs.python.org/3.12/library/subprocess.html#subprocess.check_output) argument returns text?
- TypeScript uses one callback. Where does [createServer](https://nodejs.org/docs/latest-v24.x/api/http.html#httpcreateserveroptions-requestlistener) pass the request and response? Read the body using [async iteration](../extras/async-iteration/README.md). Which [execFile](https://nodejs.org/docs/latest-v24.x/api/child_process.html#child_processexecfilefile-args-options-callback) argument keeps the executable separate from its arguments?

**Test (20 min).** Start `python 12-runtime/server.py` or `node 12-runtime/server.ts`. From the second terminal run these Bash commands. Read the status and the body each time.

```bash
curl -i http://127.0.0.1:8080/ping
for service in checkout catalog invalid; do
  curl -i -H 'Content-Type: application/json' \
    -d "{\"service\":\"$service\"}" http://127.0.0.1:8080/invocations
done
```

**Break one dependency (15 min).** In your own server copy, change the lesson 06 path to a nonexistent file. Restart the server. Compare GET and a valid POST. Restore the path and rerun. Debrief which probe would catch this outage. Stop with Ctrl+C.

<details>
<summary>Working solution · Python</summary>

[12-runtime/solution.py](solution.py) · From the repository root, start the service with `python 12-runtime/solution.py`.

```python
import json
import os
import subprocess
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Handler(BaseHTTPRequestHandler):
    def reply(self, status, value):
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/ping":
            return self.reply(200, {"status": "Healthy"})
        self.reply(404, {"error": "route"})

    def do_POST(self):
        if self.path != "/invocations":
            return self.reply(404, {"error": "route"})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 1024:
                raise ValueError()
            data = json.loads(self.rfile.read(size))
            if data not in ({"service": "checkout"}, {"service": "catalog"}):
                raise ValueError()
        except ValueError:
            return self.reply(400, {"error": "input"})
        args = ["--unknown"] if data["service"] == "catalog" else []
        try:
            trace = subprocess.check_output(
                [sys.executable, "06-tools/solution.py", *args], text=True, timeout=20)
            lines = [line for line in trace.splitlines() if line.startswith("RESULT ")]
            if len(lines) != 2 or "STOP end_turn" not in trace:
                raise ValueError()
            self.reply(200, {"results": lines})
        except (ValueError, subprocess.SubprocessError):
            self.reply(502, {"error": "agent"})


host = os.getenv("HOST", "127.0.0.1")
ThreadingHTTPServer((host, int(os.getenv("PORT", "8080"))), Handler).serve_forever()
```

</details>

<details>
<summary>Working solution · TypeScript</summary>

[12-runtime/solution.ts](solution.ts) · From the repository root, start the service with `node 12-runtime/solution.ts`.

```typescript
import { createServer } from "node:http"
import { execFile } from "node:child_process"

createServer(async (req, res) => {
  function reply(status: number, value: object) {
    res.writeHead(status, { "Content-Type": "application/json" })
    res.end(JSON.stringify(value))
  }
  if (req.method === "GET" && req.url === "/ping") return reply(200, { status: "Healthy" })
  if (req.method !== "POST" || req.url !== "/invocations") return reply(404, { error: "route" })
  const size = Number(req.headers["content-length"])
  if (!(size > 0 && size <= 1024)) return reply(400, { error: "input" })
  const args = ["06-tools/solution.ts"]
  try {
    let body = ""
    for await (const chunk of req) body += chunk
    const data = JSON.parse(body)
    if (Object.keys(data).length !== 1 || !["checkout", "catalog"].includes(data.service)) {
      throw Error("input")
    }
    if (data.service === "catalog") args.push("--unknown")
  } catch {
    return reply(400, { error: "input" })
  }
  execFile(process.execPath, args, { timeout: 20000 }, (error, trace) => {
    const results = trace.split(/\r?\n/).filter(line => line.startsWith("RESULT "))
    if (error || results.length !== 2 || !trace.includes("STOP endTurn")) {
      return reply(502, { error: "agent" })
    }
    reply(200, { results })
  })
}).listen(Number(process.env.PORT ?? 8080), process.env.HOST ?? "127.0.0.1")
```

</details>

<details>
<summary>Expected output and explanation</summary>

Checkout returns `{"results":["RESULT metrics 4.2% M1","RESULT deployments 08:55 UTC D1"]}`. Catalog returns two lines ending in unknown. Invalid input returns 400. A missing agent file produces 502 while the simple GET still answers 200. This minimal health check only tests the web layer. For a real service, verify essential dependencies at startup and monitor successful invocations separately.

</details>

## Package the same service

A **container image** bundles the interpreter, libraries and code. Docker builds the image from instructions in a Dockerfile. A running copy is a container. AgentCore Runtime can host that container and route authenticated requests to it. Running Docker locally tests the package. AWS identity, session routing and permissions still need remote verification.

Find the host, port and architecture in the [AWS container requirements](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html#container-requirements-http). Compare the [Python](Dockerfile.python) and [TypeScript](Dockerfile.typescript) recipes with the Strands [Python image](https://strandsagents.com/docs/user-guide/sdk/deploy/deploy_to_bedrock_agentcore/python/#step-4-prepare-your-docker-image) or [TypeScript image](https://strandsagents.com/docs/user-guide/sdk/deploy/deploy_to_bedrock_agentcore/typescript/#step-4-create-dockerfile). Why listen on all interfaces inside the container while publishing only to localhost?

With Docker running, stop the previous server. Choose one track. The recipes package the checked-in solution. For your own version, change the server COPY source and CMD filename together in a separate recipe and allow the new source in the [build context](../.dockerignore).

```bash
TRACK=python  # or typescript
docker build -f "12-runtime/Dockerfile.$TRACK" -t "incident-lab:$TRACK" .
docker run --rm -p 127.0.0.1:8080:8080 "incident-lab:$TRACK"
```

Repeat the curl tests and compare parsed values. Stop with Ctrl+C. Remove your local tag with `docker image rm "incident-lab:$TRACK"` when finished. This teaching adapter starts one process per call and parses console output. A production service should use a structured return value, bounded concurrency and a hardened HTTP server.

## Completion checklist

- [ ] I can demonstrate a healthy web server with a broken invocation.
- [ ] I can distinguish an unknown reading from an invalid request using status and body.
- [ ] I can explain which checks a local container covers and which require AWS.

[Optional · Deploy and clean up on AWS](aws.md) · [Next in the syllabus · Sharing tools](../syllabus.md#13--how-should-teams-share-tools)
