function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function renderLink({title, href}) {
  const link = element("a", "", title);
  const topic = href.match(/^\.\/专题\/([^#]+)\.md(?:#(.+))?$/);
  link.href = topic ? topicRoute(topic[1], topic[2]) : href;
  return link;
}

function renderParagraph(text, links = []) {
  const paragraph = element("p", "", text);
  for (const [index, link] of links.entries()) {
    if (index) paragraph.append(" · ");
    paragraph.append(renderLink(link));
  }
  return paragraph;
}

function renderOverview(container) {
  for (const block of overviewContent) {
    if (block.heading) {
      container.append(element("h3", "", block.heading));
    } else if (block.terms) {
      const list = element("dl", "");
      for (const {term, meaning} of block.terms) list.append(element("dt", "", term), element("dd", "", meaning));
      container.append(list);
    } else {
      container.append(renderParagraph(block.text, block.links));
    }
  }
}

function changeArguments(change) {
  const {type, target} = change;
  switch (type) {
    case "table": {
      const rows = change.rows ?? sharedMaterials[change.rowsFrom].edges.map(({from, to, mode, condition}) => ["+", to, from, mode, condition]);
      return [type, target, change.columns, rows];
    }
    case "file": return [type, target, change.entries];
    case "runtime": return [type, target, change.process, change.session];
    case "terminal": return [type, target, change.commands, [change.result, change.facts]];
    case "chat": return [type, target, change.text, change.facts];
    case "status":
    case "message": return [type, target, change.text, change.facts];
    case "branch": return [type, target, change.branch, [change.commit, change.note]];
    default: throw new Error("无法显示的效果类型 " + type);
  }
}

function renderRecordTable({caption, columns, records}) {
  const table = element("table", "material-table");
  const header = element("tr", "");
  for (const column of columns) {
    const label = element("th", "", column);
    label.scope = "col";
    header.append(label);
  }
  table.createTHead().append(header);
  const body = table.createTBody();
  for (const values of records) {
    const row = body.insertRow();
    for (const [index, column] of columns.entries()) {
      const cell = row.insertCell();
      if (index === 0) cell.append(element("code", "", values[column]));
      else cell.textContent = values[column];
    }
  }
  table.createCaption().textContent = caption;
  return table;
}

function renderWorkflow({caption, stages, outline}) {
  const graph = element("figure", "task-graph");
  graph.append(element("figcaption", "", caption));
  const decoration = styles => {
    const node = element("div", styles);
    node.setAttribute("aria-hidden", "true");
    return node;
  };
  const divider = type => {
    const junction = decoration("graph-junction graph-" + type);
    junction.append(element("i", "graph-arm"), element("i", "graph-arm"), element("i", "graph-bar"));
    return junction;
  };
  const renderLane = (lane, parent, full) => {
    for (const [index, {number, title}] of lane.entries()) {
      if (index) parent.append(decoration("graph-down"));
      const node = element("div", full ? "graph-step is-full" : "graph-step");
      node.dataset.step = Number(number);
      node.append(element("b", "", number), element("span", "", title));
      parent.append(node);
    }
  };
  for (const [index, stage] of stages.entries()) {
    if (stage.length === 1) {
      if (index && stages[index - 1].length === 1) graph.append(decoration("graph-down"));
      renderLane(stage[0], graph, true);
      continue;
    }
    const lanes = element("div", "graph-lanes");
    const longest = Math.max(...stage.map(lane => lane.length));
    for (const lane of stage) {
      const column = element("div", "graph-lane");
      renderLane(lane, column, false);
      for (let gap = lane.length; gap < longest; gap++) column.append(decoration("graph-pass"));
      lanes.append(column);
    }
    graph.append(divider("fork"), lanes, divider("join"));
  }
  graph.append(element("span", "sr-only", outline));
  return graph;
}

function renderMaterial(material, textTag, graphId) {
  if (!material.ref) {
    const proseExcerpt = textTag === "pre" && material.view !== "json";
    return element(material.view === "json" ? "pre" : textTag, proseExcerpt ? "material-excerpt" : "", material.text);
  }
  const source = sharedMaterials[material.ref];
  switch (source.type) {
    case "records": return material.view === "json" ? element("pre", "", JSON.stringify(source.records, null, 2)) : renderRecordTable(source);
    case "workflow": return renderWorkflow(source);
    case "reference": return renderParagraph(source.text, source.links);
    case "dependencies": return dependencyGraph(source.edges.map(({from, to, mode, condition}) => ["", to, from, mode, condition]), [], graphId, source.caption);
    default: throw new Error("无法显示的材料类型 " + source.type);
  }
}

const effectLabels = { table: "数据表", file: "文件", runtime: "进程与会话", terminal: "终端命令", status: "状态", message: "消息", branch: "仓库状态" };
const tableChanges = {
  "+": ["diff-add", "新增"],
  "-": ["diff-remove", "移除"],
  "~": ["diff-update", "更新"]
};

function appendChangedValue(target, value) {
  if (!Array.isArray(value)) {
    target.textContent = value;
    return;
  }
  const [before, after] = value;
  const arrow = element("span", "diff-cell-arrow", " → ");
  arrow.setAttribute("aria-hidden", "true");
  target.append(
    element("span", "sr-only", "旧值 "),
    element("span", "diff-cell-old", String(before)),
    arrow,
    element("span", "sr-only", "，新值 "),
    element("span", "diff-cell-new", String(after))
  );
}

function diffTable(columns, rows) {
  const table = element("table", "diff-table");
  const head = table.createTHead().insertRow();
  for (const column of ["变化", ...columns]) {
    const cell = element("th", "");
    cell.scope = "col";
    if (column === "变化") {
      cell.className = "diff-sign-column";
      cell.append(element("span", "sr-only", column));
    } else {
      cell.textContent = column;
    }
    head.append(cell);
  }
  const body = table.createTBody();
  for (const [sign, ...values] of rows) {
    const row = body.insertRow();
    const [style, label] = tableChanges[sign];
    row.className = style;
    const mark = row.insertCell();
    mark.className = "diff-mark";
    mark.append(element("span", "sr-only", label));
    const glyph = element("span", "", sign);
    glyph.setAttribute("aria-hidden", "true");
    mark.append(glyph);
    for (const value of values) {
      appendChangedValue(row.insertCell(), value);
    }
  }
  return table;
}

function renderFacts(facts) {
  const list = element("dl", "effect-facts");
  for (const [label, value] of facts) {
    const detail = element("dd", "");
    appendChangedValue(detail, value);
    list.append(element("dt", "", label), detail);
  }
  return list;
}

function renderRuntimeNode(container, label, [sign, id, facts]) {
  const heading = element("p", "runtime-node-heading");
  heading.append(element("span", "runtime-node-kind", label), element("strong", "runtime-node-id", id));
  if (sign) {
    const [style, action] = tableChanges[sign];
    const marker = element("span", "runtime-change " + style, sign + " " + action);
    heading.append(marker);
  }
  container.append(heading, renderFacts(facts));
}

function renderRuntime(process, session) {
  const card = element("div", "runtime-process");
  const nestedSession = element("div", "runtime-session");
  renderRuntimeNode(card, "进程", process);
  renderRuntimeNode(nestedSession, "Agent 会话", session);
  card.append(nestedSession);
  return card;
}

function renderOutcome(form, title, facts = []) {
  const result = element("div", "effect-result effect-" + form);
  result.append(element("p", "effect-result-title", title));
  if (facts.length) result.append(renderFacts(facts));
  return result;
}

function renderTerminal(excerpts) {
  const transcript = element("div", "terminal-transcript");
  for (const [comment, command, output] of excerpts) {
    const entry = element("div", "terminal-entry");
    entry.append(element("p", "terminal-comment", "# " + comment));
    if (command) {
      const line = element("pre", "terminal-command");
      const prompt = element("span", "terminal-prompt", "$ ");
      prompt.setAttribute("aria-hidden", "true");
      line.append(prompt, document.createTextNode(command));
      entry.append(line);
    }
    if (output) entry.append(element("pre", "terminal-output", output));
    transcript.append(entry);
  }
  return transcript;
}

function renderBranch(branch, [commit, note]) {
  const result = element("div", "effect-result effect-branch");
  const ref = element("p", "effect-branch-ref");
  const target = element("span", "effect-branch-target");
  const arrow = element("span", "", "→");
  arrow.setAttribute("aria-hidden", "true");
  target.append(arrow, element("span", "sr-only", "指向提交"),
    element("code", "", commit));
  ref.append(element("code", "", branch), target);
  result.append(ref, element("p", "effect-branch-note", note));
  return result;
}

function diffFiles(entries, materials) {
  const tree = element("ul", "file-tree");
  const folders = new Map([["", tree]]);
  const styles = {
    "+": ["diff-add", "新增"],
    "-": ["diff-remove", "移除"],
    "~": ["file-update", "修改"]
  };
  for (const [sign, path] of entries) {
    const parts = path.split("/");
    const name = parts.pop();
    let parent = "";
    for (const folder of parts) {
      const fullPath = parent ? parent + "/" + folder : folder;
      if (!folders.has(fullPath)) {
        const item = element("li", "");
        const label = element("div", "file-folder");
        label.append(element("span", "file-icon"), element("span", "", folder));
        const children = element("ul", "file-children");
        folders.set(fullPath, children);
        item.append(label, children);
        folders.get(parent).append(item);
      }
      parent = fullPath;
    }
    const [style, status] = styles[sign];
    const file = element("li", "file-entry " + style);
    file.dataset.path = path;
    const materialIndex = materials.findIndex(({title}) => title === path);
    const title = element(materialIndex >= 0 ? "a" : "span", "", name);
    if (materialIndex >= 0) {
      title.href = "#material-" + materialIndex;
      title.addEventListener("click", event => {
        event.preventDefault();
        const target = document.getElementById("material-" + materialIndex);
        target.scrollIntoView({ block: "nearest" });
        target.focus({ preventScroll: true });
      });
    }
    const mark = element("span", "diff-mark", sign);
    mark.setAttribute("aria-hidden", "true");
    file.append(mark, element("span", "file-icon"), title, element("span", "file-entry-status", status));
    folders.get(parent).append(file);
  }
  return tree;
}

function recentChat(index, location) {
  const messages = [];
  for (let i = index; i >= 0 && messages.length < 3; i--) {
    const event = events[i];
    const message = event.changes.find(([form, place]) => form === "chat" && place === location);
    if (message) messages.unshift([event.who, message[2], message[3]]);
  }
  return messages;
}

function diffChat(index, location) {
  const messages = recentChat(index, location);
  const list = element("ol", "chat-messages");
  for (const [i, [who, message, facts]] of messages.entries()) {
    const current = i === messages.length - 1;
    const item = element("li", "chat-message");
    item.dataset.speaker = who.replace(/\d+$/, "");
    if (current) item.dataset.current = "";
    const speaker = (actors[who].name ?? who) + (current ? " · 本步消息" : "");
    item.append(element("div", "chat-speaker", speaker), element("p", "chat-bubble", message));
    if (current && facts?.length) {
      const references = renderFacts(facts);
      references.classList.add("chat-facts");
      item.append(references);
    }
    list.append(item);
  }
  return list;
}

function renderWebDesign(design, index) {
  const {view, attachments = [], pendingAccounts = [], chatTitle} = design;
  const content = views[view];
  const {account = content.account, conversation = content.conversation} = design;
  const screen = document.getElementById(view).content.cloneNode(true);
  for (const field of screen.querySelectorAll("[data-copy]")) {
    field.textContent = field.dataset.copy === "account" ? account : content[field.dataset.copy];
  }
  const accountList = screen.querySelector(".mock-account-list");
  if (accountList) {
    for (const login of content.accounts) {
      const entry = element("li", "mock-account", login);
      if (login === account) {
        entry.dataset.selected = "";
        entry.append(element("span", "", "已选择"));
      }
      if (pendingAccounts.includes(login)) entry.append(element("span", "", "待启用"));
      accountList.append(entry);
    }
  }
  const history = screen.querySelector(".mock-history-detail");
  if (history) {
    for (const {who, text} of content.messages) {
      const item = element("p", "");
      item.append(element("strong", "", who), "　", text);
      history.append(item);
    }
  }
  const log = screen.querySelector(".mock-chat-log");
  if (!log) return screen;
  const messages = recentChat(index, conversation).slice(-2);
  const thread = messages.length ? chatTitle || content.title : content.emptyTitle;
  screen.querySelector(".mock-thread").textContent = thread;
  screen.querySelector(".mock-chat-main > header").textContent = thread;
  for (const [i, [who, message]] of messages.entries()) {
    const turn = element("li", "mock-turn");
    const speaker = who.replace(/\d+$/, "");
    turn.dataset.speaker = speaker;
    turn.append(element("span", "", speaker === "代理人" ? actors[who].name : "我"), element("p", "", message));
    if (i === messages.length - 1 && attachments.length) {
      const files = element("div", "mock-attachments");
      files.append(...attachments.map(name => element("span", "", name)));
      turn.append(files);
    }
    log.append(turn);
  }
  return screen;
}

function renderWebDesigns(designs, index) {
  const gallery = element("section", "web-designs");
  gallery.setAttribute("aria-label", "网页设计稿");
  for (const design of designs) {
    const {title} = design;
    const card = element("figure", "web-design");
    const caption = element("figcaption", "");
    const button = element("button", "web-design-toggle");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.append(element("span", "", title), element("span", "", "放大查看"));
    const preview = element("div", "web-design-preview web-design-frame");
    preview.setAttribute("aria-hidden", "true");
    preview.append(renderWebDesign(design, index));
    button.addEventListener("click", () => {
      button.focus({ preventScroll: true });
      webDesignTitle.textContent = title;
      webDesignFull.replaceChildren(renderWebDesign(design, index));
      annotateTerms(webDesignTitle);
      annotateTerms(webDesignFull);
      webDesignDialog.showModal();
      webDesignDialog.scrollTop = 0;
    });
    preview.addEventListener("click", () => button.click());
    caption.append(button);
    card.append(caption, preview);
    gallery.append(card);
  }
  return gallery;
}

function svgElement(tag, attributes) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

function dependencyGraph(rows, changes, index, title = "局部依赖图") {
  const graph = element("figure", "dependency-graph");
  const caption = element("figcaption", "dependency-caption");
  caption.append(element("strong", "", title));
  const canvas = element("div", "dependency-canvas");
  const edges = rows.map(([sign, to, from, mode, condition]) => ({ sign, from, to, mode, condition }));
  const pending = new Set(edges.flatMap(({from, to}) => [from, to]));
  const nodeSigns = new Map(changes
    .filter(([form, name]) => form === "table" && name === "任务表")
    .flatMap(([, , , records]) => records
      .filter(([sign]) => sign === "+" || sign === "-")
      .map(([sign, task]) => [task, sign])));
  const positions = new Map();
  const nodeHeight = 44;
  const stepHeight = 78;
  const inset = 80;
  let top = 12;
  while (pending.size) {
    const ready = [...pending].filter(task => !edges.some(({from, to}) => to === task && pending.has(from)));
    if (!ready.length) return null;
    const level = element("div", "dependency-level");
    level.style.top = top + "px";
    for (const [slotIndex, task] of ready.entries()) {
      const slot = element("div", "dependency-slot");
      const name = task.split("/");
      const node = element("div", "dependency-node");
      node.append(instanceLink(task, name.at(-1)));
      node.title = task;
      node.dataset.change = nodeSigns.get(task) || "";
      if (name.length > 1) node.append(element("small", "", name[0]));
      slot.append(node);
      level.append(slot);
      positions.set(task, { x: inset + (1000 - 2 * inset) * (slotIndex + .5) / ready.length, y: top });
      pending.delete(task);
    }
    canvas.append(level);
    top += stepHeight;
  }
  const height = top - stepHeight + nodeHeight + 12;
  canvas.style.height = height + "px";
  canvas.style.setProperty("--dependency-node-height", nodeHeight + "px");
  const drawing = svgElement("svg", {
    class: "dependency-edges", viewBox: "0 0 1000 " + height,
    preserveAspectRatio: "none", "aria-hidden": "true"
  });
  const defs = svgElement("defs", {});
  drawing.append(defs);
  const paints = {
    "": { color: "#56717e" },
    "+": { color: "#28724a", legend: "+ 新增" },
    "-": { color: "#a22135", legend: "− 移除" },
    "~": { color: "#a22135", legend: "~ 条件变更" }
  };
  const signs = [...new Set(edges.map(({sign}) => sign))];
  for (const [signIndex, sign] of signs.entries()) {
    const {color, legend} = paints[sign];
    if (legend) {
      const label = element("span", "dependency-legend", legend);
      label.dataset.change = sign;
      caption.append(label);
    }
    const markerId = "dependency-arrow-" + index + "-" + signIndex;
    const arrow = svgElement("marker", {
      id: markerId, viewBox: "0 0 10 10", refX: 9, refY: 5,
      markerWidth: 14, markerHeight: 7, markerUnits: "userSpaceOnUse", orient: "auto"
    });
    arrow.append(svgElement("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: color }));
    defs.append(arrow);
    for (const edge of edges.filter(item => item.sign === sign)) {
      const from = positions.get(edge.from);
      const to = positions.get(edge.to);
      const y1 = from.y + nodeHeight + 1;
      const y2 = to.y - 4;
      const middle = (y1 + y2) / 2;
      const rail = from.x < 500 ? inset / 2 : 1000 - inset / 2;
      const route = to.y - from.y > stepHeight
        ? `M ${from.x} ${y1} V ${y1 + 11} H ${rail} V ${y2 - 11} H ${to.x} V ${y2}`
        : `M ${from.x} ${y1} C ${from.x} ${middle}, ${to.x} ${middle}, ${to.x} ${y2}`;
      const path = svgElement("path", {
        class: "dependency-edge", "data-change": sign, d: route,
        "data-from": edge.from, "data-to": edge.to,
        stroke: color, "marker-end": "url(#" + markerId + ")"
      });
      const condition = Array.isArray(edge.condition) ? edge.condition.join(" → ") : edge.condition;
      const tooltip = svgElement("title", {});
      tooltip.textContent = edge.from + " → " + edge.to + " · " + edge.mode + " · " + condition;
      path.append(tooltip);
      drawing.append(path);
    }
  }
  if (changes.length && [...positions.keys()].some(task => !nodeSigns.has(task))) {
    caption.append(element("span", "dependency-legend", "灰框为已有任务"));
  }
  canvas.prepend(drawing);
  graph.append(caption, canvas);
  if (edges.some(edge => edge.mode === "物理接线")) {
    const conditions = element("ul", "dependency-conditions");
    for (const {from, to, mode, condition} of edges) {
      const description = Array.isArray(condition) ? condition.join(" → ") : condition;
      const item = element("li", "");
      item.append(instanceLink(from), " → ", instanceLink(to), " · " + mode + " · " + description);
      conditions.append(item);
    }
    graph.append(conditions);
  }
  return graph;
}

function templateExpansion(changes, index) {
  const expanded = [];
  const children = new Map();
  for (const [form, name, columns, rows] of changes) {
    if (form !== "table" || name !== "任务表") continue;
    for (const [sign, ...values] of rows) {
      const task = values[columns.indexOf("任务编号")];
      const parent = values[columns.indexOf("上级任务")];
      const state = values[columns.indexOf("状态")];
      if (sign === "~" && Array.isArray(state) && state[1] === "已展开") expanded.push(task);
      if (sign === "+" && parent) {
        if (!children.has(parent)) children.set(parent, []);
        children.get(parent).push(task);
      }
    }
  }
  const diagrams = document.createDocumentFragment();
  if (!expanded.length) return diagrams;
  const dependencies = new Map();
  for (const event of events.slice(0, index)) {
    for (const [form, name, , rows] of event.changes) {
      if (form !== "table" || name !== "任务依赖表") continue;
      for (const [sign, to, from, mode, condition] of rows) {
        const id = JSON.stringify([to, from]);
        if (sign === "-") dependencies.delete(id);
        else dependencies.set(id, { to, from, mode, condition });
      }
    }
  }
  for (const template of expanded) {
    const graph = element("figure", "template-expansion");
    const flow = element("div", "template-flow");
    const neighbors = [...dependencies.values()];
    const linksTo = element("ul", "template-neighbors");
    const linksFrom = element("ul", "template-neighbors");
    for (const {to, from, mode, condition} of neighbors) {
      if (to !== template && from !== template) continue;
      const incoming = to === template;
      const item = element("li", "template-neighbor");
      item.dataset.from = from;
      item.dataset.to = to;
      item.title = condition;
      const node = element("strong", "");
      node.append(instanceLink(incoming ? from : to));
      const link = element("span", "", "↓ " + mode);
      if (incoming) item.append(node, link);
      else item.append(link, node);
      (incoming ? linksTo : linksFrom).append(item);
    }
    const group = element("div", "template-frame");
    const leaves = element("ul", "template-leaves");
    for (const task of children.get(template) || []) {
      const item = element("li", "template-leaf diff-add");
      item.append("+ ", instanceLink(task, task.split("/").at(-1)));
      item.dataset.task = task;
      leaves.append(item);
    }
    const templateTitle = element("h4", "", "逻辑节点 · ");
    templateTitle.append(instanceLink(template));
    group.append(templateTitle, leaves);
    flow.append(linksTo, group, linksFrom);
    graph.append(element("figcaption", "", "新增物理节点与已有接线"), flow);
    diagrams.append(graph);
  }
  return diagrams;
}

function attemptHandoff(columns, rows, index) {
  const created = rows.find(row => row[0] === "+" && row[columns.indexOf("事件") + 1] === "已启动干活 Agent");
  if (!created) return null;
  const current = Object.fromEntries(columns.map((key, i) => [key, created[i + 1]]));
  current["状态"] = "运行中";
  const previous = new Map();
  for (const event of events.slice(0, index)) {
    for (const [form, name, fields, records] of event.changes) {
      if (form !== "table" || name !== "任务事件表" || !fields.includes("运行编号")) continue;
      for (const row of records) {
        const fact = Object.fromEntries(fields.map((key, i) => [key, row[i + 1]]));
        const run = fact["运行编号"];
        if (fact["任务编号"] !== current["任务编号"] || fact["验收编号"] !== current["验收编号"]) continue;
        if (fact["事件"] === "已启动干活 Agent") previous.set(run, fact);
        const prior = previous.get(run);
        if (!prior) continue;
        if (fact["采用的要求版本"] !== undefined) prior["要求版本"] = fact["采用的要求版本"];
        if (fact["退出结果"]) prior["状态"] = fact["退出结果"];
      }
    }
  }
  const prior = [...previous.values()].at(-1);
  if (!prior) return null;
  const newerRequirement = current["要求版本"] > (prior["要求版本"] || 1);
  if (!["已失败", "已中断"].includes(prior["状态"]) && !(prior["状态"] === "已完成" && newerRequirement)) return null;
  const graph = element("figure", "attempt-handoff");
  const route = element("div", "attempt-route");
  for (const attempt of [prior, current]) {
    if (attempt === current) route.append(element("b", "attempt-arrow", "→"));
    const node = element("div", attempt === current ? "diff-add" : "");
    node.append(element("strong", "", attempt["运行编号"]),
      element("span", "", attempt["干活 Agent"] + "｜" + attempt["状态"]));
    if (newerRequirement) node.append(element("span", "", "要求第 " + (attempt["要求版本"] || 1) + " 版"));
    route.append(node);
  }
  const caption = element("figcaption", "");
  caption.append(instanceLink(current["任务编号"]), " · 前后两次运行");
  graph.append(caption, route);
  return graph;
}

function renderChanges(changes, index) {
  const effect = element("section", "effect-box");
  const title = element("div", "effect-heading");
  const heading = element("h3", "", "效果");
  heading.id = "effect-heading";
  effect.setAttribute("aria-labelledby", heading.id);
  title.append(heading);
  effect.append(title, templateExpansion(changes, index));
  for (const [form, location, before, after] of changes) {
    const hunk = element("figure", "diff-hunk");
    hunk.dataset.effect = form;
    const caption = element("figcaption", "diff-location");
    if (form === "chat") caption.textContent = location;
    else caption.append(element("span", "diff-kind", effectLabels[form]), element("span", "", location));
    hunk.append(caption);
    if (form === "table") {
      const graph = location === "任务依赖表" ? dependencyGraph(after, changes, index) :
        location === "任务事件表" ? attemptHandoff(before, after, index) : null;
      if (graph) hunk.append(graph);
      const table = diffTable(before, after);
      if (before.length >= 5) {
        const scroll = element("div", "diff-table-scroll");
        scroll.tabIndex = 0;
        scroll.setAttribute("aria-label", location + "，可横向滚动查看列");
        scroll.append(table);
        hunk.append(scroll);
      } else {
        hunk.append(table);
      }
    }
    if (form === "file") hunk.append(diffFiles(before, events[index].materials));
    if (form === "runtime") hunk.append(renderRuntime(before, after));
    if (form === "terminal") hunk.append(renderTerminal(before), renderOutcome("terminal-result", ...after));
    if (form === "chat") hunk.append(diffChat(index, location));
    if (form === "status" || form === "message") hunk.append(renderOutcome(form, before, after));
    if (form === "branch") hunk.append(renderBranch(before, after));
    effect.append(hunk);
  }
  return effect;
}
