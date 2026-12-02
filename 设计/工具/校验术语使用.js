function* textValues(value) {
  if (typeof value === "string") yield value;
  else if (Array.isArray(value)) for (const item of value) yield* textValues(item);
}

function* caseText({ title, summary, overview, stories, chapters, actors, sharedMaterials, views }) {
  yield title;
  yield summary;
  for (const { text, heading, terms = [], links = [] } of overview) {
    yield* textValues([text, heading, terms.map(({ term, meaning }) => [term, meaning]), links.map(link => link.title)]);
  }
  for (const { label } of Object.values(stories.anchors)) yield label;
  for (const { title, context, outcome, sources } of stories.lines) {
    yield* textValues([title, context, outcome]);
    for (const { stage } of sources) {
      if (stage) yield* textValues([stage.title, stage.bridge, stage.tracks?.map(track => track.label)]);
    }
  }

  const usedMaterials = new Set();
  const usedViews = new Set();
  for (const chapter of chapters) {
    yield* textValues([chapter.title, chapter.label]);
    for (const phase of chapter.phases) {
      yield phase.title;
      for (const action of phase.events) {
        const actor = actors[action.who];
        yield* textValues([actor?.name ?? action.who, action.action, action.description, action.topics?.map(link => link.title)]);
        for (const change of action.changes) {
          yield* textValues([change.target, change.text, change.result, change.note, change.columns, change.rows, change.facts,
            change.process, change.session, change.commands?.map(([comment]) => comment)]);
          if (change.rowsFrom) usedMaterials.add(change.rowsFrom);
        }
        for (const material of action.materials ?? []) {
          yield* textValues([material.title, material.text]);
          if (material.ref) usedMaterials.add(material.ref);
        }
        for (const screen of action.screens ?? []) {
          yield* textValues([screen.title, screen.chatTitle]);
          usedViews.add(screen.view);
        }
      }
    }
  }
  for (const id of usedMaterials) {
    const material = sharedMaterials[id];
    if (!material) continue;
    yield* textValues([material.caption, material.text, material.outline, material.links?.map(link => link.title),
      material.columns, material.records?.map(record => Object.values(record)),
      material.stages?.flat(2).map(step => step.title),
      material.edges?.map(({ from, to, mode, condition }) => [from, to, mode, condition])]);
  }
  for (const id of usedViews) {
    for (const [field, value] of Object.entries(views[id] ?? {})) {
      if (field === "messages") yield* textValues(value.map(message => [message.who, message.text]));
      else if (field !== "conversation") yield* textValues(value);
    }
  }
}

export function checkTermUse(caseData, terms, knowledge, tables, prose, problems) {
  const required = new Map(terms.flatMap(group => group.entries.map(entry => [entry.name.toLowerCase(), entry.name])));
  const candidates = [terms, knowledge].flatMap(groups => groups.flatMap(group =>
    group.entries.flatMap(entry => [entry.name, ...(entry.aliases ?? [])])));
  const variants = [...new Set([...candidates, ...tables].map(name => name.toLowerCase()))]
    .sort((left, right) => right.length - left.length)
    .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(variants.join("|"), "gi");
  for (const text of [...caseText(caseData), ...prose]) {
    for (const match of text.matchAll(pattern)) {
      const [word] = match;
      const before = text[match.index - 1] ?? "";
      const after = text[match.index + word.length] ?? "";
      if (/^[a-z\d]/i.test(word) && /[a-z\d_]/i.test(before)) continue;
      if (/[a-z\d]$/i.test(word) && /[a-z\d_]/i.test(after)) continue;
      required.delete(word.toLowerCase());
    }
    if (!required.size) return;
  }
  for (const name of required.values()) {
    problems.push(`[术语] 数据/术语.js 中的「${name}」没有在案例或专题中以全名引用`);
  }
}
