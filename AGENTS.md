# Cafe 仓库

每次 Git 提交前，在仓库根目录执行 `npm run --prefix 设计/工具 check`。确认输出 `设计门禁通过（0 warning）` 后再提交。发现警告时，先修复对应来源，再重新检查。

更改专题 Markdown 时，先执行 `npm run --prefix 设计/工具 generate`，把生成的 `设计/数据/专题.js` 与原文一并提交。缺少工具依赖时，执行 `npm ci --prefix 设计/工具`。
