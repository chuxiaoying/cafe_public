import argparse
import json
import os
import urllib.request

from .api import serve
from .db import Store
from .worker import Worker


def main(argv=None):
    parser = argparse.ArgumentParser(prog="cafe")
    sub = parser.add_subparsers(dest="command")
    init = sub.add_parser("init-db")
    init.add_argument("--db", default="./var/cafe.db")
    srv = sub.add_parser("serve")
    srv.add_argument("--db", default="./var/cafe.db")
    srv.add_argument("--host", default="127.0.0.1")
    srv.add_argument("--port", type=int, default=8787)
    worker = sub.add_parser("worker")
    worker.add_argument("--api", default=os.environ.get("CAFE_API", "http://127.0.0.1:8787"))
    worker.add_argument("--worker-id", default=os.environ.get("CAFE_WORKER_ID"))
    worker.add_argument("--codex-bin", default=os.environ.get("CAFE_CODEX_BIN", "codex"))
    worker.add_argument("--codex-home", default=os.environ.get("CAFE_CODEX_HOME"))
    worker.add_argument("--work-root", default=os.environ.get("CAFE_WORK_ROOT", "./.cafe-work"))
    worker.add_argument("--poll-seconds", type=int, default=int(os.environ.get("CAFE_POLL_SECONDS", "3")))
    worker.add_argument("--timeout", type=int, default=int(os.environ.get("CAFE_TASK_TIMEOUT_SECONDS", "900")))
    create = sub.add_parser("create-task")
    create.add_argument("--api", default="http://127.0.0.1:8787")
    create.add_argument("--title", required=True)
    create.add_argument("--instructions", required=True)
    create.add_argument("--acceptance", default="")
    create.add_argument("--repo-path")
    create.add_argument("--base-ref")
    create.add_argument("--priority", type=int, default=0)
    args = parser.parse_args(argv)
    if args.command == "init-db":
        Store(args.db).init()
        print("initialized %s" % args.db)
    elif args.command == "serve":
        serve(args.db, args.host, args.port)
    elif args.command == "worker":
        Worker(args.api, args.worker_id, args.codex_bin, args.codex_home, args.work_root, args.poll_seconds, args.timeout).run_forever()
    elif args.command == "create-task":
        payload = {"title": args.title, "instructions": args.instructions, "acceptance": args.acceptance, "repo_path": args.repo_path, "base_ref": args.base_ref, "priority": args.priority}
        req = urllib.request.Request(args.api.rstrip("/") + "/v1/tasks", data=json.dumps(payload).encode("utf-8"), method="POST")
        req.add_header("Content-Type", "application/json")
        with urllib.request.urlopen(req) as response:
            print(response.read().decode("utf-8"))
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
