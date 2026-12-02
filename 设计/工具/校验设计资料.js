import { access, readFile } from "node:fs/promises";
import { Marked } from "marked";
import "../数据/案例.js";
import "../数据/术语.js";
import "../数据/常识.js";

export async function checkDesign(design, groups) {
  const { overview, stories, actors, chapters, sharedMaterials, views } = globalThis.cafeTimelineData;
  const topics = new Map(groups.flatMap(group => group.topics.map(topic => [topic.id, topic])));
  const reader = new URL("index.html", design);
  const implementation = new URL("../实现/", design).pathname;
  const routes = new Set(["case", "topics", "terms", "knowledge"]);
  const problems = [];
  const links = [];
  const spellings = new Map();
  const termNames = new Set(globalThis.cafeDesignTerms.flatMap(group => group.entries.map(entry => entry.name)));

  for (const [kind, catalog] of [["term", globalThis.cafeDesignTerms], ["knowledge", globalThis.cafeDesignKnowledge]]) {
    for (const group of catalog) {
      routes.add(kind + "-group/" + group.title);
      for (const { name, aliases = [], topics: related = [] } of group.entries) {
        routes.add(kind + "/" + name);
        for (const spelling of [name, ...aliases]) {
          const key = spelling.normalize("NFKC").toLowerCase();
          if (spellings.has(key)) problems.push(`${name} 与 ${spellings.get(key)} 共用写法「${spelling}」`);
          spellings.set(key, name);
        }
        for (const id of related) if (!topics.has(id)) problems.push(`${name} 引用了未登记的专题 ${id}`);
      }
    }
  }

  for (const topic of topics.values()) {
    const route = "topic/" + topic.id;
    routes.add(route);
    for (const { anchor } of topic.headings) routes.add(route + "/" + anchor);
    for (const [, href] of topic.html.matchAll(/<a href="([^"]+)"/g)) links.push([href, topic.source]);
  }

  for (const id of Object.keys(stories.anchors)) routes.add("point-" + id);
  for (const line of stories.lines) {
    routes.add("story-" + line.id);
    for (const { stage } of line.sources) if (stage) routes.add("handoff-" + stage.id);
  }
  for (const chapter of chapters) {
    routes.add("chapter-" + chapter.id);
    for (const phase of chapter.phases) {
      for (const action of phase.events) {
        const { who, action: name, topics: related = [], materials = [], screens = [], changes } = action;
        const context = `${chapter.title} / ${name}`;
        routes.add(["action", chapter.id, who, name].join("/"));
        if (!Object.hasOwn(actors, who)) problems.push(`${context} 使用了未登记的主体 ${who}`);
        for (const { href } of related) links.push([href, context]);
        for (const { ref } of materials) {
          if (ref && !Object.hasOwn(sharedMaterials, ref)) problems.push(`${context} 缺少材料 ${ref}`);
        }
        for (const { view } of screens) {
          if (!Object.hasOwn(views, view)) problems.push(`${context} 缺少设计稿 ${view}`);
        }
        for (const change of changes) {
          if (change.type !== "table") continue;
          if (!termNames.has(change.target)) problems.push(`${context} 中的表「${change.target}」缺少词条`);
          if (change.rowsFrom && sharedMaterials[change.rowsFrom]?.type !== "dependencies") {
            problems.push(`${context} 缺少依赖材料 ${change.rowsFrom}`);
          }
        }
      }
    }
  }

  for (const block of [...overview, ...Object.values(sharedMaterials)]) {
    for (const { href } of block.links ?? []) links.push([href, "案例概览或共享材料"]);
  }
  const markdown = new Marked();
  markdown.walkTokens(markdown.lexer(await readFile(new URL("README.md", design), "utf8")), token => {
    if (token.type === "link") links.push([token.href, "README.md"]);
  });

  for (const [href, context] of links) {
    const url = new URL(href, reader);
    if (url.protocol !== "file:") continue;
    const page = new URL(url);
    page.hash = "";
    if (page.pathname === implementation.slice(0, -1) || page.pathname.startsWith(implementation)) {
      problems.push(`${context} 引用了实现区 ${href}`);
    } else if (page.href === reader.href && url.hash && !routes.has(decodeURIComponent(url.hash.slice(1)))) {
      problems.push(`${context} 无法定位 ${decodeURIComponent(url.hash)}`);
    } else {
      try { await access(page); } catch { problems.push(`${context} 找不到 ${href}`); }
    }
  }

  if (problems.length) throw new Error("设计资料校验失败\n" + problems.map(problem => "- " + problem).join("\n"));
}
