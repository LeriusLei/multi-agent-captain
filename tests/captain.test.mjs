import test from "node:test";
import assert from "node:assert/strict";
import { summarize, describe } from "../dsh/activity.js";
import {
  apply,
  createReader,
  projectsFor,
  privateProjects,
} from "../dsh/index.js";

const session = (id, parentSession, origin, live = false) => ({
  header: { id, createdAt: 1, cwd: "/work/" + id, parentSession, origin },
  live,
});
const event = (type, data = {}, time = 2) => ({ type, time, data });
const base = session("lead");
const run = (events, live = false) => summarize({ ...base, events }, live);

test("Exclude inherited work, private payloads and unreported token counts", () => {
  const events = [
    event("assistant/message", { usage: { totalTokens: 4500 } }),
    event("session/end-seed"),
    event("session/title", { title: "Review" }),
    event("turn/start"),
    event("step/start"),
    event("assistant/message", {
      text: "private",
      usage: { inputTokens: 23, outputTokens: 17 },
    }),
    event("assistant/message", { text: "private" }),
    event("tool/call", {
      callId: "a",
      name: "read",
      arguments: { path: "private" },
    }),
    event("tool/result", {
      message: { toolCallId: "a", isError: true, text: "private" },
    }),
    event("turn/end", { reason: { kind: "completed" } }, 7),
  ];
  const result = summarize({ ...base, events, inheritedEventCount: 2 }, false);
  assert.equal(result.tokens, 40);
  assert.deepEqual(
    [
      result.usage,
      result.replies,
      result.turns,
      result.steps,
      result.calls,
      result.errors,
      result.last,
    ],
    [1, 2, 1, 1, 1, 1, 7],
  );
  assert.equal(result.status, "done");
  assert.equal(result.title, "Review");
  assert.equal(JSON.stringify(result).includes("private"), false);
  assert.equal(
    summarize({ header: { ...base.header, isSeeded: true }, events }, false)
      .tokens,
    40,
  );
  assert.throws(() =>
    summarize(
      { header: { ...base.header, isSeeded: true }, events: [] },
      false,
    ),
  );
  assert.equal(run([]).tokens, null);
  assert.equal(
    run([event("assistant/message", { usage: { totalTokens: 0 } })]).tokens,
    0,
  );
});

test("A stale unfinished ledger cannot masquerade as a running agent", () => {
  const events = [event("turn/start"), event("step/start")];
  assert.equal(run(events).status, "unfinished");
  assert.equal(run(events, true).status, "running");
  events.push(event("approval/asked"));
  assert.equal(run(events, true).status, "waiting");
  events.push(event("approval/decided"));
  assert.equal(run(events, true).status, "running");
  events.push(event("turn/end", { reason: { kind: "error" } }));
  assert.equal(run(events, true).status, "error");
  assert.equal(run(Array(30).fill(event("llm/retry"))).activity.length, 10);
});

test("Only verified delegation links connect agents, project membership follows the root", () => {
  const records = [
    base,
    session("fork", "lead", "fork"),
    session("a", "lead", "subagent"),
    session("b", "a"),
    session("missing", "absent", "subagent"),
  ];
  const rows = describe(
    records,
    new Map([
      [
        "a",
        run([
          event("subagent/catalog", { childId: "b", label: "Reviewer" }),
          event("subagent/catalog", { childId: "fork" }),
        ]),
      ],
    ]),
  );
  projectsFor(rows, [
    { path: "/project", title: "Alpha", sessionIds: ["lead"] },
  ]);
  assert.deepEqual(
    rows.map((r) => r.root),
    ["lead", "fork", "lead", "lead", "missing"],
  );
  assert.deepEqual(
    rows.map((r) => r.projectTitle),
    ["Alpha", undefined, "Alpha", "Alpha", undefined],
  );
  assert.equal(rows[3].name, "Reviewer");
  assert.equal(rows[3].catalog, undefined);
  assert.equal(rows[4].parent, null);
  assert.equal(rows[4].child, true);
  const cycle = describe(
    [session("x", "y", "subagent"), session("y", "x", "subagent")],
    new Map(),
  );
  assert.equal(cycle.filter((r) => !r.parent).length, 1);
});

test("Concurrent viewers share one read, dispose observations, and handle damaged sessions", async (t) => {
  let list = 0,
    read = 0,
    disposed = 0;
  const reader = createReader({
    async listSessions() {
      list++;
      return [base, session("lost")];
    },
    async observeSession(id, opts) {
      assert.deepEqual(opts, { projectionMode: "none" });
      read++;
      if (id === "lost") throw Error("private failure");
      return {
        ...base,
        events: [event("turn/start")],
        [Symbol.dispose]() {
          disposed++;
        },
      };
    },
  });
  t.after(() => reader.close());
  const snapshot = () => reader.snapshot("lead");
  await Promise.all([snapshot(), snapshot()]);
  let data;
  for (let i = 0; i < 40; i++) {
    data = await snapshot();
    if (!data.pending) break;
    await new Promise((resolve) => setTimeout(resolve, 15));
  }
  assert.deepEqual([list, read, disposed], [1, 2, 1]);
  assert.deepEqual(
    data.rows.map((r) => r.status),
    ["unfinished", "unavailable"],
  );
  assert.equal(JSON.stringify(data).includes("private"), false);
});

test("Plugin endpoint validates requests and never discloses backend exceptions", async (t) => {
  let route;
  const cleanup = [];
  apply({
    sessionQuery: {
      listSessions() {
        throw Error("private");
      },
    },
    connection: {
      fetch: {
        register(handler) {
          route = handler;
          return () => {};
        },
      },
    },
    on() {},
    effect(fn) {
      cleanup.push(fn());
    },
  });
  t.after(() => cleanup.forEach((fn) => fn()));
  assert.deepEqual(route.methods, ["POST"]);
  const send = (body) =>
    route.fetch(
      new Request("http://localhost" + route.path, { method: "POST", body }),
    );
  assert.equal((await send("!")).status, 400);
  assert.equal((await send('{"sessionId":0}')).status, 400);
  const response = await send("{}");
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal((await response.text()).includes("private"), false);
});

test("Project labels omit ancestors and secrets without merging same-name folders", () => {
  const rows = [
    { project: "/private/a/app" },
    { project: "/private/b/app" },
    { project: "/private/a/app" },
  ];
  privateProjects(rows);
  assert.ok(rows.every((r) => r.projectTitle === "app"));
  assert.notEqual(rows[0].project, rows[1].project);
  assert.equal(rows[0].project, rows[2].project);
  assert.ok(!JSON.stringify(rows).includes("private"));
  const result = run([
    event("session/title", {
      title: "Deploy password=exampleCredential /home/owner/app",
    }),
  ]);
  assert.ok(!/exampleCredential|owner/.test(result.title));
});
