import json
import os
import sqlite3
import threading
import time
import uuid


STATUSES = ("queued", "claimed", "running", "awaiting_review", "accepted", "rejected", "failed", "cancelled")


def now():
    return time.time()


def uid(prefix):
    return "%s_%s" % (prefix, uuid.uuid4().hex[:16])


def dumps(value):
    return json.dumps(value if value is not None else {}, ensure_ascii=False, sort_keys=True)


def loads(value):
    if not value:
        return {}
    try:
        return json.loads(value)
    except (TypeError, ValueError):
        return {"raw": value}


SCHEMA = """
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, instructions TEXT NOT NULL,
  acceptance TEXT NOT NULL DEFAULT '', requester_id TEXT NOT NULL DEFAULT 'anonymous',
  status TEXT NOT NULL DEFAULT 'queued', priority INTEGER NOT NULL DEFAULT 0,
  repo_path TEXT, base_ref TEXT, deadline_at REAL, created_at REAL NOT NULL,
  updated_at REAL NOT NULL, claimed_at REAL, accepted_at REAL,
  result_json TEXT NOT NULL DEFAULT '{}', error TEXT
);
CREATE TABLE IF NOT EXISTS resources (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, account_label TEXT NOT NULL,
  model TEXT NOT NULL, effort TEXT NOT NULL, service_tier TEXT NOT NULL,
  transport TEXT NOT NULL DEFAULT 'default', enabled INTEGER NOT NULL DEFAULT 1,
  cooldown_until REAL, capabilities_json TEXT NOT NULL DEFAULT '{}',
  created_at REAL NOT NULL, updated_at REAL NOT NULL
);
CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY, task_id TEXT NOT NULL REFERENCES tasks(id),
  worker_id TEXT NOT NULL, resource_id TEXT NOT NULL REFERENCES resources(id),
  status TEXT NOT NULL DEFAULT 'claimed', lease_expires_at REAL NOT NULL,
  heartbeat_at REAL NOT NULL, started_at REAL, first_output_at REAL,
  completed_at REAL, model TEXT NOT NULL, effort TEXT NOT NULL,
  service_tier TEXT NOT NULL, transport TEXT NOT NULL, result_json TEXT NOT NULL DEFAULT '{}',
  artifact_path TEXT, error TEXT
);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, task_id TEXT NOT NULL REFERENCES tasks(id),
  attempt_id TEXT REFERENCES attempts(id), event_type TEXT NOT NULL,
  payload_json TEXT NOT NULL DEFAULT '{}', created_at REAL NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_tasks_queue ON tasks(status, priority DESC, created_at);
CREATE INDEX IF NOT EXISTS idx_attempts_lease ON attempts(status, lease_expires_at);
CREATE INDEX IF NOT EXISTS idx_events_task ON events(task_id, id);
"""


class Store(object):
    def __init__(self, path):
        self.path = path
        self._lock = threading.RLock()
        parent = os.path.dirname(os.path.abspath(path))
        if parent and not os.path.isdir(parent):
            os.makedirs(parent)

    def connect(self):
        conn = sqlite3.connect(self.path, timeout=30, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON")
        conn.execute("PRAGMA journal_mode = WAL")
        return conn

    def init(self):
        with self._lock, self.connect() as conn:
            conn.executescript(SCHEMA)
            self.seed_resources(conn)

    def seed_resources(self, conn):
        t = now()
        conn.execute(
            """INSERT OR IGNORE INTO resources
            (id,name,account_label,model,effort,service_tier,transport,enabled,capabilities_json,created_at,updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?)""",
            ("codex2-terra-low", "codex2 Terra low", "codex2", "gpt-5.6-terra", "low", "priority", "default", 1,
             dumps({"coarse_dispatch": True}), t, t),
        )

    @staticmethod
    def task_row(row):
        if row is None:
            return None
        item = dict(row)
        item["result"] = loads(item.pop("result_json", "{}"))
        return item

    @staticmethod
    def attempt_row(row):
        if row is None:
            return None
        item = dict(row)
        item["result"] = loads(item.pop("result_json", "{}"))
        return item

    def create_task(self, data):
        task_id = uid("task")
        t = now()
        with self._lock, self.connect() as conn:
            conn.execute(
                """INSERT INTO tasks (id,title,instructions,acceptance,requester_id,status,priority,repo_path,base_ref,deadline_at,created_at,updated_at)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?)""",
                (task_id, data["title"], data["instructions"], data.get("acceptance", ""), data.get("requester_id", "anonymous"),
                 "queued", int(data.get("priority", 0)), data.get("repo_path"), data.get("base_ref"), data.get("deadline_at"), t, t),
            )
            self.add_event(conn, task_id, None, "task.queued", {"priority": int(data.get("priority", 0))})
        return self.get_task(task_id)

    def get_task(self, task_id):
        with self.connect() as conn:
            row = conn.execute("SELECT * FROM tasks WHERE id = ?", (task_id,)).fetchone()
            item = self.task_row(row)
            if item:
                item["attempts"] = [self.attempt_row(x) for x in conn.execute("SELECT * FROM attempts WHERE task_id = ? ORDER BY rowid", (task_id,))]
                item["events"] = [dict(x) for x in conn.execute("SELECT id,event_type,payload_json,created_at FROM events WHERE task_id = ? ORDER BY id", (task_id,))]
                for event in item["events"]:
                    event["payload"] = loads(event.pop("payload_json"))
            return item

    def list_tasks(self, status=None, limit=100):
        with self.connect() as conn:
            if status:
                rows = conn.execute("SELECT * FROM tasks WHERE status = ? ORDER BY priority DESC, created_at LIMIT ?", (status, limit)).fetchall()
            else:
                rows = conn.execute("SELECT * FROM tasks ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()
            return [self.task_row(x) for x in rows]

    def list_resources(self):
        with self.connect() as conn:
            rows = conn.execute("SELECT * FROM resources ORDER BY id").fetchall()
            result = []
            for row in rows:
                item = dict(row)
                item["capabilities"] = loads(item.pop("capabilities_json"))
                result.append(item)
            return result

    def claim(self, task_id, worker_id, resource_id, lease_seconds=90):
        t = now()
        with self._lock, self.connect() as conn:
            conn.execute("BEGIN IMMEDIATE")
            task = conn.execute("SELECT * FROM tasks WHERE id = ?", (task_id,)).fetchone()
            resource = conn.execute("SELECT * FROM resources WHERE id = ? AND enabled = 1", (resource_id,)).fetchone()
            if not task or task["status"] != "queued":
                return None
            if not resource or (resource["cooldown_until"] and resource["cooldown_until"] > t):
                return None
            attempt_id = uid("attempt")
            lease = t + max(10, int(lease_seconds))
            conn.execute("UPDATE tasks SET status='claimed', claimed_at=?, updated_at=? WHERE id=? AND status='queued'", (t, t, task_id))
            if conn.total_changes != 1:
                return None
            conn.execute(
                """INSERT INTO attempts (id,task_id,worker_id,resource_id,status,lease_expires_at,heartbeat_at,model,effort,service_tier,transport)
                VALUES (?,?,?,?,?,?,?,?,?,?,?)""",
                (attempt_id, task_id, worker_id, resource_id, "claimed", lease, t, resource["model"], resource["effort"], resource["service_tier"], resource["transport"]),
            )
            self.add_event(conn, task_id, attempt_id, "task.claimed", {"worker_id": worker_id, "resource_id": resource_id, "lease_expires_at": lease})
            row = conn.execute("SELECT * FROM attempts WHERE id = ?", (attempt_id,)).fetchone()
            return self.attempt_row(row)

    def heartbeat(self, task_id, attempt_id, worker_id, progress=None, lease_seconds=90):
        t = now()
        with self._lock, self.connect() as conn:
            row = conn.execute("SELECT * FROM attempts WHERE id=? AND task_id=? AND worker_id=?", (attempt_id, task_id, worker_id)).fetchone()
            if not row or row["status"] not in ("claimed", "running"):
                return None
            lease = t + max(10, int(lease_seconds))
            conn.execute("UPDATE attempts SET status='running', heartbeat_at=?, lease_expires_at=?, started_at=COALESCE(started_at,?) WHERE id=?", (t, lease, t, attempt_id))
            conn.execute("UPDATE tasks SET status='running', updated_at=? WHERE id=? AND status IN ('claimed','running')", (t, task_id))
            self.add_event(conn, task_id, attempt_id, "worker.heartbeat", {"progress": progress or {}, "lease_expires_at": lease})
            return self.attempt_row(conn.execute("SELECT * FROM attempts WHERE id=?", (attempt_id,)).fetchone())

    def add_event(self, conn, task_id, attempt_id, event_type, payload):
        conn.execute("INSERT INTO events (task_id,attempt_id,event_type,payload_json,created_at) VALUES (?,?,?,?,?)", (task_id, attempt_id, event_type, dumps(payload), now()))

    def event(self, task_id, attempt_id, event_type, payload):
        with self._lock, self.connect() as conn:
            self.add_event(conn, task_id, attempt_id, event_type, payload)

    def complete(self, task_id, attempt_id, worker_id, status, result=None, artifact_path=None, error=None):
        if status not in ("awaiting_review", "failed"):
            raise ValueError("completion status must be awaiting_review or failed")
        t = now()
        updated = False
        with self._lock, self.connect() as conn:
            row = conn.execute("SELECT * FROM attempts WHERE id=? AND task_id=? AND worker_id=?", (attempt_id, task_id, worker_id)).fetchone()
            if not row:
                return None
            conn.execute("UPDATE attempts SET status=?, completed_at=?, result_json=?, artifact_path=?, error=? WHERE id=?", (status, t, dumps(result), artifact_path, error, attempt_id))
            conn.execute("UPDATE tasks SET status=?, updated_at=?, result_json=?, error=? WHERE id=?", (status, t, dumps(result), error, task_id))
            self.add_event(conn, task_id, attempt_id, "task.completed", {"status": status, "result": result or {}, "artifact_path": artifact_path, "error": error})
            updated = True
        return self.get_task(task_id) if updated else None

    def review(self, task_id, accepted, reason=""):
        t = now()
        status = "accepted" if accepted else "rejected"
        reviewed = False
        with self._lock, self.connect() as conn:
            row = conn.execute("SELECT * FROM tasks WHERE id=?", (task_id,)).fetchone()
            if not row or row["status"] not in ("awaiting_review", "rejected"):
                return None
            next_status = status
            conn.execute("UPDATE tasks SET status=?, accepted_at=?, updated_at=?, error=? WHERE id=?", (next_status, t if accepted else None, t, reason or None, task_id))
            self.add_event(conn, task_id, None, "task.reviewed", {"accepted": bool(accepted), "reason": reason})
            reviewed = True
        return self.get_task(task_id) if reviewed else None

    def requeue_expired(self):
        t = now()
        with self._lock, self.connect() as conn:
            rows = conn.execute("SELECT id,task_id FROM attempts WHERE status IN ('claimed','running') AND lease_expires_at < ?", (t,)).fetchall()
            for row in rows:
                conn.execute("UPDATE attempts SET status='expired', completed_at=?, error='lease expired' WHERE id=?", (t, row["id"]))
                conn.execute("UPDATE tasks SET status='queued', updated_at=?, error='lease expired' WHERE id=? AND status IN ('claimed','running')", (t, row["task_id"]))
                self.add_event(conn, row["task_id"], row["id"], "task.requeued", {"reason": "lease_expired"})
            return len(rows)
