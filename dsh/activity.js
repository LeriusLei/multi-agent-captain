// Work only with the session's own suffix. Never forward messages, tool
// arguments, paths from tool results, prompts or raw provider responses.
export const mask = (value) => String(value ?? "")
  .replace(/\b(?:sk-[\w-]{12,}|gh[pousr]_[\w-]{12,}|github_pat_[\w-]{12,}|AKIA[A-Z0-9]{16})/gi, "[redacted]")
  .replace(/\b(?:bearer\s+[\w./+=-]{6,}|(?:api[_-]?key|password|access[_-]?token|secret|authorization)["']?\s*[:=]\s*["']?(?:bearer\s+)?[^\s"'&,}]+)/gi, "[redacted]")
  .replace(/(?:[a-z]:[\\/](?:Users|Documents and Settings)[\\/]|\/(?:home|Users)\/)[^\s/\\]+/gi, "~");
const label = (value) =>
  typeof value === "string"
    ? mask(value)
        .replace(/[\x00-\x1f]+/g, " ")
        .trim()
        .slice(0, 100)
    : "";
const valid = (n) => Number.isSafeInteger(n) && n >= 0;
export function summarize(observation, live) {
  const { header, events } = observation;
  if (!Array.isArray(events)) throw Error("No event ledger");
  let cut = observation.inheritedEventCount;
  if (!valid(cut) && header.isSeeded) {
    const boundary = events.findIndex((e) => e.type === "session/end-seed");
    if (boundary < 0) throw Error("Missing seed boundary");
    cut = boundary + 1;
  }
  if ((cut ?? 0) > events.length) throw Error("Invalid seed boundary");
  let status = "idle",
    title = "",
    name = "",
    steps = 0,
    calls = 0,
    errors = 0,
    turns = 0,
    replies = 0,
    usage = 0,
    tokens = 0;
  let first = null,
    last = header.createdAt,
    open = false,
    waiting = false;
  const tools = new Map(),
    catalog = new Map(),
    pending = new Map(),
    activity = [];
  const remember = (time, kind, tool = "") => {
    if (activity.length >= 10) activity.shift();
    activity.push({ time, kind, tool });
  };
  for (let i = cut ?? 0; i < events.length; i++) {
    const { type, time, data: d = {} } = events[i];
    if (type === "session/title") {
      title = label(d.title);
      continue;
    }
    if (type === "subagent/descriptor") {
      name = label(d.label);
      continue;
    }
    if (type === "subagent/catalog") {
      if (typeof d.childId === "string") catalog.set(d.childId, label(d.label));
      continue;
    }
    if (!valid(time)) continue;
    switch (type) {
      case "turn/start":
        turns++;
        open = true;
        waiting = false;
        pending.clear();
        remember(time, "start");
        break;
      case "step/start":
        steps++;
        open = true;
        break;
      case "assistant/message": {
        replies++;
        const u = d.usage ?? {};
        const n = valid(u.totalTokens)
          ? u.totalTokens
          : valid(u.inputTokens) && valid(u.outputTokens)
            ? u.inputTokens + u.outputTokens
            : null;
        if (valid(n)) {
          tokens += n;
          usage++;
        }
        remember(time, "model");
        break;
      }
      case "approval/asked":
        waiting = true;
        remember(time, "approval");
        break;
      case "approval/decided":
        waiting = false;
        break;
      case "tool/call": {
        const tool = label(d.name) || "?";
        calls++;
        tools.set(tool, (tools.get(tool) || 0) + 1);
        if (typeof d.callId === "string") pending.set(d.callId, tool);
        remember(time, "tool", tool);
        break;
      }
      case "tool/result": {
        const msg = d.message ?? {},
          id = msg.toolCallId ?? msg.source?.callId ?? d.callId;
        if (msg.isError === true) {
          errors++;
          remember(time, "toolError", pending.get(id) || "");
        }
        pending.delete(id);
        break;
      }
      case "turn/end": {
        open = false;
        waiting = false;
        pending.clear();
        const reason = d.reason?.kind;
        status =
          reason === "completed"
            ? "done"
            : reason === "error"
              ? "error"
              : ["aborted", "interrupted"].includes(reason)
                ? "stopped"
                : "unknown";
        remember(time, status);
        break;
      }
      case "llm/retry":
        remember(time, "retry");
        break;
      case "team/message/delivered":
        remember(time, "delivery");
        break;
      default:
        continue;
    }
    first ??= time;
    last = Math.max(last, time);
  }
  if (open) status = live ? (waiting ? "waiting" : "running") : "unfinished";
  return {
    title,
    name,
    status,
    turns,
    steps,
    calls,
    errors,
    first,
    last,
    replies,
    usage,
    tokens: usage && valid(tokens) ? tokens : null,
    tools: [...tools].sort((a, b) => b[1] - a[1]).slice(0, 6),
    activity,
    catalog: [...catalog],
  };
}

export function describe(records, cache) {
  const headers = new Map(records.map((r) => [r.header.id, r.header]));
  const delegates = new Map();
  for (const [id, summary] of cache) {
    if (!headers.has(id)) continue;
    for (const [child, label] of summary.catalog ?? []) {
      if (headers.get(child)?.parentSession === id) delegates.set(child, label);
    }
  }
  const rows = records.map(({ header: h, live }) => {
    const { id } = h;
    const summary = cache.get(id);
    const { catalog, ...fields } = summary ?? {};
    const parent =
      (h.origin === "subagent" || delegates.has(id)) &&
      headers.has(h.parentSession)
        ? h.parentSession
        : null;
    return {
      id,
      created: h.createdAt,
      project: h.cwd || "",
      parent,
      child: h.origin === "subagent" || delegates.has(id),
      live,
      status: "loading",
      ...fields,
      name: fields.name || delegates.get(id) || "",
    };
  });
  // Guard damaged legacy parent chains. Never assign a child to an unrelated top-level run.
  const index = new Map(rows.map((r) => [r.id, r]));
  for (const row of rows) {
    let ptr = row;
    const visited = new Set();
    while (ptr.parent) {
      if (visited.has(ptr.id)) {
        ptr.parent = null;
        break;
      }
      visited.add(ptr.id);
      ptr = index.get(ptr.parent);
    }
  }
  for (const row of rows) {
    let root = row;
    while (root.parent) root = index.get(root.parent);
    row.root = root.id;
    row.project = root.project || row.project;
  }
  return rows;
}
