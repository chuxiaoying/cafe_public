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
    ["代理人Skill设计", "代理人 Agent 如何确认流程、制定任务图并处理反馈。"],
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
const checking = process.argv.includes("--check");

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
    return topicHash(topicId, heading);
  }
  return resolved + (heading ? "#" + heading : "");
}

function renderTopic(markdown, id, links, prose, warnings) {
  const used = new Map();
  const headings = [];
  const titles = [];
  const source = "专题/" + id + ".md";
  const parser = new Marked({ gfm: true });
  parser.use({ walkTokens(token) {
    if (["text", "escape"].includes(token.type) && !token.tokens) prose.push(token.text);
  } });
  parser.use({ renderer: {
    html(token) {
      return escapeHtml(token.text);
    },
    heading(token) {
      if (token.depth === 1) titles.push(token.text);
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
      if (href) links.push([href, source, this.parser.parseInline(token.tokens, this.parser.textRenderer)]);
      else warnings.push(`${source} 的链接格式不受支持「${token.href}」`);
      return href ? '<a href="' + escapeHtml(href) + '">' + label + "</a>" : label;
    },
    image(token) {
      const src = readerLink(token.href, id);
      return src && !src.startsWith("#")
        ? '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(token.text) + '">'
        : escapeHtml(token.text);
    },
  } });
  const html = parser.parse(markdown);
  if (titles.length !== 1 || !titles[0].trim()) warnings.push(`${source} 须有一个非空的一级标题`);
  return { title: titles[0], html, headings };
}

async function readDesignData(file, globalName) {
  const text = await readFile(new URL(file, design), "utf8");
  const data = text.trim().match(new RegExp(`^globalThis\\.${globalName}\\s*=\\s*([\\s\\S]+);$`));
  if (!data) throw new Error(`应以 globalThis.${globalName} = …; 包裹 JSON`);
  return JSON.parse(data[1]);
}

const warnings = [];
const files = (await readdir(topicDirectory)).filter(name => name.endsWith(".md"));
for (const file of files) {
  if (!topicIds.has(file.slice(0, -3))) warnings.push(`专题/${file} 未登记到专题目录`);
}
const groups = [];
const links = [];
const prose = [];
for (const [title, entries] of catalog) {
  const topics = [];
  for (const [id, description] of entries) {
    const source = "专题/" + id + ".md";
    if (!files.includes(id + ".md")) {
      warnings.push(`专题目录登记了找不到的文件 ${source}`);
      continue;
    }
    const markdown = await readFile(new URL(id + ".md", topicDirectory), "utf8");
    const { title, html, headings } = renderTopic(markdown, id, links, prose, warnings);
    prose.push(description);
    topics.push({ id, title, description, source, html, headings });
  }
  groups.push({ title, topics });
}
const sources = {};
for (const [key, file, name] of [
  ["caseData", "数据/案例.js", "cafeTimelineData"],
  ["terms", "数据/术语.js", "cafeDesignTerms"],
  ["knowledge", "数据/常识.js", "cafeDesignKnowledge"],
]) {
  try {
    sources[key] = await readDesignData(file, name);
  } catch (error) {
    warnings.push(`[结构] ${file} 无法读取数据（${error.message}）`);
  }
}
if (Object.keys(sources).length === 3) warnings.push(...await checkDesign(design, groups, links, prose, sources));

const content = "// 由工具/生成专题数据.js 从专题 Markdown 生成。\nglobalThis.cafeDesignTopics = " +
  JSON.stringify(groups, null, 2) + ";\n";
if (checking && !warnings.length) {
  try {
    if (await readFile(output, "utf8") !== content) warnings.push("专题数据与 Markdown 不一致，请运行 npm run generate。");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    warnings.push("找不到生成的 数据/专题.js，请运行 npm run generate。");
  }
}
if (warnings.length) {
  for (const warning of warnings) console.error("warning: " + warning);
  console.error(`设计门禁未通过（${warnings.length} warning）`);
  process.exitCode = 1;
} else {
  if (!checking) await writeFile(output, content);
  console.log("设计门禁通过（0 warning）");
}
