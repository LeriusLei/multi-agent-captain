import { createHmac, randomBytes } from "node:crypto";
import { summarize, describe, mask } from "./activity.js";
export const name = "multiagent-captain";
export const inject = ["connection", "sessionQuery"];
const path = "/api/multiagent-captain/status";
const reply = (data, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });

// One background reader per host, shared across the sidebar and conversation tabs.
export function createReader(query) {
  let records = [],
    catalogRead,
    scanned = 0,
    disposed = false,
    worker,
    until = 0,
    focus = null;
  const cache = new Map(),
    revisions = new Map(),
    updated = new Map();
  const dirty = (id) => {
    if (!disposed) revisions.set(id, (revisions.get(id) ?? 0) + 1);
  };
  async function list() {
    if (catalogRead) return catalogRead;
    if (Date.now() - scanned < 3500) return;
    catalogRead = Promise.resolve()
      .then(() => query.listSessions())
      .then((fresh) => {
        if (disposed) return;
        const prev = new Map(records.map((r) => [r.header.id, r.live]));
        records = fresh;
        const ids = new Set();
        for (const {
          header: { id },
          live,
        } of records) {
          ids.add(id);
          if (prev.get(id) !== live) dirty(id);
        }
        for (const map of [cache, revisions, updated])
          for (const id of map.keys()) if (!ids.has(id)) map.delete(id);
        scanned = Date.now();
      })
      .finally(() => {
        catalogRead = null;
      });
    return catalogRead;
  }
  async function read({ header, live }) {
    const id = header.id,
      rev = revisions.get(id);
    let observed;
    try {
      observed = await query.observeSession(id, { projectionMode: "none" });
      cache.set(id, summarize(observed, live));
    } catch {
      cache.set(id, { status: "unavailable" });
    } finally {
      updated.set(id, Date.now());
      if (rev === revisions.get(id)) revisions.delete(id);
      observed?.[Symbol.dispose]?.();
    }
  }
  function next() {
    const now = Date.now();
    let best = null,
      rank = Infinity;
    for (const r of records) {
      const { header: h, live } = r,
        age = now - (updated.get(h.id) ?? 0);
      const known = cache.get(h.id);
      if (known && age < 1100) continue;
      if (
        known &&
        !revisions.has(h.id) &&
        !(
          live &&
          age >= 12000 &&
          ["running", "waiting"].includes(known.status)
        ) &&
        !(known.status === "unavailable" && age > 60000)
      )
        continue;
      const score =
        h.id === focus
          ? 0
          : live && revisions.has(h.id)
            ? 1
            : h.parentSession === focus && focus
              ? 2
              : !h.parentSession
                ? 3
                : 4;
      if (score < rank) {
        rank = score;
        best = r;
      }
    }
    return best;
  }
  async function drain() {
    while (!disposed && Date.now() < until) {
      const row = next();
      if (!row) break;
      await read(row);
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
  }
  return {
    dirty,
    close() {
      disposed = true;
      cache.clear();
      revisions.clear();
      updated.clear();
    },
    async snapshot(requested) {
      await list();
      if (disposed) throw Error("Closed");
      focus = requested;
      until = Date.now() + 8000;
      if (!worker)
        worker = drain()
          .catch(() => {})
          .finally(() => {
            worker = null;
          });
      const rows = describe(records, cache);
      return {
        rows,
        at: Date.now(),
        pending: rows.filter((r) => r.status === "loading").length,
      };
    },
  };
}
// Prefer DSH's explicit project membership. Older hosts may provide only cwd.
export function projectsFor(rows, workspaces) {
  const membership = new Map(),
    folders = new Map();
  for (const w of workspaces) {
    if (typeof w?.path !== "string" || !w.path) continue;
    folders.set(w.path, w);
    if (Array.isArray(w.sessionIds))
      for (const id of w.sessionIds) membership.set(id, w);
  }
  for (const row of rows) {
    const project = membership.get(row.root) ?? folders.get(row.project);
    if (!project) continue;
    row.project = project.path;
    if (typeof project.title === "string")
      row.projectTitle = project.title.trim().slice(0, 100);
  }
}
// Keep distinct folders separate without forwarding absolute working directories.
const salt = randomBytes(32);
export function privateProjects(rows) {
  for (const row of rows) {
    const path = row.project || "";
    const base = value => value.split(/[\\/]/).filter(Boolean).pop() || "";
    row.projectTitle = mask(base(row.projectTitle || path)).slice(0, 100);
    row.project = path ? createHmac("sha256",salt).update(path).digest("hex").slice(0,20) : "";
  }
}
export function apply(ctx) {
  const reader = createReader(ctx.sessionQuery);
  ctx.on("session/event", (session) => reader.dirty(session.id));
  ctx.effect(() => () => reader.close());
  ctx.effect(() =>
    ctx.connection.fetch.register({
      path,
      methods: ["POST"],
      requestBody: "buffered",
      async fetch(request) {
        let body;
        try {
          body = await request.json();
        } catch {
          return reply({ error: "invalid" }, 400);
        }
        if (
          !body ||
          typeof body !== "object" ||
          Array.isArray(body) ||
          (body.sessionId != null && typeof body.sessionId !== "string")
        )
          return reply({ error: "invalid" }, 400);
        try {
          const data = await reader.snapshot(body.sessionId ?? null);
          try {
            const folders = await ctx.get?.("workspaceRegistry")?.list();
            if (Array.isArray(folders)) projectsFor(data.rows, folders);
          } catch {
            /* Workspace metadata is optional. */
          }
          privateProjects(data.rows);
          return reply(data);
        } catch {
          return reply({ error: "sessions-unavailable" }, 503);
        }
      },
    }),
  );
}
