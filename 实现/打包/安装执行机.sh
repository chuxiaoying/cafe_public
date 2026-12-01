#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"
INSTALL_DIR="${CAFE_INSTALL_DIR:-/opt/cafe}"
DATA_DIR="${CAFE_DATA_DIR:-/var/lib/cafe}"

if [ "$(id -u)" -ne 0 ]; then
  echo "请用 root 运行此脚本" >&2
  exit 1
fi

install -d -m 0755 "$INSTALL_DIR" "$DATA_DIR/work" /etc/cafe
rm -rf "$INSTALL_DIR/实现"
cp -a "$ROOT_DIR/实现" "$INSTALL_DIR/实现"
install -m 0644 "$ROOT_DIR/实现/部署/cafe.service" /etc/systemd/system/cafe.service
install -m 0644 "$ROOT_DIR/实现/部署/cafe-worker.service" /etc/systemd/system/cafe-worker.service
if [ ! -f /etc/cafe/cafe.env ]; then
  install -m 0600 "$ROOT_DIR/实现/部署/cafe.env.example" /etc/cafe/cafe.env
  echo "已生成 /etc/cafe/cafe.env，请先填写并确认 Codex 账号，再启动 worker。"
fi

cd "$INSTALL_DIR/实现"
/usr/bin/python3 -m cafe.cli init-db --db "$DATA_DIR/cafe.db"
systemctl daemon-reload
systemctl enable cafe.service cafe-worker.service
systemctl start cafe.service
echo "Cafe 控制面已启动；账号确认后执行 systemctl start cafe-worker.service。"
