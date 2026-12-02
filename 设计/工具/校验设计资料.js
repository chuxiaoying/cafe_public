import { access, readFile } from "node:fs/promises";
import { Marked } from "marked";
import "../数据/案例.js";
import "../数据/术语.js";
import "../数据/常识.js";

function checkEventDelivery(entry, tables, path, problems) {
  const find = (table, name) => tables.get(table)?.get(JSON.stringify([name]));
  for (const { type, target, facts } of entry.changes) {
    if (type !== "message" || !target.endsWith(" / Agent 容器输入")) continue;
    const [session] = target.split(" / ");
    const fields = new Map(facts);
    const total = fields.get("总任务");
    const events = fields.get("任务事件")?.split("、") ?? [];
    const context = `${path} / ${entry.action}`;
    const task = find("任务表", total);
    if (!find("代理人会话表", session) || task?.get("类型") !== "总任务" || task.get("代理人会话") !== session) {
      problems.push(`${context} 将 ${total ?? "未注明的总任务"} 的事件送到无归属的会话 ${session}`);
    }
    if (!events.length) problems.push(`${context} 送达消息缺少原任务事件`);
    if (events.length !== new Set(events).size) problems.push(`${context} 在同一轮重复列出任务事件`);
    for (const event of events) {
      const record = find("任务事件表", event);
      if (!record) {
        problems.push(`${context} 使用了尚未登记的任务事件 ${event}`);
        continue;
      }
      let node = record.get("任务编号");
      const visited = new Set();
      while (node && node !== total && !visited.has(node)) {
        visited.add(node);
        node = find("任务表", node)?.get("上级任务");
      }
      if (!total || node !== total) problems.push(`${context} 的 ${event} 不属于 ${total ?? "所述总任务"}`);
    }
  }
}

function checkCaseRows(chapters, stories, sharedMaterials, problems) {
  const actions = new Map(chapters.map(chapter => [
    chapter.id, chapter.phases.flatMap(phase => phase.events),
  ]));
  const all = [...actions.values()].flat();
  const detached = new Set();
  for (const line of stories.lines) {
    for (const source of line.sources.filter(source => source.takeFromParent)) {
      const entries = actions.get(source.chapter) ?? [];
      const findAnchor = id => {
        const anchor = stories.anchors[id];
        return anchor?.source === source.chapter
          ? entries.findIndex(entry => (entry.id ?? entry.action) === anchor.action)
          : -1;
      };
      const first = source.after ? findAnchor(source.after) + 1 : 0;
      const end = source.before ? findAnchor(source.before) : entries.length;
      if ((source.after && first === 0) || end <= first) {
        problems.push(`${line.title} 找不到主线分叉或返回动作`);
        continue;
      }
      for (const entry of entries.slice(first, end)) detached.add(entry);
    }
  }

  const paths = [["含支线的案例顺序", all]];
  if (detached.size) paths.push(["跳过分叉的主线", all.filter(entry => !detached.has(entry))]);
  for (const [path, entries] of paths) {
    const tables = new Map();
    for (const entry of entries) {
      for (const change of entry.changes.filter(change => change.type === "table")) {
        const { target, columns, rowsFrom } = change;
        const rows = change.rows ?? sharedMaterials[rowsFrom]?.edges?.map(({ from, to, mode, condition }) =>
          ["+", to, from, mode, condition]) ?? [];
        const keyFields = target === "任务依赖表" ? 2 : 1;
        if (!tables.has(target)) tables.set(target, new Map());
        const table = tables.get(target);

        for (const [op, ...values] of rows) {
          const key = JSON.stringify(values.slice(0, keyFields));
          const context = `${path} / ${entry.action} / ${target} ${key}`;
          const previous = table.get(key);
          if (values.length !== columns.length) problems.push(`${context} 的值与列数不符`);
          if (target === "任务事件表" && op !== "+") {
            problems.push(`${context} 只能追加事件`);
            continue;
          }
          if (op === "+" ? previous : !previous) {
            problems.push(`${context} ${op === "+" ? "重复新增" : "此前尚未登记"}`);
            continue;
          }
          if (op === "-") {
            table.delete(key);
            continue;
          }
          const fields = previous ?? new Map();
          for (const [index, value] of values.entries()) {
            const field = columns[index];
            if (Array.isArray(value)) {
              const [before, after] = value;
              if (fields.has(field) && fields.get(field) !== before) problems.push(`${context} 的「${field}」旧值与上一步不一致`);
              fields.set(field, after);
            } else {
              fields.set(field, value);
            }
          }
          table.set(key, fields);
        }
      }
      checkEventDelivery(entry, tables, path, problems);
    }
  }
}

export async function checkDesign(design, groups, topicLinks) {
  const { overview, stories, actors, chapters, sharedMaterials, views } = globalThis.cafeTimelineData;
  const topics = new Map(groups.flatMap(group => group.topics.map(topic => [topic.id, topic])));
  const reader = new URL("index.html", design);
  const implementation = new URL("../实现/", design).pathname;
  const routes = new Set(["case", "topics", "terms", "knowledge"]);
  const problems = [];
  const links = [...topicLinks];
  const spellings = new Map();
  const caseTableNames = new Set();
  const tableTerms = new Set();
  const termTableExamples = new Map();

  for (const [kind, catalog] of [["term", globalThis.cafeDesignTerms], ["knowledge", globalThis.cafeDesignKnowledge]]) {
    for (const group of catalog) {
      routes.add(kind + "-group/" + group.title);
      for (const { name, aliases = [], topics: related = [], caseTable } of group.entries) {
        const route = kind + "/" + name;
        routes.add(route);
        if (group.showCaseTables) {
          tableTerms.add(name);
          if (!name.endsWith("表")) problems.push("数据表词条「" + name + "」须以「表」结尾");
          if (aliases.length) problems.push("数据表词条「" + name + "」只使用完整表名");
        }
        if (caseTable) termTableExamples.set(name, caseTable);
        for (const spelling of [name, ...aliases]) {
          const key = spelling.normalize("NFKC").toLowerCase();
          if (spellings.has(key)) problems.push(`${route} 与 ${spellings.get(key)} 共用写法「${spelling}」`);
          spellings.set(key, route);
        }
        for (const id of related) if (!topics.has(id)) problems.push(`${name} 引用了未登记的专题 ${id}`);
      }
    }
  }

  for (const topic of topics.values()) {
    const route = "topic/" + topic.id;
    routes.add(route);
    for (const { anchor } of topic.headings) routes.add(route + "/" + anchor);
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
        const { who, action: name, id = name, topics: related = [], materials = [], screens = [], changes } = action;
        const context = `${chapter.title} / ${name}`;
        routes.add(["action", chapter.id, who, id].join("/"));
        if (!Object.hasOwn(actors, who)) problems.push(`${context} 使用了未登记的主体 ${who}`);
        for (const { href, title } of related) links.push([href, context, title]);
        for (const { ref } of materials) {
          if (ref && !Object.hasOwn(sharedMaterials, ref)) problems.push(`${context} 缺少材料 ${ref}`);
        }
        for (const { view } of screens) {
          if (!Object.hasOwn(views, view)) problems.push(`${context} 缺少设计稿 ${view}`);
        }
        for (const change of changes) {
          if (change.type !== "table") continue;
          if (!caseTableNames.has(change.target) && !change.target.endsWith("表")) {
            problems.push(context + " 中的数据表「" + change.target + "」须以「表」结尾");
          }
          caseTableNames.add(change.target);
          if (change.rowsFrom && sharedMaterials[change.rowsFrom]?.type !== "dependencies") {
            problems.push(`${context} 缺少依赖材料 ${change.rowsFrom}`);
          }
        }
      }
    }
  }

  for (const [name, table] of termTableExamples) {
    if (!caseTableNames.has(table)) problems.push("词条「" + name + "」引用了案例中不存在的表「" + table + "」");
  }
  for (const table of caseTableNames) {
    if (!routes.has("term/" + table)) routes.add("term-table/" + table);
    else if (!tableTerms.has(table)) problems.push("数据表词条「" + table + "」应在「数据表」分组");
  }

  for (const block of [...overview, ...Object.values(sharedMaterials)]) {
    for (const { href, title } of block.links ?? []) links.push([href, "案例概览或共享材料", title]);
  }
  const markdown = new Marked();
  const parser = new markdown.Parser();
  markdown.walkTokens(markdown.lexer(await readFile(new URL("README.md", design), "utf8")), token => {
    if (token.type === "link") {
      links.push([token.href, "README.md", parser.parseInline(token.tokens, parser.textRenderer)]);
    }
  });

  for (const [href, context, label] of links) {
    const url = new URL(href, reader);
    if (url.protocol !== "file:") continue;
    const page = new URL(url);
    page.hash = "";
    const route = page.href === reader.href && url.hash ? decodeURIComponent(url.hash.slice(1)) : "";
    const termName = route.match(/^(?:term|term-table)\/(.+)$/)?.[1];
    const named = spellings.get(label?.trim().normalize("NFKC").toLowerCase());
    if (page.pathname === implementation.slice(0, -1) || page.pathname.startsWith(implementation)) {
      problems.push(`${context} 引用了实现区 ${href}`);
    } else if (route && !routes.has(route)) {
      problems.push(`${context} 无法定位 ${route}`);
    } else if (termName && label?.trim() !== termName) {
      problems.push(`${context} 中指向词条「${termName}」的链接应写作「${termName}」，实际写作「${label}」`);
    } else if (route.startsWith("knowledge/") && named && route !== named) {
      problems.push(`${context} 中「${label}」应链接到 ${named}，实际链接到 ${route}`);
    } else {
      try { await access(page); } catch { problems.push(`${context} 找不到 ${href}`); }
    }
  }

  checkCaseRows(chapters, stories, sharedMaterials, problems);
  if (problems.length) throw new Error("设计资料校验失败\n" + problems.map(problem => "- " + problem).join("\n"));
}
