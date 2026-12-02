(() => {
  function storySources(line, lines, entriesFor) {
    const detached = new Set(lines.filter(candidate => candidate.parent === line.id)
      .flatMap(branch => branch.sources.filter(source => source.takeFromParent).flatMap(entriesFor)));
    return line.sources.map(source => [source, entriesFor(source).filter(entry => !detached.has(entry))]);
  }

  function instanceIndex(actions, actors) {
    const births = new Map();
    const names = new Map();
    const conflicts = [];
    const declared = new Set();
    function register(name, action, source = "creation") {
      if (typeof name !== "string") return;
      const key = name.toLowerCase();
      const previous = births.get(key);
      if (previous && previous !== action) {
        if (source !== "creation" || !declared.has(key)) conflicts.push([name, action, previous]);
        return;
      }
      if (source === "declaration") declared.add(key);
      births.set(key, action);
      names.set(key, name);
    }
    for (const action of actions) {
      for (const name of action.declares ?? []) register(name, action, "declaration");
      for (const { type, target, rows, process, session } of action.changes) {
        if (type === "table" && target !== "任务依赖表") {
          for (const [operation, name] of rows ?? []) {
            if (operation === "+") register(name, action);
          }
        }
        if (type === "runtime") {
          for (const [operation, name, facts] of [process, session]) {
            if (operation !== "+") continue;
            register(name, action);
            register(facts.find(([field]) => field === "运行编号")?.[1], action);
          }
        }
      }
    }
    for (const [id, { name = id, instance = name }] of Object.entries(actors)) {
      const birth = births.get(instance.toLowerCase());
      if (!birth) continue;
      register(id, birth, "alias");
      register(name, birth, "alias");
    }
    return { births, names, conflicts };
  }

  function instancePatterns(births) {
    const names = [...births.keys()].sort((left, right) => right.length - left.length);
    const escape = name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const alternatives = names.filter(name => /[\d/]/.test(name)).map(escape);
    if (names.length) alternatives.unshift("(?<=[「『“])(?:" + names.map(escape).join("|") + ")(?=[」』”])");
    return alternatives;
  }

  function atNameBoundary(text, word, index) {
    const identifier = /[a-z\d_]/i;
    return !(identifier.test(word[0]) && identifier.test(text[index - 1] ?? "")) &&
      !(identifier.test(word.at(-1)) && identifier.test(text[index + word.length] ?? ""));
  }

  globalThis.cafeCaseInstances = { storySources, instanceIndex, instancePatterns, atNameBoundary };
})();
