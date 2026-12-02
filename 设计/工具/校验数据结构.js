import Ajv from "ajv";

const text = { type: "string", pattern: "\\S" };
const string = { type: "string" };
const flag = { type: "boolean" };
const scalar = { type: ["string", "number"] };
const operation = { enum: ["+", "~", "-"] };
const literal = value => ({ const: value });
const list = (items, minItems = 1) => ({ type: "array", items, minItems });
const names = { ...list(text), uniqueItems: true };
const map = additionalProperties => ({ type: "object", propertyNames: text, additionalProperties });
const tuple = (...items) => ({ type: "array", items, minItems: items.length, additionalItems: false });
const record = (required, optional = {}) => ({
  type: "object",
  properties: { ...required, ...optional },
  required: Object.keys(required),
  additionalProperties: false,
});
const variants = (tag, choices) => ({
  type: "object",
  required: [tag],
  discriminator: { propertyName: tag },
  oneOf: Object.entries(choices).map(([value, schema]) => ({
    ...schema,
    properties: { [tag]: literal(value), ...schema.properties },
    required: [tag, ...schema.required],
  })),
});

const link = record({ title: text, href: text });
const cell = { anyOf: [scalar, tuple(scalar, scalar)] };
const facts = list(tuple(text, cell));
const runtime = tuple({ enum: ["+", "~"] }, text, facts);
const effect = variants("type", {
  table: {
    ...record({ target: text, columns: names }, {
      rows: list({ type: "array", items: [operation], minItems: 2, additionalItems: cell }),
      rowsFrom: text,
    }),
    oneOf: [{ required: ["rows"] }, { required: ["rowsFrom"] }],
  },
  file: record({ target: text, entries: list(tuple(operation, text)) }),
  runtime: record({ target: text, process: runtime, session: runtime }),
  terminal: record({ target: text, commands: list(tuple(text, string, string)), result: text }, { facts }),
  status: record({ target: text, text }, { facts }),
  message: record({ target: text, text }, { facts }),
  chat: record({ target: text, text }, { facts }),
  branch: record({ target: text, branch: text, commit: text, note: text }),
});
const material = {
  ...record({ title: text }, { text, ref: text, view: text }),
  oneOf: [{ required: ["text"] }, { required: ["ref"] }],
};
const screen = record({ title: text, view: text }, {
  account: text, conversation: text, chatTitle: text, attachments: names, pendingAccounts: names,
});
const action = record({ who: text, action: text, changes: list(effect) }, {
  id: text, description: text, parallel: flag, declares: names, topics: list(link),
  materials: list(material), screens: list(screen),
});
const chapter = record({ id: text, title: text, phases: list(record({ title: text, events: list(action) })) }, { label: text });
const stage = record({ id: text, title: text, bridge: text }, { tracks: list(record({ id: text, label: text, actors: names })) });
const source = record({ chapter: text }, { after: text, before: text, stage, takeFromParent: flag });
const story = {
  ...record({ id: text, title: text, theme: text, sources: list(source) }, {
    parent: text, entry: text, returnTo: text, context: text, outcome: text,
  }),
  dependencies: { parent: ["entry", "returnTo", "context", "outcome"], entry: ["parent"], returnTo: ["parent"] },
};
const overview = { oneOf: [
  record({ text }, { links: list(link) }),
  record({ heading: text }),
  record({ terms: list(record({ term: text, meaning: text })) }),
  record({ links: list(link) }),
] };
const sharedMaterial = variants("type", {
  workflow: record({
    caption: text, outline: text, stages: list(list(list(record({ number: text, title: text })))),
  }),
  records: record({ caption: text, columns: names, records: list(map(scalar)) }),
  dependencies: record({
    caption: text, edges: list(record({
      from: text, to: text, mode: { enum: ["逻辑接线", "物理接线"] }, condition: text,
    })),
  }),
  reference: record({ text, links: list(link) }),
});

const loginFields = { account: text, accountLabel: text, action: text, field: text, fieldExample: text, title: text };
const views = record({}, {
  "mock-cafe-activate": record(loginFields),
  "mock-cafe-login": record({ ...loginFields, accounts: names, picker: text }),
  "mock-codex-device-approval": record({ action: text, field: text, fieldExample: text, note: text, sidebar: text, title: text }),
  "mock-cafe-chat": record({ account: text, action: text, conversation: text, emptyTitle: text, prompt: text, title: text }),
  "mock-consult-history": record({
    app: text, back: text, messages: list(record({ who: text, text })), section: text, status: text, title: text,
  }),
});
const caseSchema = record({
  title: text, summary: text, overview: list(overview), chapters: list(chapter), views,
  stories: record({
    anchors: map(record({ label: text, source: text, action: text })), mainAnchors: names, lines: list(story),
  }),
  actors: map(record({ kind: { enum: ["human", "agent", "engineering"] }, label: text }, { name: text, instance: text })),
  sharedMaterials: map(sharedMaterial),
});
const glossarySchema = allowCaseTables => list(record({
  title: text,
  entries: list(record({ name: text, meaning: text }, {
    aliases: names, topics: names, ...(allowCaseTables ? { caseTable: text } : {}),
  })),
}, allowCaseTables ? { showCaseTables: flag } : {}));

const ajv = new Ajv({
  allErrors: true, discriminator: true, allowUnionTypes: true, strict: true, strictRequired: false, strictTuples: false,
});
const checks = [
  ["数据/案例.js", ajv.compile(caseSchema)],
  ["数据/术语.js", ajv.compile(glossarySchema(true))],
  ["数据/常识.js", ajv.compile(glossarySchema(false))],
];

function describe(error) {
  const { keyword, params } = error;
  if (keyword === "required") return `缺少必填字段「${params.missingProperty}」`;
  if (keyword === "additionalProperties") return `未知字段「${params.additionalProperty}」`;
  if (keyword === "discriminator") return `未知的「${params.tag}」值 ${JSON.stringify(params.tagValue)}`;
  if (keyword === "oneOf") return "只能选择一种数据形状";
  if (keyword === "pattern") return "须为非空白字符串";
  if (keyword === "enum") return `仅允许 ${params.allowedValues.join("、")}`;
  if (keyword === "type") return `类型应为 ${params.type}`;
  if (keyword === "minItems") return `至少需要 ${params.limit} 项`;
  if (keyword === "additionalItems") return `最多允许 ${params.limit} 项`;
  if (keyword === "uniqueItems") return "包含重复值";
  return error.message;
}

export function checkDataShapes(caseData, terms, knowledge) {
  const inputs = [caseData, terms, knowledge];
  return checks.flatMap(([file, validate], index) => {
    if (validate(inputs[index])) return [];
    return validate.errors.map(error => `[结构] ${file}#${error.instancePath || "/"} ${describe(error)}`);
  });
}
