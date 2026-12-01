import json
import os
from http.server import BaseHTTPRequestHandler, HTTPServer
from socketserver import ThreadingMixIn
from urllib.parse import parse_qs, urlparse

from .db import Store


class ThreadingHTTPServer(ThreadingMixIn, HTTPServer):
    daemon_threads = True


def body_json(handler):
    length = int(handler.headers.get("Content-Length", "0"))
    if not length:
        return {}
    raw = handler.rfile.read(length).decode("utf-8")
    return json.loads(raw)


class Handler(BaseHTTPRequestHandler):
    server_version = "Cafe/0.1"

    def log_message(self, fmt, *args):
        print("[cafe] " + fmt % args)

    @property
    def store(self):
        return self.server.store

    def authorized(self):
        token = os.environ.get("CAFE_API_TOKEN")
        return not token or self.headers.get("Authorization") == "Bearer " + token

    def send_json(self, value, code=200):
        data = json.dumps(value, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if not self.authorized():
            return self.send_json({"error": "unauthorized"}, 401)
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")
        if path in ("", "/"):
            return self.board()
        if path == "/healthz":
            return self.send_json({"ok": True, "service": "cafe"})
        if path == "/v1/tasks":
            status = parse_qs(parsed.query).get("status", [None])[0]
            return self.send_json({"tasks": self.store.list_tasks(status=status)})
        if path == "/v1/resources":
            return self.send_json({"resources": self.store.list_resources()})
        if path.startswith("/v1/tasks/"):
            task = self.store.get_task(path.split("/")[-1])
            return self.send_json(task or {"error": "not found"}, 200 if task else 404)
        return self.send_json({"error": "not found"}, 404)

    def do_POST(self):
        if not self.authorized():
            return self.send_json({"error": "unauthorized"}, 401)
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")
        try:
            data = body_json(self)
            if path == "/v1/tasks":
                if not data.get("title") or not data.get("instructions"):
                    return self.send_json({"error": "title and instructions are required"}, 400)
                return self.send_json(self.store.create_task(data), 201)
            if path.startswith("/v1/tasks/"):
                pieces = path.split("/")
                task_id = pieces[3]
                action = pieces[4] if len(pieces) > 4 else ""
                if action == "claim":
                    result = self.store.claim(task_id, data.get("worker_id", "unknown"), data.get("resource_id", "codex2-terra-low"), data.get("lease_seconds", 90))
                    return self.send_json(result or {"error": "task unavailable"}, 201 if result else 409)
                if action == "heartbeat":
                    result = self.store.heartbeat(task_id, data["attempt_id"], data["worker_id"], data.get("progress"), data.get("lease_seconds", 90))
                    return self.send_json(result or {"error": "attempt unavailable"}, 200 if result else 409)
                if action == "events":
                    self.store.event(task_id, data.get("attempt_id"), data["type"], data.get("payload", {}))
                    return self.send_json({"ok": True}, 201)
                if action == "complete":
                    result = self.store.complete(task_id, data["attempt_id"], data["worker_id"], data["status"], data.get("result"), data.get("artifact_path"), data.get("error"))
                    return self.send_json(result or {"error": "attempt unavailable"}, 200 if result else 409)
                if action == "review":
                    result = self.store.review(task_id, bool(data.get("accepted")), data.get("reason", ""))
                    return self.send_json(result or {"error": "task is not awaiting review"}, 200 if result else 409)
            return self.send_json({"error": "not found"}, 404)
        except (KeyError, ValueError, TypeError, json.JSONDecodeError) as exc:
            return self.send_json({"error": str(exc)}, 400)
        except Exception as exc:
            return self.send_json({"error": str(exc)}, 500)

    def board(self):
        tasks = self.store.list_tasks(limit=100)
        rows = "".join("<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>" % (t["id"], t["title"], t["status"], t["priority"]) for t in tasks)
        html = "<!doctype html><meta charset='utf-8'><title>Cafe</title><style>body{font:14px system-ui;margin:32px}table{border-collapse:collapse;width:100%%}td,th{border:1px solid #ddd;padding:8px;text-align:left}</style><h1>Cafe 云池</h1><p>当前资源：codex2 / gpt-5.6-terra / low / priority</p><table><tr><th>ID</th><th>任务</th><th>状态</th><th>优先级</th></tr>%s</table>" % rows
        data = html.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def serve(db_path, host="127.0.0.1", port=8787):
    store = Store(db_path)
    store.init()
    server = ThreadingHTTPServer((host, port), Handler)
    server.store = store
    print("Cafe listening on http://%s:%s" % (host, port))
    server.serve_forever()
