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
