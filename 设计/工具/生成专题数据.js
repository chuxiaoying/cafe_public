import { readFile, readdir, writeFile } from "node:fs/promises";
import { posix } from "node:path";
import { Marked } from "marked";
import { checkDesign } from "./校验设计资料.js";

const design = new URL("../", import.meta.url);
const topicDirectory = new URL("专题/", design);
const output = new URL("数据/专题.js", design);
const catalog = [
  ["总体约定", [
    ["工作流行为约定", "跨专题共用的需求与验收结果。"],
    ["代理人Skill设计", "代理人 Agent 如何确认流程、编排任务图并处理反馈。"],
    ["委托与任务上下文", "从团队 SOP 到本次委托，以及分配任务时交给干活 Agent 的材料。"],
  ]],
  ["任务推进", [
    ["任务图与增量调度", "任务的依赖与接线、按清单展开任务、分配任务和更新任务图。"],
    ["门禁与成果验收", "谁来验收、验收哪个版本，以及下游任务何时可以开始。"],
    ["任务反馈与代理人决策", "任务消息如何送达，哪些决定需要人参与。"],
    ["资源调度与配置选择", "哪些账号可用、还有多少名额、怎样选择推理配置。"],
  ]],
  ["运行与交付", [
    ["运行时与会话生命周期", "如何接入 Agent 容器，何时启动或结束进程，以及怎样恢复原会话。"],
    ["Git权限与交付", "仓库授权、推送核对、向用户发出成果和清理分支。"],
    ["恢复取消与收尾", "重启、取消、确认收到成果和结束委托。"],
    ["多用户与任务隔离", "用户、会话、委托和授权如何隔离。"],
    ["运行观测与排障", "如何区分排队、推理、工具和回报问题。"],
  ]],
  ["文档维护", [
    ["时间线设计与校验规则", "案例结构、动作效果和回放检查。"],
  ]],
];
const topicIds = new Set(catalog.flatMap(([, entries]) => entries.map(([id]) => id)));

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function topicHash(id, heading) {
  return "#topic/" + encodeURIComponent(id) + (heading ? "/" + encodeURIComponent(heading) : "");
}

function readerLink(href, id) {
  if (/^(https?:|mailto:)/i.test(href)) return href;
  if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(href)) return "";
  const separator = href.indexOf("#");
  const path = separator < 0 ? href : href.slice(0, separator);
  const heading = separator < 0 ? "" : href.slice(separator + 1);
  if (!path) return topicHash(id, heading);
  const resolved = posix.normalize(posix.join("专题", path));
  if (resolved === "index.html") return heading ? "#" + heading : "#case";
  if (resolved.startsWith("专题/") && resolved.endsWith(".md")) {
    const topicId = posix.basename(resolved, ".md");
    if (!topicIds.has(topicId)) throw new Error("链接的专题未登记：" + href);
    return topicHash(topicId, heading);
  }
  return resolved + (heading ? "#" + heading : "");
}

function renderTopic(markdown, id, links) {
  const used = new Map();
  const headings = [];
  const parser = new Marked({ gfm: true });
  parser.use({ renderer: {
    html(token) {
      return escapeHtml(token.text);
    },
    heading(token) {
      const slug = token.text.trim().toLowerCase().replace(/[^\p{Letter}\p{Number}\p{Mark}_ -]/gu, "").replace(/ /g, "-");
      const count = used.get(slug) ?? 0;
      used.set(slug, count + 1);
      const anchor = count ? slug + "-" + count : slug;
      if (token.depth === 2 || token.depth === 3) headings.push({ anchor, title: token.text, depth: token.depth });
      return "<h" + token.depth + ' id="' + escapeHtml(anchor) + '">' +
        this.parser.parseInline(token.tokens) + "</h" + token.depth + ">\n";
    },
    link(token) {
      const href = readerLink(token.href, id);
      const label = this.parser.parseInline(token.tokens);
      if (href) links.push([href, "专题/" + id + ".md", this.parser.parseInline(token.tokens, this.parser.textRenderer)]);
      return href ? '<a href="' + escapeHtml(href) + '">' + label + "</a>" : label;
    },
    image(token) {
      const src = readerLink(token.href, id);
      return src && !src.startsWith("#")
        ? '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(token.text) + '">'
        : escapeHtml(token.text);
    },
  } });
  return { html: parser.parse(markdown), headings };
}

const files = (await readdir(topicDirectory)).filter(name => name.endsWith(".md"));
if (files.length !== topicIds.size || files.some(name => !topicIds.has(name.slice(0, -3)))) {
  throw new Error("请在工具中的专题目录登记新增或移除的 Markdown。");
}
const groups = [];
const links = [];
for (const [title, entries] of catalog) {
  const topics = [];
  for (const [id, description] of entries) {
    const source = "专题/" + id + ".md";
    const markdown = await readFile(new URL(id + ".md", topicDirectory), "utf8");
    const heading = markdown.match(/^# (.+)$/m)?.[1];
    if (!heading) throw new Error("专题缺少一级标题：" + source);
    topics.push({ id, title: heading, description, source, ...renderTopic(markdown, id, links) });
  }
  groups.push({ title, topics });
}
const content = "// 由工具/生成专题数据.js 从专题 Markdown 生成。\nglobalThis.cafeDesignTopics = " +
  JSON.stringify(groups, null, 2) + ";\n";
await checkDesign(design, groups, links);
if (process.argv.includes("--check")) {
  if (await readFile(output, "utf8") !== content) throw new Error("专题数据需要重新生成，请运行 npm run generate。");
  console.log("专题数据与 Markdown 一致，设计引用校验通过。");
} else {
  await writeFile(output, content);
}
