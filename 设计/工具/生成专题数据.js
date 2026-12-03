import { readFile, readdir, writeFile } from "node:fs/promises";
import { posix } from "node:path";
import { Marked } from "marked";
import { checkDesign } from "./校验设计资料.js";

const design = new URL("../", import.meta.url);
const topicDirectory = new URL("专题/", design);
const output = new URL("数据/专题.js", design);
const catalog = [
  ["总体约定", [
    ["工作流行为约定", "用户的一句话如何成为一份委托，谁可以让工作往下走？"],
    ["代理人Skill设计", "为什么这次先和用户核对流程，下次却可以直接使用原约定？"],
    ["Agent启动与上下文加载", "各类 Agent 第一轮须拿到什么，会话接续或压缩后怎样保留必需上下文？"],
    ["委托与任务上下文", "团队手册、这次的 PRD 和某个干活 Agent 拿到的输入，各包含什么？"],
  ]],
  ["任务推进", [
    ["任务图与增量调度", "同页可以先做、整组必须等，更新任务图后哪些工作还有效？"],
    ["门禁与成果验收", "谁验过哪份成果，什么证据足以让下游开始？"],
    ["任务反馈与代理人决策", "缺项怎样送回原会话，迟到的答复还能用于哪些任务？"],
    ["资源调度与配置选择", "哪些推理配置能接这项工作，选哪组会更早完成？"],
  ]],
  ["运行与交付", [
    ["一体机目录规划", "程序、配置、任务数据和会话放在哪，重启与升级时哪些内容要保留？"],
    ["运行时与会话生命周期", "账号何时有进程，任务和代理人的会话何时归档或恢复？"],
    ["Git权限与交付", "谁可以写哪个分支，推送回报丢失还能交什么？"],
    ["恢复取消与收尾", "重启从哪继续，取消怎样生效，交付后何时能结束整单？"],
    ["多用户与任务隔离", "两人共用一台主机和账号，一人取消会影响谁？"],
    ["运行观测与排障", "工作没动，怎样区分在等材料、等账号还是已经在运行？"],
  ]],
  ["文档维护", [
    ["时间线设计与校验规则", "怎样检查每个动作的来由、效果，以及专题能否回答新的现场问题？"],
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
  if (resolved === "阅览器/index.html") return heading ? "#" + heading : "#case";
  if (resolved.startsWith("专题/") && resolved.endsWith(".md")) {
    const topicId = posix.basename(resolved, ".md");
    return topicHash(topicId, heading);
  }
  return posix.relative("/设计/阅览器", posix.join("/设计", resolved)) + (heading ? "#" + heading : "");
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
      const annotation = /^<!-- 预期 (.+) -->$/.exec(token.text);
      if (annotation) {
        prose.push(annotation[1]);
        return '<span class="lifecycle-row-note" role="note"><span aria-hidden="true">↳</span> 预期 ' +
          escapeHtml(annotation[1]) + "</span>";
      }
      return escapeHtml(token.text);
    },
    blockquote({ tokens }) {
      const blocks = tokens.filter(token => token.type !== "space");
      if (blocks.length !== 3 || blocks[0].type !== "paragraph" || blocks[1].type !== "table" ||
          blocks[2].type !== "code" || blocks[2].lang !== "reality") return false;

      const [tableName, table, transcript] = blocks;
      const terminal = transcript.text.split("\n").map(line => {
        if (line.startsWith("$ ")) {
          return '<span class="terminal-command"><span class="terminal-prompt">$ </span>' +
            escapeHtml(line.slice(2)) + "</span>";
        }
        if (line.startsWith("! ")) {
          return '<mark class="reality-diff">' + escapeHtml(line) + "</mark>";
        }
        return escapeHtml(line);
      }).join("\n");
      return '<div class="lifecycle-check">' +
        '<div class="lifecycle-expectation"><div class="lifecycle-label">' +
        this.parser.parseInline(tableName.tokens) + "</div>" +
        this.parser.parse([table]) + "</div>" +
        '<div class="lifecycle-reality"><div class="lifecycle-label">现场 · 终端</div>' +
        '<div class="terminal-transcript"><pre><code>' + terminal + "</code></pre></div></div></div>\n";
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
]) {
  try {
    sources[key] = await readDesignData(file, name);
  } catch (error) {
    warnings.push(`[结构] ${file} 无法读取数据（${error.message}）`);
  }
}
if (Object.keys(sources).length === 2) warnings.push(...await checkDesign(design, groups, links, prose, sources));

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
