import { access, readFile } from "node:fs/promises";
import { Marked } from "marked";
import { checkDataShapes } from "./校验数据结构.js";
import { checkTermUse } from "./校验术语使用.js";
import { checkInstanceBirths } from "./校验实例出生点.js";

function checkStoryReferences(chapters, stories, actors, problems) {
  const chapterActions = new Map(chapters.map(chapter => [
    chapter.id, chapter.phases.flatMap(phase => phase.events.map(action => action.id ?? action.action)),
  ]));
  const storyById = new Map(stories.lines.map(line => [line.id, line]));
  if (chapterActions.size !== chapters.length) problems.push("案例章节编号重复");
  if (storyById.size !== stories.lines.length) problems.push("主线或支线编号重复");
  if (stories.lines.filter(line => !line.parent).length !== 1) problems.push("案例需要且只允许一条主线");
  for (const [id, anchor] of Object.entries(stories.anchors)) {
    const matches = chapterActions.get(anchor.source)?.filter(action => action === anchor.action) ?? [];
    if (matches.length !== 1) problems.push(`故事时点「${id}」在章节「${anchor.source}」中须对应一个动作「${anchor.action}」`);
  }
  for (const id of stories.mainAnchors) {
    if (!Object.hasOwn(stories.anchors, id)) problems.push(`主线引用了未登记的故事时点「${id}」`);
  }
  const stages = new Set();
  for (const line of stories.lines) {
    const seen = new Set([line.id]);
    for (let parent = line.parent; parent; parent = storyById.get(parent).parent) {
      if (!storyById.has(parent) || seen.has(parent)) {
        problems.push(`故事「${line.title}」的上级「${parent}」不存在或形成循环`);
        break;
      }
      seen.add(parent);
    }
    for (const id of [line.entry, line.returnTo].filter(Boolean)) {
      if (!Object.hasOwn(stories.anchors, id)) problems.push(`故事「${line.title}」引用了未登记的故事时点「${id}」`);
    }
    for (const { chapter, after, before, stage } of line.sources) {
      const actions = chapterActions.get(chapter);
      if (!actions) problems.push(`故事「${line.title}」引用了未登记的章节「${chapter}」`);
      const pointIndex = id => {
        const point = stories.anchors[id];
        return actions && point?.source === chapter ? actions.indexOf(point.action) : -1;
      };
      if ((after && pointIndex(after) < 0) || (before && pointIndex(before) < 0) ||
          (actions && (after ? pointIndex(after) + 1 : 0) >= (before ? pointIndex(before) : actions.length))) {
        problems.push(`故事「${line.title}」在章节「${chapter}」的动作范围无效`);
      }
      if (!stage) continue;
      if (stages.has(stage.id)) problems.push(`案例阶段编号「${stage.id}」重复`);
      stages.add(stage.id);
      for (const track of stage.tracks ?? []) {
        for (const actor of track.actors) {
          if (!Object.hasOwn(actors, actor)) problems.push(`阶段「${stage.title}」的分组引用了未登记的主体「${actor}」`);
        }
      }
    }
  }
}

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
    const sessionRow = find("代理人会话表", session);
    if (!sessionRow || task?.get("类型") !== "总任务" || task.get("代理人会话") !== session) {
      problems.push(`${context} 将 ${total ?? "未注明的总任务"} 的事件送到无归属的会话 ${session}`);
    }
    if (sessionRow) {
      const current = sessionRow.get("当前进程");
      if (!current || current === "—") {
        problems.push(`${context} 声称事件已送达，但 ${session} 未登记当前进程`);
      } else if (fields.has("进程") && fields.get("进程") !== current) {
        problems.push(`${context} 的送达进程与 ${session} 的当前进程不一致`);
      }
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
          if (values.slice(0, keyFields).some(value => Array.isArray(value) || String(value).trim() === "")) {
            problems.push(`${context} 的行标识须为非空单值`);
            continue;
          }
          if (op !== "~" && values.some(Array.isArray)) problems.push(`${context} 的旧值和新值仅用于更新行`);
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

export async function checkDesign(design, groups, topicLinks, prose, sources) {
  const { caseData, terms } = sources;
  const problems = checkDataShapes(caseData, terms);
  if (problems.length) return problems;
  const { overview, stories, actors, chapters, sharedMaterials, views } = caseData;
  const topics = new Map(groups.flatMap(group => group.topics.map(topic => [topic.id, topic])));
  const reader = new URL("阅览器/index.html", design);
  let readerHtml;
  try {
    readerHtml = await readFile(reader, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return ["找不到设计阅览器 阅览器/index.html"];
    throw error;
  }
  const templates = new Set([...readerHtml.matchAll(/<template\b[^>]*\sid\s*=\s*["']([^"']+)["']/gi)]
    .map(match => match[1]));
  const implementation = new URL("../实现/", design).pathname;
  const routes = new Set(["case", "topics", "terms"]);
  const links = [...topicLinks];
  const missingTermLinks = new Set();
  const spellings = new Map();
  const caseTableNames = new Set();
  const tableTerms = new Set();
  const termTableExamples = new Map();
  const usedMaterials = new Set();
  const explicitDeclarations = new Set();
  checkStoryReferences(chapters, stories, actors, problems);
  const instances = problems.length ? null : checkInstanceBirths(caseData, problems);
  for (const view of Object.keys(views)) {
    if (!templates.has(view)) problems.push(`网页稿「${view}」缺少阅览器中的对应模板`);
  }
  for (const [name, material] of Object.entries(sharedMaterials)) {
    if (material.type !== "records") continue;
    for (const [index, row] of material.records.entries()) {
      const missing = material.columns.filter(column => !Object.hasOwn(row, column));
      const extra = Object.keys(row).filter(column => !material.columns.includes(column));
      if (missing.length || extra.length) {
        problems.push(`共享材料「${name}」第 ${index + 1} 行与表头不一致` +
          (missing.length ? `，缺少「${missing.join("、")}」` : "") +
          (extra.length ? `，多出「${extra.join("、")}」` : ""));
      }
    }
  }

  for (const group of terms) {
    const groupRoute = "term-group/" + group.title;
    if (routes.has(groupRoute)) problems.push(`词条分组「${group.title}」重名`);
    routes.add(groupRoute);
    for (const { name, aliases = [], topics: related = [], caseTable } of group.entries) {
      const route = "term/" + name;
      routes.add(route);
      missingTermLinks.add(name);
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
      if (phase.events[0].parallel) problems.push(`「${chapter.title} / ${phase.title}」的首个动作缺少可并行的前一步`);
      for (const action of phase.events) {
        const { who, action: name, id = name, topics: related = [], materials = [], screens = [], changes } = action;
        const context = `${chapter.title} / ${name}`;
        const route = ["action", chapter.id, who, id].join("/");
        if (routes.has(route)) problems.push(`${context} 的动作链接重复「${route}」`);
        routes.add(route);
        for (const name of action.declares ?? []) {
          const key = name.toLowerCase();
          if (!instances && explicitDeclarations.has(key)) problems.push(`${context} 重复声明实例「${name}」`);
          explicitDeclarations.add(key);
        }
        if (!Object.hasOwn(actors, who)) problems.push(`${context} 使用了未登记的主体 ${who}`);
        for (const { href, title } of related) links.push([href, context, title]);
        for (const { ref } of materials) {
          if (ref && !Object.hasOwn(sharedMaterials, ref)) problems.push(`${context} 缺少材料 ${ref}`);
          if (ref) usedMaterials.add(ref);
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

  checkTermUse(caseData, terms, caseTableNames, prose, problems);

  for (const block of overview) {
    for (const { href, title } of block.links ?? []) links.push([href, "案例概览", title]);
  }
  for (const [name, material] of Object.entries(sharedMaterials)) {
    for (const { href, title } of material.links ?? []) {
      links.push([href, `案例共享材料「${name}」`, title, usedMaterials.has(name)]);
    }
  }
  const markdown = new Marked();
  const parser = new markdown.Parser();
  markdown.walkTokens(markdown.lexer(await readFile(new URL("README.md", design), "utf8")), token => {
    if (token.type === "link") {
      links.push([token.href, "README.md", parser.parseInline(token.tokens, parser.textRenderer), false]);
    }
  });

  for (const [href, context, label, countsForCoverage = true] of links) {
    let url;
    let fragment;
    try {
      url = new URL(href, context === "README.md" ? design : reader);
      fragment = decodeURIComponent(url.hash.slice(1));
    } catch {
      problems.push(`${context} 的链接格式无效「${href}」`);
      continue;
    }
    if (url.protocol !== "file:") {
      if (!["http:", "https:", "mailto:"].includes(url.protocol)) {
        problems.push(`${context} 的链接格式不受支持「${href}」`);
      }
      continue;
    }
    const page = new URL(url);
    page.hash = "";
    const route = page.href === reader.href ? fragment : "";
    const termName = route.match(/^(?:term|term-table)\/(.+)$/)?.[1];
    if (page.pathname === implementation.slice(0, -1) || page.pathname.startsWith(implementation)) {
      problems.push(`${context} 引用了实现区 ${href}`);
    } else if (route && !routes.has(route)) {
      problems.push(`${context} 无法定位 ${route}`);
    } else if (termName && label?.trim() !== termName) {
      problems.push(`${context} 中指向词条「${termName}」的链接应写作「${termName}」，实际写作「${label}」`);
    } else {
      if (countsForCoverage && route.startsWith("term/")) missingTermLinks.delete(termName);
      const birth = instances?.births.get(label?.trim().toLowerCase());
      if (birth && route && !termName && birth !== instances.targets.get(route)) {
        problems.push(`[实例] ${context} 中「${label}」的链接应指向其出生点 ${instances.actionDetails.get(birth).location}`);
      }
      try { await access(page); } catch { problems.push(`${context} 找不到 ${href}`); }
    }
  }

  for (const name of missingTermLinks) {
    problems.push(`[术语] 数据/术语.js 中的「${name}」没有在案例或专题中以全名显式链接到词条`);
  }
  checkCaseRows(chapters, stories, sharedMaterials, problems);
  return [...new Set(problems)];
}
