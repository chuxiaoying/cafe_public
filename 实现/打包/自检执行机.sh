#!/usr/bin/env bash
set -euo pipefail

echo "== system =="
python3 --version
command -v systemctl >/dev/null
echo "== cafe files =="
test -f /opt/cafe/实现/cafe/cli.py
test -f /var/lib/cafe/cafe.db
echo "== control plane =="
curl -fsS http://127.0.0.1:8787/healthz
echo
echo "== codex account =="
test -x "${CAFE_CODEX_BIN:-/root/.local/bin/codex}"
test -d "${CAFE_CODEX_HOME:?请设置 CAFE_CODEX_HOME}"
echo "Cafe 执行机自检通过"
