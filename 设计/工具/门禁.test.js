import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("../../", import.meta.url));
const topic = "设计/专题/工作流行为约定.md";
const example = "设计/数据/案例.js";
const terms = "设计/数据/术语.js";
const generated = "设计/数据/专题.js";

async function fixture(t) {
  const directory = await mkdtemp(join(tmpdir(), "cafe-design-gate-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await cp(join(repo, "设计"), join(directory, "设计"), {
    recursive: true,
    filter: path => basename(path) !== "node_modules",
  });
  await cp(join(repo, "使用"), join(directory, "使用"), { recursive: true });
  await symlink(join(repo, "设计/工具/node_modules"), join(directory, "设计/工具/node_modules"), "junction");
  return directory;
}

function run(directory, ...args) {
  const result = spawnSync(process.execPath, ["设计/工具/生成专题数据.js", ...args], {
    cwd: directory, encoding: "utf8", timeout: 10_000,
  });
  if (result.error) throw result.error;
  return result;
}

async function edit(directory, relative, change) {
  const path = join(directory, relative);
  await writeFile(path, change(await readFile(path, "utf8")));
}

async function editData(directory, relative, change) {
  await edit(directory, relative, content => {
    const [, prefix, payload] = content.match(/^(globalThis\.\w+\s*=\s*)([\s\S]*);\s*$/);
    const data = JSON.parse(payload);
    change(data);
    return prefix + JSON.stringify(data, null, 2) + ";\n";
  });
}

function fails(result, ...diagnostics) {
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /^warning: /m);
  assert.match(result.stderr, /设计门禁未通过（[1-9]\d* warning）/);
  for (const diagnostic of diagnostics) assert.match(result.stderr, diagnostic);
}

test("当前设计目录通过零警告门禁", () => {
  const result = run(repo, "--check");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, "");
  assert.match(result.stdout, /通过（0 warning）/);
});

test("实例出生点不能晚于首次引用，后续登记不改变它", async t => {
  const directory = await fixture(t);
  await editData(directory, example, data => {
    const installation = data.chapters.find(chapter => chapter.id === "installation");
    const [first] = installation.phases[0].events;
    first.description = "先看配置01，稍后才配置。";
  });
  fails(run(directory, "--check"), /首次出现「配置01」，其出生点却在之后的.*登记 Codex 账号和默认推理配置/);

  await editData(directory, example, data => {
    const [first] = data.chapters.find(chapter => chapter.id === "installation").phases[0].events;
    first.description = "配置011是另一个编号。";
  });
  const wrong = "#chapter-installation";
  const birth = "#action/installation/用户/确认两人的登录名";
  await edit(directory, topic, text => text + `\n[user01](../阅览器/index.html${wrong})\n`);
  fails(run(directory, "--check"), /「user01」的链接应指向其出生点.*确认两人的登录名/);
  await edit(directory, topic, text => text.replace(wrong, birth));
  const generation = run(directory);
  assert.equal(generation.status, 0, generation.stderr);
  assert.equal(run(directory, "--check").status, 0);
});

test("手工声明需要在原动作展示实例", async t => {
  const directory = await fixture(t);
  await editData(directory, example, data => {
    const [first] = data.chapters[0].phases[0].events;
    first.declares = ["未展示的实例01"];
  });
  fails(run(directory, "--check"), /声明了「未展示的实例01」，但动作正文和效果中未出现该实例/);
});

test("错误词条目标、省略表字和已移除的入口都会失败", async t => {
  const directory = await fixture(t);
  await edit(directory, topic, text => text + "\n" +
    "[任务表](../阅览器/index.html#term/任务事件表)\n\n" +
    "[任务事件](../阅览器/index.html#term/任务事件表)\n\n" +
    "[任务事件表](../阅览器/index.html#term/不存在的词条)\n\n" +
    "[分支头](../阅览器/index.html#knowledge/分支头)\n");
  fails(run(directory, "--check"), /应写作「任务事件表」，实际写作「任务表」/,
    /应写作「任务事件表」，实际写作「任务事件」/, /无法定位 term\/不存在的词条/, /无法定位 knowledge\/分支头/);
});

test("只在定义、别名、代码或链接地址里出现的术语仍然未使用", async t => {
  const directory = await fixture(t);
  await editData(directory, terms, data => data[0].entries.push({
    name: "只在代码里的设计词",
    aliases: ["未使用测试别名"],
    meaning: "只在代码里的设计词只出现在自己的定义。",
  }));
  const original = await readFile(join(directory, topic), "utf8");
  await writeFile(join(directory, topic),
    original + "\n未使用测试别名，`只在代码里的设计词`。\n\n" +
    "[示例](https://example.invalid/只在代码里的设计词)\n\n" +
    "```text\n只在代码里的设计词\n```\n");
  fails(run(directory, "--check"), /「只在代码里的设计词」没有在案例或专题中以全名引用/,
    /「只在代码里的设计词」没有在案例或专题中以全名显式链接到词条/);
  await writeFile(join(directory, topic), original + "\n引用只在代码里的设计词。\n");
  const plainText = run(directory, "--check");
  fails(plainText, /「只在代码里的设计词」没有在案例或专题中以全名显式链接到词条/);
  assert.doesNotMatch(plainText.stderr, /「只在代码里的设计词」没有在案例或专题中以全名引用/);
  await writeFile(join(directory, topic), original + "\n引用[只在代码里的设计词](../阅览器/index.html#term/只在代码里的设计词)。\n");
  const generation = run(directory);
  assert.equal(generation.status, 0, generation.stderr);
  assert.equal(run(directory, "--check").status, 0);
});

test("显式术语引用须来自案例或专题且链接文字是全名", async t => {
  const directory = await fixture(t);
  const name = "案例链接测试词";
  const href = "#term/" + name;
  const material = "备用测试材料";
  await editData(directory, terms, data => data[0].entries.push({ name, meaning: "用于验证术语链接的计入条件。" }));
  await edit(directory, "设计/README.md", text => text + `\n[${name}](阅览器/index.html${href})\n`);
  await edit(directory, topic, text => text + `\n本节提到${name}。\n\n[测试词](../阅览器/index.html${href})\n`);
  await editData(directory, example, data => {
    data.sharedMaterials[material] = { type: "reference", text: "这份材料起初没有在案例被使用。", links: [{ title: name, href }] };
  });
  fails(run(directory, "--check"), /实际写作「测试词」/, /「案例链接测试词」没有在案例或专题中以全名显式链接到词条/);
  await edit(directory, topic, text => text.replace(`\n\n[测试词](../阅览器/index.html${href})\n`, "\n"));
  await editData(directory, example, data => {
    const action = data.chapters[0].phases[0].events[0];
    action.materials = [...(action.materials ?? []), { title: material, ref: material }];
  });
  const generation = run(directory);
  assert.equal(generation.status, 0, generation.stderr);
  assert.equal(run(directory, "--check").status, 0);
});

test("结构错误显示路径和字段，生成命令不会覆盖原数据", async t => {
  const directory = await fixture(t);
  const oldOutput = await readFile(join(directory, generated), "utf8");
  await editData(directory, example, data => {
    const [first, second, third] = data.chapters[0].phases[0].events;
    delete first.who;
    second.changes = [];
    third.changes[0].type = "不存在的效果";
    third.descripton = "拼错的字段";
  });
  fails(run(directory), /案例\.js#\/chapters\/0\/phases\/0\/events\/0 缺少必填字段「who」/,
    /events\/1\/changes/, /events\/2\/changes\/0.*未知/, /未知字段「descripton」/);
  assert.equal(await readFile(join(directory, generated), "utf8"), oldOutput);
});

test("故事时点、实例声明和共享材料行必须有一致的引用", async t => {
  const directory = await fixture(t);
  await editData(directory, example, data => {
    data.stories.anchors.assignment.action = "不存在的开篇动作";
    const [first, second] = data.chapters[0].phases[0].events;
    first.declares = second.declares = ["重复声明01"];
    delete data.sharedMaterials.问诊页面清单.records[0].页面;
  });
  fails(run(directory, "--check"), /故事时点「assignment」/, /重复声明实例「重复声明01」/, /第 1 行与表头不一致/);
});

test("数据无法解析和生成结果过期都给出警告", async t => {
  const directory = await fixture(t);
  await edit(directory, generated, content => content + "\n");
  fails(run(directory, "--check"), /专题数据与 Markdown 不一致/);
  await edit(directory, terms, content => content.replace('"任务与依赖"', '"漏了结束引号'));
  fails(run(directory, "--check"), /数据\/术语\.js 无法读取数据/);
});

test("表行更新和事件送达接受已有记录与原会话", async t => {
  const directory = await fixture(t);
  await editData(directory, example, data => {
    const actions = data.chapters.flatMap(chapter => chapter.phases).flatMap(phase => phase.events);
    const send = actions.find(action => action.id === "唤起代理人处理阻塞");
    send.changes[0].target = "代理人会话02 / Agent 容器输入";
    const update = actions.flatMap(action => action.changes)
      .find(change => change.type === "table" && change.rows?.some(row => row[0] === "~"));
    update.rows.find(row => row[0] === "~")[1] = "尚未声明的记录";
  });
  fails(run(directory, "--check"), /尚未声明的记录.*此前尚未登记/, /送到无归属的会话 代理人会话02/);
});

test("会话收到事件时必须有当前进程，具名的送达进程必须一致", async t => {
  const directory = await fixture(t);
  await editData(directory, example, data => {
    const actions = data.chapters.flatMap(chapter => chapter.phases).flatMap(phase => phase.events);
    const resume = actions.find(action => action.action === "接回原会话并送入值班说明验收请求");
    const message = resume.changes.find(change => change.type === "message");
    const registration = resume.changes.find(change => change.target === "代理人会话表");
    resume.changes.splice(resume.changes.indexOf(registration), 1);
    const later = actions[actions.indexOf(resume) + 1];
    later.changes.unshift(registration);
    const wrongProcess = structuredClone(message);
    wrongProcess.facts.find(([key]) => key === "进程")[1] = "错误进程";
    later.changes.push(wrongProcess);
  });
  fails(run(directory, "--check"), /声称事件已送达，但 代理人会话01 未登记当前进程/,
    /送达进程与 代理人会话01 的当前进程不一致/);
});
