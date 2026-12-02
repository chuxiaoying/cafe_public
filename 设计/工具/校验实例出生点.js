import "../阅览器/案例实例.js";

const { storySources, instanceIndex, instancePatterns, atNameBoundary } = globalThis.cafeCaseInstances;

function* textValues(value) {
  if (typeof value === "string") yield value;
  else if (value && typeof value === "object") {
    for (const child of Object.values(value)) yield* textValues(child);
  }
}

function* instanceReferences(action, { actors, sharedMaterials, views }, births, pattern) {
  const materialText = (id, view) => {
    const material = sharedMaterials[id];
    if (view === "json") return null;
    return material?.type === "workflow" ? material.caption : material;
  };
  const actor = actors[action.who];
  const texts = [
    action.who, actor?.name, action.action, action.description, action.topics?.map(link => link.title),
    action.changes, action.materials?.map(({ title, text, ref, view }) => [title, view === "json" ? null : text, materialText(ref, view)]),
    action.screens?.map(screen => [screen, views[screen.view]]),
    action.changes.map(change => sharedMaterials[change.rowsFrom]),
  ];
  for (const text of textValues(texts)) {
    const exact = text.trim().toLowerCase();
    if (births.has(exact)) yield exact;
    if (!pattern) continue;
    for (const match of text.matchAll(pattern)) {
      if (atNameBoundary(text, match[0], match.index)) yield match[0].toLowerCase();
    }
  }
}

export function checkInstanceBirths(caseData, problems) {
  const { chapters, actors, stories } = caseData;
  const actionsByChapter = new Map();
  const actionDetails = new Map();
  const targets = new Map();
  for (const chapter of chapters) {
    const actions = chapter.phases.flatMap(phase => phase.events);
    actionsByChapter.set(chapter.id, actions);
    for (const action of actions) {
      const route = ["action", chapter.id, action.who, action.id ?? action.action].join("/");
      actionDetails.set(action, { location: `${chapter.title} / ${action.action}` });
      targets.set(route, action);
    }
  }
  const points = new Map(Object.entries(stories.anchors).map(([key, { source, action }]) => [
    key, actionsByChapter.get(source).find(entry => (entry.id ?? entry.action) === action),
  ]));
  for (const [name, action] of points) targets.set("point-" + name, action);
  function entriesFor({ chapter, before, after }) {
    const entries = actionsByChapter.get(chapter);
    return entries.slice(after ? entries.indexOf(points.get(after)) + 1 : 0,
      before ? entries.indexOf(points.get(before)) : entries.length);
  }

  function* walk(line) {
    for (const [source, entries] of storySources(line, stories.lines, entriesFor)) {
      if (entries.length && !source.takeFromParent) targets.set("chapter-" + source.chapter, entries[0]);
      for (const entry of entries) {
        yield entry;
        for (const branch of stories.lines.filter(branch => branch.parent === line.id && points.get(branch.entry) === entry)) {
          yield* walk(branch);
        }
      }
    }
  }

  const ordered = [...walk(stories.lines.find(line => !line.parent))];
  const { births, names, conflicts } = instanceIndex(ordered, actors);
  const position = new Map(ordered.map((action, index) => [action, index]));
  const firstUses = new Map();
  const patterns = instancePatterns(births);
  const pattern = patterns.length ? new RegExp(patterns.join("|"), "gi") : null;
  const locate = action => actionDetails.get(action).location;
  for (const [name, action, first] of conflicts) {
    problems.push(`[实例] ${locate(action)} 重复声明实例「${name}」，首次声明在 ${locate(first)}`);
  }
  for (const action of ordered) {
    for (const name of instanceReferences(action, caseData, births, pattern)) {
      if (!firstUses.has(name)) firstUses.set(name, action);
    }
  }
  for (const [name, action] of firstUses) {
    const birth = births.get(name);
    if (position.get(action) < position.get(birth)) {
      problems.push(`[实例] ${locate(action)} 首次出现「${names.get(name)}」，其出生点却在之后的 ${locate(birth)}`);
    }
  }
  for (const action of ordered) {
    for (const name of action.declares ?? []) {
      const key = name.toLowerCase();
      if (births.get(key) === action && firstUses.get(key) !== action) {
        problems.push(`[实例] ${locate(action)} 声明了「${name}」，但动作正文和效果中未出现该实例`);
      }
    }
    for (const { type, process, session } of action.changes) {
      if (type !== "runtime") continue;
      for (const [operation, name] of [process, session]) {
        if (operation === "~" && !births.has(name.toLowerCase())) {
          problems.push(`[实例] ${locate(action)} 更新了没有出生点的实例「${name}」`);
        }
      }
    }
  }
  for (const [actorId, actor] of Object.entries(actors)) {
    const instance = actor.instance ?? actor.name ?? actorId;
    if (!actor.instance && !/^(?:worker|干活 Agent |任务监视器)\d+$/i.test(instance)) continue;
    const name = instance.toLowerCase();
    if (!births.has(name) && ordered.some(action => action.who === actorId)) {
      problems.push(`[实例] 主体「${actor.name ?? actorId}」指向没有出生点的实例「${instance}」`);
    }
  }
  return { births, targets, actionDetails };
}
