if (!globalThis.cafeTimelineData || !globalThis.cafeDesignTopics || !globalThis.cafeDesignTerms || !globalThis.cafeDesignKnowledge) {
  document.getElementById("data-error").hidden = false;
  throw new Error("设计数据未能加载");
}

const { overview: overviewContent, actors, chapters, sharedMaterials, stories, views } = cafeTimelineData;
const tree = document.getElementById("case-tree");
const detail = document.getElementById("detail");
const detailBody = document.getElementById("detail-body");
const position = document.getElementById("detail-position");
const navigator = document.getElementById("navigator");
const navigatorBody = document.getElementById("navigator-body");
const navigatorTitle = document.getElementById("navigator-title");
const referenceNav = document.getElementById("reference-nav");
const filter = document.getElementById("filter");
const filterInput = document.getElementById("filter-input");
const filterLabel = document.getElementById("filter-label");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const focusBack = document.getElementById("focus-back");
const focusForward = document.getElementById("focus-forward");
const close = document.getElementById("close-detail");
const webDesignDialog = document.getElementById("web-design-dialog");
const webDesignTitle = document.getElementById("web-design-title");
const webDesignFull = document.getElementById("web-design-full");
const modeLinks = [...document.querySelectorAll(".mode-nav a")];
const caseTab = document.getElementById("case-tab");
const mobile = matchMedia("(max-width: 740px)");
const sessionKey = "cafe-design-reader:" + location.pathname;
const focusHistoryKey = sessionKey + ":focus-history";
const events = [];
const caseRoutes = new Map();
const topicById = new Map(cafeDesignTopics.flatMap(group => group.topics.map(topic => [topic.id, topic])));
const termsByName = new Map(cafeDesignTerms.flatMap(group => group.entries.map(entry => [entry.name, entry])));
const knowledgeByName = new Map(cafeDesignKnowledge.flatMap(group => group.entries.map(entry => [entry.name, entry])));
const previousTermRoutes = new Map([
  ["用户", topicRoute("多用户与任务隔离", "身份和归属")],
  ["门禁", topicRoute("门禁与成果验收", "验收条件与证据")],
  ["当前进程", topicRoute("运行时与会话生命周期", "会话与进程")],
  ["运行观测", topicRoute("运行观测与排障")],
  ["待决定事项", topicRoute("任务反馈与代理人决策", "谁作决定")],
  ["候补配置", topicRoute("资源调度与配置选择", "先检查哪些配置可用再按策略排序")],
  ["Agent 运行时", termRoute("Agent 容器")],
  ["代理人", termRoute("代理人 Agent")],
  ["worker", termRoute("干活 Agent")],
  ["执行配置", termRoute("推理配置")],
  ["执行记录表", topicRoute("运行时与会话生命周期", "当前运行与任务事件")],
  ["运行记录表", topicRoute("运行时与会话生命周期", "当前运行与任务事件")],
  ["交付候选版本", topicRoute("门禁与成果验收", "从验收到签收")],
  ["任务事件处理表", topicRoute("任务反馈与代理人决策", "事件与送达")],
  ["会话待办", topicRoute("任务反馈与代理人决策", "事件与送达")],
  ["会话待办表", topicRoute("任务反馈与代理人决策", "事件与送达")],
  ["实例化", topicRoute("任务图与增量调度", "任务图怎样表达依赖")],
  ["派工", topicRoute("任务图与增量调度", "更新任务图与分配任务")],
  ["放行", topicRoute("门禁与成果验收", "验收条件与证据")],
  ["投递", topicRoute("恢复取消与收尾", "首轮规则--取消和完成")],
  ["签收", topicRoute("恢复取消与收尾", "首轮规则--取消和完成")],
  ["取消", topicRoute("恢复取消与收尾", "首轮规则--取消和完成")],
]);

const previousCaseRoutes = new Map([
  [actionRoute("delivery", "任务监视器", "汇集两个关于历史编辑的回报"), actionRoute("delivery", "Cafe 服务", "唤起代理人处理阻塞")],
  [actionRoute("delivery", "代理人", "读取阻塞和关联回报"), actionRoute("delivery", "代理人", "向用户确认历史记录可否编辑")],
  [actionRoute("delivery", "代理人", "读取后端接口用例的失败回报"), actionRoute("delivery", "代理人", "为后端开发安排一次修复重试")],
  [actionRoute("delivery", "代理人", "读取交付与验收记录"), actionRoute("delivery", "代理人", "向用户交付 App 与复验步骤")],
  [actionRoute("cooperation", "任务监视器04", "向执行26发送停止信号"), actionRoute("cooperation", "任务监视器04", "请干活 Agent 26 保存草稿并退出")],
]);

const previousTopicSections = new Map([
  ["门禁与成果验收/门禁的来源", topicRoute("门禁与成果验收", "验收条件与证据")],
  ["运行时与会话生命周期/cafe-与-agent-运行时的分工", topicRoute("运行时与会话生命周期", "cafe-与-agent-容器的分工")],
  ["代理人Skill设计/代理人怎样学会用-cafe-做事", topicRoute("代理人Skill设计", "代理人-agent-怎样学会用-cafe-做事")],
  ["任务反馈与代理人决策/改图后收到旧提问的答复", topicRoute("任务反馈与代理人决策", "任务图更新后收到旧提问的答复")],
  ["任务图与增量调度/改图与派工", topicRoute("任务图与增量调度", "更新任务图与分配任务")],
  ["任务图与增量调度/手册排版中的改图样例", topicRoute("任务图与增量调度", "手册排版中怎样更新任务图")],
  ["委托与任务上下文/每次派工给-worker-什么", topicRoute("委托与任务上下文", "把任务交给干活-agent-时要提供什么")],
  ["恢复取消与收尾/接续同时看任务和成果", topicRoute("恢复取消与收尾", "重启后先核对任务和成果")],
  ["恢复取消与收尾/投递后继续处理非必做工作", topicRoute("恢复取消与收尾", "成果发出后继续处理非必做工作")],
  ["时间线设计与校验规则/5-放行顺序与任务图和验收记录一致", topicRoute("时间线设计与校验规则", "5-任务开工顺序与任务图和验收记录一致")],
  ["资源调度与配置选择/首轮规则--接纳与公平", topicRoute("资源调度与配置选择", "首轮规则--何时可以开始名额怎样分配")],
  ["资源调度与配置选择/普通竞争的待决问题", topicRoute("资源调度与配置选择", "名额不足时先让谁开始")],
  ["资源调度与配置选择/等待代理人决定的-worker-如何让位", topicRoute("资源调度与配置选择", "等待代理人-agent-决定的干活-agent-如何让位")],
  ["资源调度与配置选择/观测耗时与资格", topicRoute("资源调度与配置选择", "怎样测耗时检查配置是否可用")],
  ["门禁与成果验收/改图与-worker-运行或验收同时发生", topicRoute("门禁与成果验收", "更新任务图与干活-agent-运行或验收同时发生")],
]);

function stored(storage, operation, key, value) {
  try {
    return window[storage][operation](key, value);
  } catch {
    return null;
  }
}

let saved = {};
try { saved = JSON.parse(stored("sessionStorage", "getItem", sessionKey)) || {}; } catch {}
const expanded = new Set(Array.isArray(saved.expanded) ? saved.expanded : ["#case"]);
let activeView;
let selectedCase;
let caseHash;
let activeReference;
const queries = { topics: "", terms: "", knowledge: "" };
let focusEntries = [];
let focusIndex = -1;
try {
  const savedHistory = JSON.parse(stored("sessionStorage", "getItem", focusHistoryKey));
  if (Array.isArray(savedHistory?.entries) && Number.isInteger(savedHistory.index) &&
      savedHistory.index >= 0 && savedHistory.index < savedHistory.entries.length &&
      savedHistory.entries.every(entry => typeof entry?.hash === "string" && entry.hash.startsWith("#") &&
        typeof entry.query === "string")) {
    for (const [index, entry] of savedHistory.entries.entries()) {
      const hash = resolveViewHash(entry.hash);
      if (focusEntries.at(-1)?.hash !== hash) focusEntries.push({ hash, query: entry.query, content: entry.content === true });
      if (index === savedHistory.index) {
        focusIndex = focusEntries.length - 1;
        focusEntries[focusIndex].query = entry.query;
      }
    }
  }
} catch {}

function topicRoute(id, heading) {
  return "#topic/" + encodeURIComponent(id) + (heading ? "/" + encodeURIComponent(heading) : "");
}

function actionRoute(chapter, who, action) {
  return "#action/" + [chapter, who, action].map(encodeURIComponent).join("/");
}

function termRoute(name) {
  return "#term/" + encodeURIComponent(name);
}

function glossaryEntryRoute(entry) {
  return entry.caseHash ? "#term-table/" + encodeURIComponent(entry.name) : termRoute(entry.name);
}

function termGroupRoute(title) {
  return "#term-group/" + encodeURIComponent(title);
}

function knowledgeRoute(name) {
  return "#knowledge/" + encodeURIComponent(name);
}

function knowledgeGroupRoute(title) {
  return "#knowledge-group/" + encodeURIComponent(title);
}

function decoded(value) {
  try { return decodeURIComponent(value); } catch { return value; }
}

function modeFor(hash) {
  if (hash === "#topics" || hash.startsWith("#topic/")) return "topics";
  if (hash === "#terms" || hash.startsWith("#term/") || hash.startsWith("#term-group/") || hash.startsWith("#term-table/")) return "terms";
  if (hash === "#knowledge" || hash.startsWith("#knowledge/") || hash.startsWith("#knowledge-group/")) return "knowledge";
  return "case";
}

function saveFocusHistory() {
  stored("sessionStorage", "setItem", focusHistoryKey, JSON.stringify({ entries: focusEntries, index: focusIndex }));
}

function recordFocus(hash, content = false) {
  const query = queries[modeFor(hash)] ?? "";
  if (focusEntries[focusIndex]?.hash === hash) {
    Object.assign(focusEntries[focusIndex], { query, content });
  } else {
    focusEntries.splice(focusIndex + 1, focusEntries.length, { hash, query, content });
    focusIndex = focusEntries.length - 1;
  }
  saveFocusHistory();
  syncControls();
}

function moveFocusHistory(direction) {
  const index = focusIndex + direction;
  const entry = focusEntries[index];
  if (!entry) return;
  if (webDesignDialog.open) webDesignDialog.close();
  focusIndex = index;
  saveFocusHistory();
  history.replaceState(null, "", entry.hash);
  showView(entry.hash, { fromHistory: true });
}

function linkTo(title, href) {
  return renderLink({ title, href });
}

function putCaseRoute(hash, node) {
  if (caseRoutes.has(hash)) throw new Error("重复的案例节点：" + hash);
  caseRoutes.set(hash, node);
}

function makeNode(parent, kind, title, hash, extra = {}) {
  const node = { parent, kind, title, hash, children: [], ...extra };
  if (parent) parent.children.push(node);
  putCaseRoute(hash, node);
  return node;
}

const chapterEvents = new Map(chapters.map(chapter => {
  let time = 0;
  return [chapter.id, chapter.phases.flatMap((phase, phaseIndex) => phase.events.map(entry => {
    if (!entry.parallel) time++;
    const phaseId = (chapter.id === "delivery" ? "phase-" : chapter.id + "-phase-") + (phaseIndex + 1);
    const { who, action, id = action } = entry;
    const event = { materials: [], ...entry, time, phase, phaseId, chapter, index: events.length,
      changes: entry.changes.map(changeArguments),
      hash: actionRoute(chapter.id, who, id) };
    events.push(event);
    return event;
  }))];
}));

const caseTables = new Map();
for (const { hash, changes } of events) {
  for (const [kind, name] of changes) {
    if (kind === "table" && !caseTables.has(name)) caseTables.set(name, { name, caseHash: hash });
  }
}
const caseOnlyTables = [...caseTables.values()].filter(table => !termsByName.has(table.name));
const caseTableLookup = new Map(caseOnlyTables.map(table => [table.name.toLowerCase(), table]));
const glossaryGroups = cafeDesignTerms.map(group => group.showCaseTables
  ? { ...group, entries: [...group.entries, ...caseOnlyTables] }
  : group);

const caseInstances = new Map();
function addInstance(name, declaration) {
  const key = name.toLowerCase();
  if (!caseInstances.has(key)) caseInstances.set(key, declaration);
  else if (caseInstances.get(key)?.hash !== declaration.hash) caseInstances.set(key, null);
}

for (const event of events) {
  for (const name of event.declares ?? []) addInstance(name, event);
  for (const [form, target, fields, records] of event.changes) {
    if (form === "runtime") {
      for (const [sign, name, facts] of [fields, records]) {
        if (sign !== "+") continue;
        addInstance(name, event);
        const run = facts.find(([key]) => key === "运行编号")?.[1];
        if (run) addInstance(run, event);
      }
    }
    // 依赖行的两端引用已登记的任务。
    if (form !== "table" || target === "任务依赖表") continue;
    for (const [sign, name] of records) {
      if (sign === "+" && typeof name === "string") addInstance(name, event);
    }
  }
}
for (const [id, { name = id, instance = name }] of Object.entries(actors)) {
  const declaration = caseInstances.get(instance.toLowerCase());
  if (declaration) {
    addInstance(id, declaration);
    addInstance(name, declaration);
  }
}

function instanceLink(name, label = name) {
  const declaration = caseInstances.get(name.toLowerCase());
  if (!declaration) return element("span", "", label);
  const link = element("a", "instance-link", label);
  link.href = declaration.hash;
  link.dataset.instance = name;
  link.title = "查看声明 · " + declaration.action;
  if (name !== label) link.setAttribute("aria-label", name + " · 查看声明");
  return link;
}

const points = Object.fromEntries(Object.entries(stories.anchors).map(([id, { source, action }]) => {
  const matches = chapterEvents.get(source).filter(event => (event.id ?? event.action) === action);
  if (matches.length !== 1) throw new Error("无法定位故事时点：" + id);
  return [id, matches[0]];
}));

function sourceEvents(source) {
  const entries = chapterEvents.get(source.chapter);
  const first = source.after ? entries.indexOf(points[source.after]) + 1 : 0;
  const end = source.before ? entries.indexOf(points[source.before]) : entries.length;
  if ((source.after && first === 0) || end <= first) throw new Error("无法定位故事范围：" + source.chapter);
  return entries.slice(first, end);
}

function buildStory(story, parent) {
  const hash = parent ? "#story-" + story.id : "#case";
  const node = makeNode(parent, parent ? "branch" : "story", story.title, hash, { story });
  if (!parent) putCaseRoute("#story-" + story.id, node);
  const branches = stories.lines.filter(line => line.parent === story.id);
  const detached = new Set(branches.flatMap(branch => branch.sources.filter(source => source.takeFromParent).flatMap(sourceEvents)));
  let elapsed = 0;
  for (const source of story.sources) {
    const entries = sourceEvents(source).filter(event => !detached.has(event));
    const stage = source.stage;
    const outer = stage ? makeNode(node, "stage", stage.title, "#handoff-" + stage.id, { note: stage.bridge }) : node;
    let phaseNode;
    let timeNode;
    for (const [index, event] of entries.entries()) {
      const tick = String(event.time + (stage ? elapsed : 0)).padStart(2, "0");
      if (event.phase !== entries[index - 1]?.phase) {
        const prefix = source.chapter === "installation" ? event.chapter.label + " · " : "";
        const phaseHash = source.takeFromParent ? hash + "/过程" : "#" + event.phaseId;
        phaseNode = makeNode(outer, "phase", prefix + event.phase.title, phaseHash);
        timeNode = undefined;
      }
      if (event.time !== entries[index - 1]?.time) {
        timeNode = entries[index + 1]?.time === event.time
          ? makeNode(phaseNode, "parallel", "并行", phaseNode.hash + "/parallel-" + tick, { tick })
          : undefined;
      }
      const track = stage?.tracks?.find(lane => lane.actors.includes(event.who))?.label;
      const action = makeNode(timeNode || phaseNode, "action", event.action, event.hash, { event, tick, track });
      if (index === 0 && !source.takeFromParent) putCaseRoute("#chapter-" + source.chapter, action);
      for (const [id, point] of Object.entries(points)) {
        if (event === point) putCaseRoute("#point-" + id, action);
      }
      for (const branch of branches.filter(item => points[item.entry] === event)) buildStory(branch, action);
    }
    if (stage) elapsed += entries.at(-1).time;
  }
  return node;
}

const rootStory = buildStory(stories.lines.find(line => !line.parent), null);
const nodes = new Map();
const kindNames = { story: "主线", branch: "支线", stage: "阶段", phase: "阶段", parallel: "并行", action: "动作" };

function renderTreeNode(node, list) {
  const item = element("li", "tree-node");
  item.dataset.node = node.hash;
  item.dataset.kind = node.kind;
  item.setAttribute("role", "treeitem");
  item.setAttribute("aria-selected", "false");
  item.tabIndex = -1;
  item.setAttribute("aria-label", (node.tick ? "时点 " + node.tick + " " : "") + node.title);
  const row = element("div", "tree-row");
  const caret = element("span", "tree-caret");
  caret.setAttribute("aria-hidden", "true");
  const mark = element("span", "node-mark", node.tick ?? "");
  mark.setAttribute("aria-hidden", "true");
  const title = element("span", "tree-title", node.title);
  row.append(caret, mark, title);
  if (node.track) row.append(element("small", "track-label", node.track));
  item.append(row);
  list.append(item);
  node.item = item;
  node.row = row;
  nodes.set(node.hash, node);
  if (node.children.length) {
    node.group = element("ul", "tree-group");
    node.group.setAttribute("role", "group");
    item.append(node.group);
    setExpanded(node, expanded.has(node.hash));
    for (const child of node.children) renderTreeNode(child, node.group);
  }
}

function setExpanded(node, open) {
  if (!node.group) return;
  node.item.setAttribute("aria-expanded", String(open));
  node.group.hidden = !open;
  if (open) expanded.add(node.hash);
  else expanded.delete(node.hash);
}

renderTreeNode(rootStory, tree);

function visibleNodes(from = rootStory) {
  return expanded.has(from.hash)
    ? [from, ...from.children.flatMap(child => visibleNodes(child))]
    : [from];
}

function adjacent(direction, from = selectedCase) {
  const visible = visibleNodes();
  const index = visible.indexOf(from);
  return index < 0 ? undefined : visible[index + direction];
}

function saveCase() {
  if (!selectedCase) return;
  stored("sessionStorage", "setItem", sessionKey, JSON.stringify({
    node: selectedCase.hash, caseHash, expanded: [...expanded], detailOpen: detail.classList.contains("is-open"),
  }));
}

function toggleNode(node) {
  const open = expanded.has(node.hash);
  setExpanded(node, !open);
  if (open && selectedCase !== node && node.group.contains(selectedCase?.item)) selectCase(node);
  saveCase();
  syncControls();
}

function ensureRowVisible(node) {
  node.row.scrollIntoView({block: "nearest"});
}

function selectCase(node, { focus = false, open = false, updateHash = true } = {}) {
  if (!node) return;
  hideTerm();
  for (let parent = node.parent; parent; parent = parent.parent) setExpanded(parent, true);
  if (selectedCase) {
    selectedCase.item.tabIndex = -1;
    selectedCase.item.setAttribute("aria-selected", "false");
  }
  selectedCase = node;
  node.item.tabIndex = 0;
  node.item.setAttribute("aria-selected", "true");
  if (updateHash) {
    history.replaceState(null, "", node.hash);
    recordFocus(node.hash);
  }
  caseHash = updateHash ? node.hash : location.hash;
  caseTab.href = caseHash;
  renderCase(node);
  if (!detail.classList.contains("is-open")) ensureRowVisible(node);
  if (focus) node.item.focus({preventScroll: true});
  setDetailOpen(open || detail.classList.contains("is-open"));
  saveCase();
  syncControls();
  document.getElementById("announcement").textContent = "已选中 " + node.title;
}

function detailTitle(title) {
  const heading = element("h2", "detail-title", title);
  heading.id = "detail-title";
  heading.tabIndex = -1;
  return heading;
}

function nodePath(node) {
  const parts = [];
  for (let current = node; current; current = current.parent) {
    if (current.kind !== "action") parts.unshift(current.title);
  }
  if (node.tick) parts.push("时点 " + node.tick);
  return parts.join(" / ");
}

function renderCase(node) {
  position.textContent = nodePath(node);
  annotateTerms(position);
  const index = node.event?.index;
  const event = node.event;
  detailBody.className = "detail-body";
  detailBody.replaceChildren();
  if (event) {
    const { name = event.who, kind, label } = actors[event.who];
    const actor = element("p", "detail-meta actor-label", name);
    actor.dataset.kind = kind;
    if (kind !== "agent") actor.append(element("span", "actor-kind", label));
    detailBody.append(actor);
  }
  detailBody.append(detailTitle(node.kind === "parallel" ? "时点 " + node.tick + " · 并行" : node.title));
  if (node.kind === "story") {
    const overview = element("div", "overview-body");
    renderOverview(overview);
    detailBody.append(overview);
  }
  if (node.kind === "branch") {
    const { entry, returnTo, context, outcome } = node.story;
    detailBody.append(element("p", "detail-description", context));
    detailBody.append(linkTo("从主线「" + stories.anchors[entry].label + "」进入", "#point-" + entry));
    detailBody.append(element("p", "branch-outcome", outcome));
    detailBody.append(linkTo("回到主线 · " + stories.anchors[returnTo].label, "#point-" + returnTo));
  }
  if (node.note) detailBody.append(element("p", "detail-description", node.note));
  if (node.children.length) {
    const outline = element("ul", node.kind === "parallel" ? "parallel-outline" : "node-outline");
    for (const child of node.children) {
      const item = element("li", "");
      const label = child.track ? child.track + " · " + child.title : child.title;
      item.append(linkTo(label, child.hash));
      if (node.kind === "parallel") {
        const who = child.event.who;
        item.append(element("span", "", actors[who].name ?? who));
      }
      outline.append(item);
    }
    detailBody.append(outline);
  }
  if (event) {
    if (event.description) detailBody.append(element("p", "detail-description", event.description));
    if (event.topics?.length) {
      const links = element("p", "action-topics");
      links.append(element("span", "", "相关专题"));
      event.topics.forEach(topic => links.append(renderLink(topic)));
      detailBody.append(links);
    }
    if (event.screens?.length) detailBody.append(renderWebDesigns(event.screens, index));
    detailBody.append(renderChanges(event.changes, index));
    if (event.materials?.length) {
      const materials = element("section", "materials");
      materials.append(element("h3", "", "材料"));
      const files = new Set(event.changes.filter(([form]) => form === "file")
        .flatMap(([, , entries]) => entries.map(([, path]) => path)));
      event.materials.forEach((material, number) => {
        const entry = element(files.size ? "section" : "details", files.size ? "material-entry" : "");
        if (files.size) {
          entry.id = "material-" + number;
          entry.tabIndex = -1;
          entry.append(element("h4", "", material.title));
        } else {
          entry.open = true;
          entry.append(element("summary", "", material.title));
        }
        const isFile = files.has(material.title);
        if (isFile && material.text !== undefined) entry.append(element("p", "material-note", "内容节选"));
        entry.append(renderMaterial(material, isFile ? "pre" : "p", index + "-" + number));
        materials.append(entry);
      });
      detailBody.append(materials);
    }
  }
  detail.scrollTop = 0;
  annotateTerms(detailBody);
}

tree.addEventListener("click", event => {
  const row = event.target.closest(".tree-row");
  const node = nodes.get(row?.parentElement.dataset.node);
  if (!node || event.defaultPrevented) return;
  if (event.target.closest(".tree-caret") && node.group) {
    toggleNode(node);
    if (selectedCase === node) node.item.focus({preventScroll: true});
    return;
  }
  selectCase(node, { focus: !mobile.matches, open: true });
});

function handleTreeKey(event, node) {
  let target;
  switch (event.key) {
    case "ArrowUp": target = adjacent(-1, node); break;
    case "ArrowDown": target = adjacent(1, node); break;
    case "Home": target = rootStory; break;
    case "End": target = visibleNodes().at(-1); break;
    case "ArrowRight":
      if (node.group && !expanded.has(node.hash)) toggleNode(node);
      else target = node.children[0];
      break;
    case "ArrowLeft":
      if (node.group && expanded.has(node.hash)) toggleNode(node);
      else target = node.parent;
      break;
    case "Enter":
    case " ": selectCase(node, { open: true }); break;
    default: return;
  }
  event.preventDefault();
  if (target) selectCase(target, { focus: true });
  else if (!navigator.inert) node.item.focus({preventScroll: true});
}

tree.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const node = nodes.get(event.target.closest(".tree-node")?.dataset.node);
  if (node) handleTreeKey(event, node);
});

function setDetailOpen(open) {
  const show = mobile.matches && open;
  detail.classList.toggle("is-open", show);
  document.body.classList.toggle("panel-open", show);
  navigator.inert = show;
  if (show) {
    detail.tabIndex = -1;
    detail.focus({preventScroll: true});
  }
}

function syncControls() {
  focusBack.disabled = focusIndex <= 0;
  focusForward.disabled = focusIndex >= focusEntries.length - 1;
  previous.hidden = activeView !== "case";
  next.hidden = activeView !== "case";
  previous.disabled = !adjacent(-1);
  next.disabled = !adjacent(1);
}

previous.addEventListener("click", () => selectCase(adjacent(-1)));
next.addEventListener("click", () => selectCase(adjacent(1)));
focusBack.addEventListener("click", () => moveFocusHistory(-1));
focusForward.addEventListener("click", () => moveFocusHistory(1));
close.addEventListener("click", () => {
  setDetailOpen(false);
  if (activeView === "case") selectedCase?.item.focus({preventScroll: true});
  else referenceNav.querySelector("[aria-current]")?.focus({preventScroll: true});
  saveCase();
});
mobile.addEventListener("change", () => setDetailOpen(false));

function searchable(value) {
  return value.normalize("NFKC").toLocaleLowerCase().trim();
}

function referenceLinks() {
  return [...referenceNav.querySelectorAll("a[href]")];
}

function isGroupReference(link) {
  const href = link.getAttribute("href");
  return href.startsWith("#term-group/") || href.startsWith("#knowledge-group/");
}

function focusReference(link) {
  if (!link) return;
  for (const item of referenceLinks()) item.tabIndex = item === link ? 0 : -1;
  link.focus({preventScroll: true});
  link.scrollIntoView({block: "nearest"});
}

function writeReferenceNav(mode) {
  const focusedRoute = document.activeElement?.closest?.("#reference-nav a[href]")?.getAttribute("href") ?? null;
  referenceNav.replaceChildren();
  const query = searchable(queries[mode]);
  const groups = mode === "topics" ? cafeDesignTopics : mode === "knowledge" ? cafeDesignKnowledge : glossaryGroups;
  for (const group of groups) {
    const items = mode === "topics" ? group.topics : group.entries;
    const matches = items.filter(item => searchable(mode === "topics"
      ? item.title + " " + item.description
      : [item.name, ...(item.aliases ?? [])].join(" ")).includes(query));
    if (!matches.length) continue;
    const section = element("section", "reference-group");
    const heading = element("h3", "");
    if (mode === "topics") {
      heading.textContent = group.title;
    } else {
      const groupLink = linkTo(group.title, mode === "knowledge" ? knowledgeGroupRoute(group.title) : termGroupRoute(group.title));
      if (group === activeReference) groupLink.setAttribute("aria-current", "location");
      heading.append(groupLink);
    }
    section.append(heading);
    const list = element("ul", "");
    for (const item of matches) {
      const row = element("li", "");
      const link = mode === "topics" ? linkTo(item.title, topicRoute(item.id))
        : mode === "knowledge" ? linkTo(item.name, knowledgeRoute(item.name))
        : linkTo(item.name, glossaryEntryRoute(item));
      if (item === activeReference) link.setAttribute("aria-current", "location");
      row.append(link);
      list.append(row);
    }
    section.append(list);
    referenceNav.append(section);
  }
  if (!referenceNav.children.length) referenceNav.append(element("p", "empty", "没有匹配项"));
  const links = referenceLinks();
  if (links.length) {
    const entries = links.filter(link => !isGroupReference(link));
    const current = links.find(link => link.hasAttribute("aria-current")) ?? entries[0] ?? links[0];
    for (const link of links) link.tabIndex = link === current ? 0 : -1;
    const restoreRoute = focusedRoute ?? pendingReferenceFocus;
    const restore = restoreRoute && links.find(link => link.getAttribute("href") === restoreRoute);
    if (restore && !navigator.inert) {
      restore.tabIndex = 0;
      restore.focus({preventScroll: true});
    }
  }
  if (mode === "topics") annotateTerms(referenceNav);
}

function buildGlossary() {
  const article = element("article", "topic-article glossary-article");
  const title = element("h1", "", "术语表");
  title.id = "detail-title";
  title.tabIndex = -1;
  const outline = element("nav", "topic-outline");
  outline.setAttribute("aria-label", "术语文档内跳转");
  article.append(title, outline);
  for (const group of glossaryGroups) {
    const groupHash = termGroupRoute(group.title);
    outline.append(linkTo(group.title, groupHash));
    const section = element("section", "glossary-group");
    const heading = element("h2", "", group.title);
    heading.id = decoded(groupHash.slice(1));
    section.append(heading);
    for (const entry of group.entries) {
      const block = element("section", "glossary-entry");
      const term = element("h3", "", entry.name);
      term.id = decoded(glossaryEntryRoute(entry).slice(1));
      block.append(term);
      if (entry.aliases?.length) block.append(element("p", "term-aliases", entry.aliases.join(" · ")));
      if (entry.meaning) {
        const meaning = element("p", "term-definition", entry.meaning);
        annotateTerms(meaning, entry.name);
        block.append(meaning);
      }
      const table = caseTables.get(entry.caseTable);
      const exampleHash = caseTables.get(entry.name)?.caseHash;
      if (table || exampleHash) {
        const link = table
          ? linkTo(table.name, glossaryEntryRoute(termsByName.get(table.name) ?? table))
          : linkTo("查看首次出现的案例", exampleHash);
        const reference = element("p", "");
        reference.append(link);
        block.append(reference);
      }
      const related = (entry.topics ?? []).map(id => topicById.get(id)).filter(Boolean);
      if (related.length) {
        const links = element("div", "glossary-references");
        links.append(element("span", "", "相关专题"));
        for (const topic of related) links.append(linkTo(topic.title, topicRoute(topic.id)));
        block.append(links);
      }
      section.append(block);
    }
    article.append(section);
  }
  return article;
}

function showGlossary(hash, keepNavFocus = false, scrollMode = "start") {
  const key = decoded(hash.split("/")[1] ?? "");
  activeReference = hash.startsWith("#term-group/")
    ? glossaryGroups.find(group => group.title === key)
    : hash.startsWith("#term-table/") ? caseTables.get(key) : termsByName.get(key);
  position.textContent = "术语";
  detailBody.className = "detail-body reference-content";
  if (!detailBody.querySelector(".glossary-article")) detailBody.replaceChildren(buildGlossary());
  const target = activeReference && document.getElementById(decoded(hash.slice(1)));
  const card = target?.closest(".glossary-entry");
  for (const marked of detailBody.querySelectorAll("[data-glossary-target]")) marked.removeAttribute("data-glossary-target");
  if (target) {
    (card ?? target).dataset.glossaryTarget = "";
    if (!keepNavFocus) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    }
    if (scrollMode !== "none") revealReference(card ?? target, scrollMode);
  } else {
    detail.scrollTop = 0;
  }
}

function revealReference(element, mode) {
  const barHeight = detail.querySelector(".detailbar")?.offsetHeight ?? 0;
  const view = detail.getBoundingClientRect();
  const top = view.top + barHeight + 14;
  const bottom = view.bottom - 18;
  const box = element.getBoundingClientRect();
  let delta = 0;
  if (box.height >= bottom - top) delta = box.top - top;
  else if (mode === "start" || box.top < top) delta = box.top - top;
  else if (box.bottom > bottom) delta = Math.min(box.bottom - bottom, box.top - top);
  if (delta) detail.scrollTop += delta;
}

function buildKnowledge() {
  const article = element("article", "topic-article knowledge-article");
  const title = element("h1", "", "常识表");
  title.dataset.focusRoute = "#knowledge";
  title.id = "detail-title";
  title.tabIndex = -1;
  const outline = element("nav", "topic-outline");
  outline.setAttribute("aria-label", "常识文档内跳转");
  article.append(title, outline);
  for (const group of cafeDesignKnowledge) {
    const groupHash = knowledgeGroupRoute(group.title);
    outline.append(linkTo(group.title, groupHash));
    const section = element("section", "knowledge-group");
    const heading = element("h2", "", group.title);
    heading.id = decoded(groupHash.slice(1));
    heading.dataset.focusRoute = groupHash;
    section.append(heading);
    for (const entry of group.entries) {
      const block = element("section", "knowledge-entry");
      const term = element("h3", "", entry.name);
      term.id = decoded(knowledgeRoute(entry.name).slice(1));
      term.dataset.focusRoute = knowledgeRoute(entry.name);
      block.append(term);
      if (entry.aliases?.length) block.append(element("p", "term-aliases", entry.aliases.join(" · ")));
      const meaning = element("p", "term-definition", entry.meaning);
      annotateTerms(meaning, entry.name);
      block.append(meaning);
      const related = (entry.topics ?? []).map(id => topicById.get(id)).filter(Boolean);
      if (related.length) {
        const links = element("div", "glossary-references");
        links.append(element("span", "", "相关专题"));
        for (const topic of related) links.append(linkTo(topic.title, topicRoute(topic.id)));
        block.append(links);
      }
      section.append(block);
    }
    article.append(section);
  }
  return article;
}

function showKnowledge(hash, keepNavFocus = false, scrollMode = "start") {
  const key = decoded(hash.split("/")[1] ?? "");
  activeReference = hash.startsWith("#knowledge-group/")
    ? cafeDesignKnowledge.find(group => group.title === key) : knowledgeByName.get(key);
  position.textContent = "常识";
  detailBody.className = "detail-body reference-content";
  if (!detailBody.querySelector(".knowledge-article")) detailBody.replaceChildren(buildKnowledge());
  const target = hash === "#knowledge" ? detailBody.querySelector("h1")
    : activeReference && document.getElementById(decoded(hash.slice(1)));
  const card = target?.closest(".knowledge-entry");
  for (const marked of detailBody.querySelectorAll("[data-glossary-target]")) marked.removeAttribute("data-glossary-target");
  if (target) {
    (card ?? target).dataset.glossaryTarget = "";
    if (!keepNavFocus) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    }
    if (scrollMode !== "none") revealReference(card ?? target, scrollMode);
  } else {
    detail.scrollTop = 0;
  }
}

function showTopic(hash, keepNavFocus = false, scrollMode = "start") {
  const [, rawId, rawSection] = hash.split("/");
  const id = decoded(rawId ?? "");
  activeReference = topicById.get(id);
  position.textContent = "专题";
  detailBody.className = "detail-body reference-content";
  if (activeReference) {
    const topic = activeReference;
    if (detailBody.querySelector(".topic-article")?.dataset.topic !== id) {
      detailBody.replaceChildren();
      const tools = element("div", "article-tools");
      tools.append(element("p", "", topic.description), linkTo("查看 Markdown", "./" + topic.source));
      const article = element("article", "topic-article");
      article.innerHTML = topic.html;
      article.dataset.topic = id;
      const title = article.querySelector("h1");
      title.id = "detail-title";
      title.dataset.focusRoute = topicRoute(id);
      for (const heading of article.querySelectorAll("h2[id], h3[id], h4[id], h5[id], h6[id]")) {
        heading.dataset.focusRoute = topicRoute(id, heading.id);
      }
      detailBody.append(tools);
      if (topic.headings.length > 1) {
        const headings = element("nav", "topic-outline");
        headings.setAttribute("aria-label", "专题内跳转");
        for (const { anchor, title: text, depth } of topic.headings) {
          if (depth === 2) headings.append(linkTo(text, topicRoute(topic.id, anchor)));
        }
        detailBody.append(headings);
      }
      detailBody.append(article);
      annotateTerms(detailBody);
    }
    const headings = [...detailBody.querySelectorAll("[data-focus-route]")];
    const target = headings.find(heading => heading.id === decoded(rawSection ?? "")) ?? headings[0];
    for (const heading of headings) heading.toggleAttribute("data-topic-target", heading === target);
    if (!keepNavFocus) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    }
    if (rawSection) revealReference(target, scrollMode);
    else detail.scrollTop = 0;
  } else {
    detailBody.replaceChildren();
    detailBody.append(detailTitle("专题目录"));
    for (const group of cafeDesignTopics) {
      const section = element("section", "catalog-section");
      section.append(element("h3", "", group.title));
      const list = element("ul", "catalog-list");
      for (const item of group.topics) {
        const row = element("li", "");
        row.append(linkTo(item.title, topicRoute(item.id)), element("p", "", item.description));
        list.append(row);
      }
      section.append(list);
      detailBody.append(section);
    }
    detail.scrollTop = 0;
    annotateTerms(detailBody);
  }
}

let referenceActivation = null;
let pendingReferenceFocus = null;

function previewReference(link) {
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href) return;
  if (location.hash !== href) {
    try { history.replaceState(null, "", href); } catch { /* 个别环境不允许改写 file:// 历史 */ }
  }
  for (const item of referenceLinks()) {
    if (item === link) item.setAttribute("aria-current", "location");
    else item.removeAttribute("aria-current");
  }
  if (activeView === "terms") showGlossary(href, true, "nearest");
  else if (activeView === "knowledge") showKnowledge(href, true, "nearest");
  else showTopic(href, true, "nearest");
  recordFocus(href);
}

function stepReference(link) {
  focusReference(link);
  previewReference(link);
}

function showReference(mode, hash, restoreFocus = false, contentFocus = false) {
  const focusedLink = document.activeElement?.closest?.("#reference-nav a[href]");
  const fromNav = !mobile.matches && (focusedLink?.getAttribute("href") ?? referenceActivation) === hash;
  referenceActivation = null;
  pendingReferenceFocus = fromNav && !contentFocus ? hash : null;
  const keepNavFocus = !contentFocus && (fromNav || restoreFocus);
  if (mode === "terms") showGlossary(hash, keepNavFocus);
  else if (mode === "knowledge") showKnowledge(hash, keepNavFocus);
  else showTopic(hash, keepNavFocus);
  writeReferenceNav(mode);
  pendingReferenceFocus = null;
  if (restoreFocus && !contentFocus) {
    let current = referenceNav.querySelector("[aria-current]");
    if (!current && activeReference && queries[mode]) {
      queries[mode] = "";
      filterInput.value = "";
      writeReferenceNav(mode);
      current = referenceNav.querySelector("[aria-current]");
    }
    if (current) focusReference(current);
    else filterInput.focus({preventScroll: true});
  }
}

filterInput.addEventListener("input", () => {
  queries[activeView] = filterInput.value;
  const entry = focusEntries[focusIndex];
  if (entry && modeFor(entry.hash) === activeView) {
    entry.query = filterInput.value;
    saveFocusHistory();
  }
  writeReferenceNav(activeView);
});

filterInput.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  const links = referenceLinks();
  if (!links.length) return;
  const entries = links.filter(link => !isGroupReference(link));
  event.preventDefault();
  stepReference(event.key === "ArrowDown" ? (entries[0] ?? links[0]) : (entries.at(-1) ?? links.at(-1)));
});

referenceNav.addEventListener("click", event => {
  const link = event.target.closest?.("#reference-nav a[href]");
  if (link) referenceActivation = link.getAttribute("href");
});

referenceNav.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest?.("#reference-nav a[href]");
  const links = referenceLinks();
  const index = links.indexOf(link);
  if (index < 0) return;
  switch (event.key) {
    case "ArrowUp": stepReference(links[index - 1]); break;
    case "ArrowDown": stepReference(links[index + 1]); break;
    case "Home": stepReference(links[0]); break;
    case "End": stepReference(links.at(-1)); break;
    case "ArrowRight":
    case "Enter":
      if (activeView === "terms") return;
      stepReference(link);
      renderReferenceMode(location.hash, false, true);
      recordFocus(location.hash, true);
      break;
    case "Escape":
      event.preventDefault();
      filterInput.focus();
      return;
    default: return;
  }
  event.preventDefault();
});

function resolveViewHash(hash) {
  const [section, name, heading, action] = hash.slice(1).split("/").map(decoded);
  if (section === "action") {
    const previousAction = actionRoute(name, heading, action);
    return previousCaseRoutes.get(previousAction) ?? hash;
  }
  // Move bookmarked entries with their definition when the catalog changes.
  const topicName = name === "一体机codex进程生命周期" ? "运行时与会话生命周期" : name;
  const previousReference = section === "term" || section === "term-table" ||
    (section === "knowledge" && !knowledgeByName.has(name));
  if (section === "topic") {
    return previousTopicSections.get(topicName + "/" + heading) ??
      (topicName !== name ? topicRoute(topicName, heading) : hash);
  }
  if (section === "term-group" && name === "数据结构") return "#terms";
  if (previousReference && previousTermRoutes.has(name)) return previousTermRoutes.get(name);
  if (section === "term" && knowledgeByName.has(name)) return knowledgeRoute(name);
  if ((section === "knowledge" || section === "term-table") && termsByName.has(name)) return termRoute(name);
  return hash;
}

function showView(requestedHash, { initial = false, fromHistory = false, focusCase = false } = {}) {
  const hash = resolveViewHash(requestedHash);
  if (hash !== requestedHash) history.replaceState(null, "", hash);
  hideTerm();
  if (detail.classList.contains("is-open")) setDetailOpen(false);
  activeView = modeFor(hash);
  const isCase = activeView === "case";
  const restoreFocus = (initial || fromHistory) && !mobile.matches;
  tree.hidden = !isCase;
  referenceNav.hidden = isCase;
  filter.hidden = isCase;
  const hint = document.getElementById("tree-hint");
  hint.hidden = false;
  hint.textContent = isCase ? "↑↓ 切换节点 · ←→ 展开或收起 · ⌘↑↓ 滚动正文"
    : activeView === "terms" ? "↑↓ 浏览词条 · Esc 回到搜索"
    : activeView === "knowledge" ? "↑↓ 浏览常识 · → 进入正文 · Esc 回到搜索"
    : "↑↓ 浏览专题 · → 进入正文 · Esc 回到搜索";
  hint.textContent += " · ⌘←/→ 焦点历史";
  navigatorTitle.textContent = isCase ? "案例树" : activeView === "topics" ? "专题目录"
    : activeView === "knowledge" ? "常识索引" : "术语索引";
  for (const link of modeLinks) {
    if (link.dataset.view === activeView) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (isCase) {
    const node = (initial && (!hash || hash === saved.caseHash) ? nodes.get(saved.node) : undefined)
      ?? caseRoutes.get(hash) ?? selectedCase ?? rootStory;
    const open = initial ? Boolean(saved.detailOpen && node.hash === saved.node) : Boolean(hash && hash !== "#case");
    const focus = (initial || fromHistory || focusCase) && (!mobile.matches || !open);
    selectCase(node, { focus, open, updateHash: false });
  } else {
    caseTab.href = caseHash || saved.caseHash || "#case";
    const label = activeView === "topics" ? "筛选专题" : activeView === "knowledge" ? "搜索常识" : "搜索术语";
    filterLabel.textContent = label;
    filterInput.placeholder = label + "…";
    const storedFocus = focusEntries[focusIndex];
    if (storedFocus && (fromHistory || (initial && storedFocus.hash === hash))) queries[activeView] = storedFocus.query;
    filterInput.value = queries[activeView];
    const contentFocus = storedFocus?.hash === hash ? storedFocus.content : hash.split("/").length === 3 && activeView === "topics";
    renderReferenceMode(hash, restoreFocus, restoreFocus && contentFocus);
  }
  if (!fromHistory) recordFocus(isCase ? selectedCase.hash : hash,
    Boolean(document.activeElement?.closest?.("[data-focus-route]")));
  syncControls();
  if (!isCase && initial && !activeReference) navigatorBody.scrollTop = 0;
}

function renderReferenceMode(hash, restoreFocus, contentFocus = false) {
  setDetailOpen(activeView === "terms" || activeView === "knowledge" || hash.startsWith("#topic/"));
  showReference(activeView, hash, restoreFocus, contentFocus);
}

detailBody.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const headings = [...detailBody.querySelectorAll("[data-focus-route]")];
  const index = headings.indexOf(event.target);
  if (index < 0) return;
  if (event.key === "ArrowLeft" || event.key === "Escape" && !mobile.matches) {
    event.preventDefault();
    setDetailOpen(false);
    const selected = referenceNav.querySelector("[aria-current]");
    if (selected) focusReference(selected);
    else filterInput.focus();
    recordFocus(location.hash);
    return;
  }
  const target = {
    ArrowUp: headings[index - 1], ArrowDown: headings[index + 1],
    Home: headings[0], End: headings.at(-1),
  };
  if (!(event.key in target)) return;
  event.preventDefault();
  const hash = target[event.key]?.dataset.focusRoute;
  if (!hash) return;
  history.replaceState(null, "", hash);
  if (activeView === "topics") showTopic(hash, false, "nearest");
  else showKnowledge(hash, false, "nearest");
  writeReferenceNav(activeView);
  recordFocus(hash, true);
});

window.addEventListener("hashchange", () => showView(location.hash));
document.addEventListener("click", event => {
  if (!mobile.matches || detail.classList.contains("is-open") || event.defaultPrevented) return;
  const link = event.target.closest?.('a[href^="#"]');
  if (link?.hash !== location.hash || modeFor(link.hash) === "case") return;
  event.preventDefault();
  showView(link.hash);
});
document.addEventListener("keydown", event => {
  const editing = event.target.closest?.("input, textarea, select, [contenteditable]");
  if (!event.defaultPrevented && !editing && event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey &&
      (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
    event.preventDefault();
    moveFocusHistory(event.key === "ArrowLeft" ? -1 : 1);
    return;
  }
  if (webDesignDialog.open) return;
  if (event.key === "Escape" && detail.classList.contains("is-open")) {
    close.click();
    event.preventDefault();
    return;
  }
  if (activeView !== "case" && !navigator.inert && !event.defaultPrevented &&
      (event.key === "ArrowDown" || event.key === "ArrowUp") &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
      (event.target === document.body || event.target === document.documentElement || event.target.closest?.(".mode-nav"))) {
    const entries = referenceLinks().filter(link => !isGroupReference(link));
    const target = event.key === "ArrowDown" ? entries[0] : entries.at(-1);
    if (target) {
      event.preventDefault();
      stepReference(target);
      return;
    }
  }
  if (activeView !== "case" || event.defaultPrevented || event.altKey || event.ctrlKey ||
      event.shiftKey || editing) return;
  const verticalArrow = event.key === "ArrowUp" || event.key === "ArrowDown";
  if (event.metaKey) {
    if (verticalArrow && detail.clientHeight > 0) {
      event.preventDefault();
      const direction = event.key === "ArrowUp" ? -1 : 1;
      detail.scrollTop += direction * Math.round(detail.clientHeight / 3);
    }
    return;
  }
  if (event.key.startsWith("Arrow") && !detail.classList.contains("is-open") &&
      (event.target === document.body || event.target === caseTab)) {
    handleTreeKey(event, selectedCase);
    return;
  }
  if (verticalArrow) {
    const move = adjacent(event.key === "ArrowUp" ? -1 : 1);
    if (move) selectCase(move);
    event.preventDefault();
  }
});

const themeButton = document.getElementById("theme-toggle");
const themePreference = matchMedia("(prefers-color-scheme: dark)");
let explicitTheme = stored("localStorage", "getItem", "cafe-design-theme");
function applyTheme() {
  const theme = explicitTheme || (themePreference.matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "浅色" : "深色";
  themeButton.setAttribute("aria-label", "切换到" + themeButton.textContent + "主题");
}

themeButton.addEventListener("click", () => {
  explicitTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  stored("localStorage", "setItem", "cafe-design-theme", explicitTheme);
  applyTheme();
});
themePreference.addEventListener("change", applyTheme);
applyTheme();

const glossary = [...termsByName.values()];
const termLookup = new Map();
for (const entry of glossary) {
  for (const word of [entry.name, ...(entry.aliases ?? [])]) termLookup.set(word.toLowerCase(), entry);
}
const knowledgeLookup = new Map();
for (const group of cafeDesignKnowledge) {
  for (const entry of group.entries) {
    for (const word of [entry.name, ...(entry.aliases ?? [])]) {
      const key = word.toLowerCase();
      if (!termLookup.has(key)) knowledgeLookup.set(key, entry);
    }
  }
}
const numberedTerms = new Map([
  ["worker", "干活 Agent"],
  ["干活 agent", "干活 Agent"],
  ["代理人会话", "代理人会话"],
  ["任务监视器", "任务监视器"],
  ["代理人", "代理人 Agent"],
  ["代理人 agent", "代理人 Agent"],
]);
const escapePattern = word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const byLength = (left, right) => right.length - left.length;
const variants = [...new Set([...termLookup.keys(), ...caseTableLookup.keys(), ...knowledgeLookup.keys()])]
  .sort(byLength).map(escapePattern);
const instanceNames = [...caseInstances].filter(([, declaration]) => declaration).map(([name]) => name).sort(byLength);
const inlineInstances = instanceNames.filter(name => /[\d/]/.test(name)).map(escapePattern);
const quotedInstances = instanceNames.map(escapePattern);
const termsPattern = new RegExp([
  "(?<=[「『“])(?:" + quotedInstances.join("|") + ")(?=[」』”])",
  ...inlineInstances,
  ...[...numberedTerms.keys()].map(prefix => prefix + " ?[0-9]+"),
  ...variants,
].join("|"), "gi");
const tooltip = element("div", "term-tooltip");
tooltip.id = "term-tooltip";
tooltip.setAttribute("role", "tooltip");
tooltip.hidden = true;
document.body.append(tooltip);
let activeTerm;

function annotateTerms(root, omittedName) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const pieces = [];
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    if (text.parentElement.closest("pre:not(.material-excerpt), code, svg, .term-link, .knowledge-link, .instance-link, .sr-only")) continue;
    pieces.push(text);
  }
  for (const node of pieces) {
    const value = node.nodeValue;
    const parent = node.parentElement;
    const insideControl = parent.closest("a, button, [role=treeitem], .web-design-preview");
    if (!insideControl && parent.closest("td, dd, .detail-meta") && caseInstances.get(value.toLowerCase())) {
      node.replaceWith(instanceLink(value));
      continue;
    }
    const fragment = document.createDocumentFragment();
    let start = 0;
    for (const match of value.matchAll(termsPattern)) {
      const word = match[0].toLowerCase();
      const begin = match.index;
      const end = begin + match[0].length;
      if (/^[a-z\d]/i.test(match[0]) && /[a-z\d_]/i.test(value[begin - 1] || "")) continue;
      if (/[a-z\d]$/i.test(match[0]) && /[a-z\d_]/i.test(value[end] || "")) continue;
      if (caseInstances.get(word)) {
        if (!insideControl) {
          fragment.append(value.slice(start, begin), instanceLink(match[0]));
          start = end;
        }
        continue;
      }
      const knowledge = knowledgeLookup.get(word);
      const entry = termLookup.get(word) ?? caseTableLookup.get(word) ??
        termsByName.get(numberedTerms.get(word.replace(/ ?[0-9]+$/, ""))) ?? knowledge;
      if (!entry) continue;
      const kind = entry === knowledge ? "knowledge" : "term";
      if (entry.name === omittedName) continue;
      const link = element(insideControl ? "span" : "a", kind === "knowledge" ? "knowledge-link" : "term-link", match[0]);
      if (kind === "knowledge") {
        link.dataset.knowledge = entry.name;
        if (!insideControl) link.href = knowledgeRoute(entry.name);
      } else {
        link.dataset.term = entry.name;
        if (!insideControl) link.href = glossaryEntryRoute(entry);
      }
      fragment.append(value.slice(start, begin), link);
      start = end;
    }
    if (start) {
      fragment.append(value.slice(start));
      node.replaceWith(fragment);
    }
  }
}

function hideTerm() {
  if (activeTerm) activeTerm.removeAttribute("aria-describedby");
  activeTerm = undefined;
  tooltip.hidden = true;
}

function showTerm(term) {
  const knowledge = term?.dataset.knowledge;
  const name = term?.dataset.term;
  const entry = knowledge ? knowledgeByName.get(knowledge) : termsByName.get(name) ?? caseTables.get(name);
  if (!entry || activeTerm === term) return;
  hideTerm();
  activeTerm = term;
  const host = webDesignDialog.open && webDesignDialog.contains(term) ? webDesignDialog : document.body;
  if (tooltip.parentElement !== host) host.append(tooltip);
  term.setAttribute("aria-describedby", tooltip.id);
  tooltip.dataset.kind = knowledge ? "knowledge" : "term";
  const label = knowledge ? "常识" : entry.caseHash ? "数据表" : "术语";
  tooltip.replaceChildren(element("strong", "", entry.name),
    element("span", "term-tooltip-kind", label),
    element("p", "", entry.meaning ?? "表条目链接到本表首次出现的案例。"),
    element("span", "", "⌘ / Ctrl + 点击查看" + label));
  tooltip.hidden = false;
  const box = term.getBoundingClientRect();
  const width = tooltip.offsetWidth;
  const height = tooltip.offsetHeight;
  tooltip.style.left = Math.max(8, Math.min(box.left, innerWidth - width - 8)) + "px";
  const top = box.bottom + height + 8 < innerHeight ? box.bottom + 6 : Math.max(8, box.top - height - 6);
  tooltip.style.top = top + "px";
}

document.addEventListener("pointerover", event => showTerm(event.target.closest?.(".term-link, .knowledge-link")));
document.addEventListener("pointerout", event => {
  if (activeTerm?.contains(event.target) &&
      (!(event.relatedTarget instanceof Node) || !activeTerm.contains(event.relatedTarget))) hideTerm();
});
document.addEventListener("focusin", event => showTerm(event.target.closest?.(".term-link, .knowledge-link")));
document.addEventListener("focusout", event => {
  if (activeTerm?.contains(event.target)) hideTerm();
});
document.addEventListener("scroll", hideTerm, true);
webDesignDialog.addEventListener("close", hideTerm);
document.addEventListener("click", event => {
  const instance = event.target.closest?.("a.instance-link");
  if (instance && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    if (webDesignDialog.open) webDesignDialog.close();
    if (location.hash !== instance.hash) history.pushState(null, "", instance.hash);
    showView(instance.hash, { focusCase: true });
    return;
  }
  const term = event.target.closest?.(".term-link, .knowledge-link");
  if (!term) return;
  if (webDesignDialog.open && (term.tagName === "A" || event.metaKey || event.ctrlKey)) webDesignDialog.close();
  if (!(event.metaKey || event.ctrlKey)) return;
  event.preventDefault();
  event.stopPropagation();
  const name = term.dataset.term;
  location.hash = term.dataset.knowledge ? knowledgeRoute(term.dataset.knowledge)
    : glossaryEntryRoute(termsByName.get(name) ?? caseTables.get(name));
}, true);

annotateTerms(tree);
showView(location.hash, { initial: true });
