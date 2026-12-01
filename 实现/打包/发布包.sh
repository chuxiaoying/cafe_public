#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"
VERSION="${1:-$(git -C "$ROOT_DIR" rev-parse --short HEAD)}"
OUT_DIR="${ROOT_DIR}/dist"
mkdir -p "$OUT_DIR"
tar -czf "$OUT_DIR/cafe-runtime-${VERSION}.tar.gz" \
  --exclude='实现/**/__pycache__' \
  --exclude='实现/**/*.pyc' \
  -C "$ROOT_DIR" 实现
echo "$OUT_DIR/cafe-runtime-${VERSION}.tar.gz"
