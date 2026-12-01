# Cafe 实现区

实现区是可以测试、打包和发布到 Cafe 执行机的运行时，不承担长期设计讨论，也不保存真实账号资料。

## 目录

```text
cafe/       Python 控制面、调度器、worker 和 CLI
tests/      可重复的本地回归
部署/       systemd 单元和环境模板
打包/       执行机安装、自检和发布脚本
```

## 本地测试

```bash
cd 实现
python3 -m unittest discover -s tests -v
python3 -m compileall -q cafe tests
```

## 当前运行时边界

- 使用标准库实现，兼容云主机上的 Python 3.6；
- 控制面默认只监听回环地址；
- 当前资源表只接入 codex2；
- worker 的任务工作区是临时目录；
- 真实账号通过执行机本地 env 配置，不进入 Git；
- 任务板由 Cafe 提供。当前任务记录保存在 SQLite，代码托管集成保留适配接口。
