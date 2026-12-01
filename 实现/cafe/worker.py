import json
import os
import shutil
import subprocess
import tempfile
import threading
import time
import urllib.request


class Worker(object):
    def __init__(self, api, worker_id=None, codex_bin="codex", codex_home=None, work_root=None, poll_seconds=3, timeout=900):
        self.api = api.rstrip("/")
        self.worker_id = worker_id or ("worker-" + os.uname().nodename)
        self.codex_bin = codex_bin
        self.codex_home = codex_home
        self.work_root = work_root or os.path.join(os.getcwd(), ".cafe-work")
        self.poll_seconds = poll_seconds
        self.timeout = timeout
        if not os.path.isdir(self.work_root):
            os.makedirs(self.work_root)

    def request(self, method, path, payload=None):
        data = None if payload is None else json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(self.api + path, data=data, method=method)
        if data is not None:
            req.add_header("Content-Type", "application/json")
        token = os.environ.get("CAFE_API_TOKEN")
        if token:
            req.add_header("Authorization", "Bearer " + token)
        with urllib.request.urlopen(req, timeout=30) as response:
            raw = response.read().decode("utf-8")
            return json.loads(raw) if raw else {}

    def run_forever(self):
        while True:
            try:
                self.requeue_expired()
                tasks = self.request("GET", "/v1/tasks?status=queued").get("tasks", [])
                worked = False
                for task in tasks:
                    attempt = self.request("POST", "/v1/tasks/%s/claim" % task["id"], {"worker_id": self.worker_id, "resource_id": "codex2-terra-low"})
                    if attempt.get("id"):
                        worked = True
                        self.execute(task, attempt)
                        break
                if not worked:
                    time.sleep(self.poll_seconds)
            except Exception as exc:
                print("[cafe-worker] %s" % exc)
                time.sleep(self.poll_seconds)

    def requeue_expired(self):
        # Expiry is handled inside the control-plane store; a harmless queue read keeps the worker stateless.
        return None

    def heartbeat_loop(self, task_id, attempt_id, stop):
        while not stop.wait(20):
            try:
                self.request("POST", "/v1/tasks/%s/heartbeat" % task_id, {"attempt_id": attempt_id, "worker_id": self.worker_id, "progress": {"phase": "running"}})
            except Exception as exc:
                print("[cafe-worker] heartbeat: %s" % exc)

    def execute(self, task, attempt):
        stop = threading.Event()
        thread = threading.Thread(target=self.heartbeat_loop, args=(task["id"], attempt["id"], stop))
        thread.daemon = True
        thread.start()
        workspace = tempfile.mkdtemp(prefix=task["id"] + "-", dir=self.work_root)
        try:
            source = task.get("repo_path")
            if source and os.path.isdir(source):
                self.copy_workspace(source, workspace)
            prompt = task["instructions"] + "\n\n验收标准：\n" + (task.get("acceptance") or "请说明完成结果")
            env = os.environ.copy()
            if self.codex_home:
                env["CODEX_HOME"] = self.codex_home
            command = [self.codex_bin, "exec", "--json", "--ephemeral", "--skip-git-repo-check", "-C", workspace, "-m", attempt["model"], "-c", "model_reasoning_effort=" + attempt["effort"], "-c", "service_tier=" + attempt["service_tier"], prompt]
            process = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, env=env, universal_newlines=True)
            lines = []
            first_output = False
            started = time.time()
            for line in iter(process.stdout.readline, ""):
                if time.time() - started > self.timeout:
                    process.kill()
                    raise RuntimeError("task timeout")
                line = line.rstrip("\n")
                if not line:
                    continue
                lines.append(line)
                try:
                    event = json.loads(line)
                except ValueError:
                    event = {"type": "stdout", "text": line}
                if not first_output:
                    first_output = True
                self.request("POST", "/v1/tasks/%s/events" % task["id"], {"attempt_id": attempt["id"], "type": "worker.output", "payload": event})
            code = process.wait()
            if code != 0:
                self.request("POST", "/v1/tasks/%s/complete" % task["id"], {"attempt_id": attempt["id"], "worker_id": self.worker_id, "status": "failed", "error": "codex exited with %s" % code, "result": {"output_tail": lines[-20:]}})
            else:
                self.request("POST", "/v1/tasks/%s/complete" % task["id"], {"attempt_id": attempt["id"], "worker_id": self.worker_id, "status": "awaiting_review", "result": {"output_tail": lines[-20:]}, "artifact_path": workspace})
        except Exception as exc:
            try:
                self.request("POST", "/v1/tasks/%s/complete" % task["id"], {"attempt_id": attempt["id"], "worker_id": self.worker_id, "status": "failed", "error": str(exc)})
            except Exception as report_error:
                print("[cafe-worker] report failure: %s" % report_error)
        finally:
            stop.set()
            thread.join(2)

    @staticmethod
    def copy_workspace(source, target):
        for name in os.listdir(source):
            if name in (".git", ".cafe-work"):
                continue
            src = os.path.join(source, name)
            dst = os.path.join(target, name)
            if os.path.isdir(src):
                shutil.copytree(src, dst)
            else:
                shutil.copy2(src, dst)
