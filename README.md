# Cafe

Cafe 是面向内部团队的 Codex 云池。当前版本只接入已经验证过的 `codex2` 资源，先解决粗粒度任务的排队、认领、执行、回报和验收；细粒度任务拆解会在云池稳定后单独建设。

## 当前能力

- SQLite 持久化任务、执行尝试、租约、心跳和事件。
- HTTP 控制面：创建任务、查看队列、认领任务、续租、回报、完成和验收。
- 一个可替换的调度器，当前只选择 `codex2 / gpt-5.6-terra / low / priority`。
- 一个 worker，使用独立工作目录调用 Codex CLI，并把 JSONL 事件回传控制面。
- `/` 提供一个不依赖前端构建工具的任务看板，便于先观察系统状态。

## 快速启动

```bash
python3 -m cafe.cli init-db --db ./var/cafe.db
python3 -m cafe.cli serve --db ./var/cafe.db --host 127.0.0.1 --port 8787
```

另开一个终端启动 worker：

```bash
CAFE_API=http://127.0.0.1:8787 \
CAFE_CODEX_HOME=/opt/codex-speed/account2 \
CAFE_CODEX_BIN=codex \
python3 -m cafe.cli worker
```

创建一个粗粒度任务：

```bash
python3 -m cafe.cli create-task \
  --api http://127.0.0.1:8787 \
  --title "修复接口" \
  --instructions "检查并修复当前仓库中的接口问题" \
  --acceptance "测试通过，并说明修改了哪些文件" \
  --repo-path /srv/example-repo
```

默认只绑定 `127.0.0.1`。如果要通过反向代理提供给团队使用，必须在代理层增加身份认证、TLS 和访问审计；不要把 Codex 登录目录或 `auth.json` 放进仓库或 HTTP 响应。

## 任务生命周期

`queued -> claimed -> running -> awaiting_review -> accepted`

异常路径为 `failed`、`rejected`、`cancelled`。`execution_completed` 和 `accepted` 是两个不同阶段：worker 只负责报告执行结果，任务发起方或后续审查器负责验收。

## 目录

```text
cafe/       控制面、调度器、worker 和命令行入口
deploy/     systemd 示例
docs/       稳定架构和接口说明
tests/      可重复的 SQLite 状态流转测试
```

## 当前边界

本版本是可运行的云池骨架，不承诺生产级多租户隔离、细粒度规划、复杂优先级策略或多账号自动轮换。新增账号时只扩展 `resources` 和调度策略，不改变任务协议。
