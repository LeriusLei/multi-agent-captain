// DSH Desktop web client. React belongs to the host's module table.
window.__ModuleLoader__.load({
  id: "multiagent-captain",
  factory(require) {
    const { createElement: h, useState, useEffect, useRef } = require("react");
    const NS = "multiagent-captain";
    const styles = `.mc-root{--fg:var(--dsw-alias-label-primary,#202631);--dim:var(--dsw-alias-label-secondary,#606979);--bg:var(--dsw-alias-bg-base,#f8f9fc);--line:var(--dsw-alias-border-l2,#dce0e9);--card:color-mix(in srgb,var(--bg) 96%,var(--fg));--blue:var(--dsw-alias-state-business-primary,#595bde);--soft:color-mix(in srgb,var(--blue) 10%,var(--card));--red:var(--dsw-alias-state-error-primary,#d74a4a);--teal:#1cac90;container-type:inline-size;flex:1;min-width:0;min-height:0;height:100%;width:100%;overflow:auto;background:var(--bg);color:var(--fg);font:13px/1.48 system-ui,sans-serif;font-variant-numeric:tabular-nums}
.mc-root *{box-sizing:border-box}
.mc-body{max-width:1440px;padding:15px 18px 30px;margin:auto;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.mc-root :is(h1,h2,p){margin:0;color:inherit;line-height:1.4}
.mc-root h1{font-size:18px;font-weight:680}
.mc-root h2{font-size:14px;font-weight:620}
.mc-root small,.mc-dim{font-size:12px;color:var(--dim)}
.mc-root strong{font-weight:620}
.mc-root :is(button,input,select){font:inherit;font-size:12px;color:inherit;background:none;border:1px solid transparent;border-radius:7px;max-width:100%;min-width:0;padding:6px 9px}
.mc-root :is(input,select){border-color:var(--line);background:var(--card)}
.mc-root button,.mc-root summary{cursor:pointer}
.mc-root button:disabled{opacity:.4;cursor:default}
.mc-root button:hover,.mc-root button[aria-pressed=true]{color:var(--blue);background:var(--soft)}
.mc-root :is(button,input,select,summary):focus-visible{outline:2px solid var(--blue);outline-offset:1px}
.mc-row,.mc-between,.mc-nav,.mc-roles{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.mc-between{justify-content:space-between}
.mc-root .mc-action{border-color:var(--line);background:var(--card);display:inline-flex;gap:5px;align-items:center;white-space:nowrap}
.mc-nav{gap:4px}.mc-nav button{color:var(--blue);max-width:220px}
.mc-clip{white-space:nowrap;text-overflow:ellipsis;overflow:hidden;display:block;min-width:0}
.mc-nav strong{max-width:65%}
.mc-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:var(--card);border:1px solid var(--line);border-radius:10px;padding:11px 0}
.mc-stats>div{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;padding:0 14px;border-left:1px solid var(--line)}
.mc-stats>div:first-child{border-left:none}
.mc-stats strong{font-size:18px;line-height:1.2}
.mc-card{border-radius:10px;border:1px solid var(--line);background:var(--card);overflow:hidden;min-width:0}
.mc-pad{padding:12px}
.mc-root .mc-muted{color:var(--dim)}
.mc-state{display:inline-flex;gap:5px;align-items:center;white-space:nowrap;font-size:11px;color:var(--dim)}
.mc-state:before{content:"";width:6px;height:6px;background:currentColor;border-radius:50%}
.mc-root .mc-running{color:var(--teal)}
.mc-root .mc-error{color:var(--red)}
.mc-root .mc-waiting{color:#d79b2d}
.mc-tag{background:var(--soft);color:var(--blue);padding:3px 7px;font-size:11px;border-radius:6px}
.mc-root .mc-link{color:var(--blue);padding:3px 4px}
.mc-flow{display:grid;gap:10px}
.mc-ribbon{display:flex;gap:3px;height:8px;overflow:hidden;border-radius:5px;background:var(--line)}
.mc-groups{display:flex;gap:5px;flex-wrap:wrap}
.mc-root .mc-group{display:inline-flex;gap:7px;align-items:center;border-color:var(--line);padding:5px 10px}
.mc-group i{width:7px;height:7px;border-radius:50%}
.mc-root .mc-group[aria-pressed=true]{border-color:var(--blue)}
.mc-root .mc-group:disabled{opacity:.55}
.mc-browse{display:grid;gap:8px;border-top:1px solid var(--line)}
.mc-browse input{flex:1;min-width:120px}
.mc-root .mc-pager{display:flex;align-items:center;gap:7px}
.mc-board{display:grid;grid-template-columns:minmax(0,1fr) 245px;border-top:1px solid var(--line)}
.mc-map{overflow:auto;max-height:344px;background:radial-gradient(var(--line) 1px,transparent 1px) 0 0/14px 14px,var(--bg);position:relative;scrollbar-width:thin}
.mc-canvas{position:relative;min-width:100%}
.mc-canvas>svg{position:absolute;inset:0;overflow:visible;pointer-events:none}
.mc-canvas path{fill:none;stroke:color-mix(in srgb,var(--dim) 54%,transparent);stroke-width:1.5}
.mc-canvas path.mc-hot{stroke:var(--blue);stroke-width:2}
.mc-canvas path.mc-busy{stroke:var(--teal);stroke-dasharray:5 4;animation:mcDash 1.1s linear infinite}
@keyframes mcDash{to{stroke-dashoffset:-18}}
@media(prefers-reduced-motion:reduce){.mc-canvas path.mc-busy{animation:none}}
.mc-root button.mc-agent{position:absolute;display:grid;gap:4px;align-content:center;width:182px;height:70px;border:1px solid var(--line);text-align:start;background:var(--card);padding:8px 10px;box-shadow:0 1px 3px #1111}
.mc-root .mc-agent[aria-pressed=true]{border-color:var(--blue);background:var(--soft);color:var(--fg)}
.mc-agent .mc-between{flex-wrap:nowrap}
.mc-agent strong{max-width:108px}
.mc-detail{border-left:1px solid var(--line);padding:12px;min-width:0;display:flex;flex-direction:column;gap:9px}
.mc-detail h2,.mc-detail small{overflow-wrap:anywhere}
.mc-detail .mc-log{display:grid;gap:7px;margin-top:3px;list-style:none;padding:0;max-height:163px;overflow:auto}
.mc-log li{display:flex;gap:7px;align-items:center;font-size:12px}
.mc-log time{font-size:11px;color:var(--dim);font-variant-numeric:tabular-nums}
.mc-root .mc-bars{height:5px;border-radius:6px;background:var(--line);display:flex;overflow:hidden}
.mc-bars>i{height:100%;background:var(--blue);border-radius:5px}
.mc-root .mc-lanes{overflow:auto;padding:10px;max-height:344px}
.mc-root button.mc-lane{display:grid;width:100%;grid-template-columns:minmax(82px,130px) 1fr 62px;gap:8px;align-items:center;text-align:start;padding:9px 5px}
.mc-lane .mc-bars{height:9px}
.mc-root .mc-switch{background:var(--bg);display:inline-flex;border:1px solid var(--line);border-radius:8px;padding:2px}
.mc-switch button{padding:4px 9px}
.mc-grid{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(235px,100%),1fr))}
.mc-root button.mc-project{display:grid;gap:6px;text-align:left;padding:11px 12px;border-color:var(--line);background:var(--card);border-radius:10px;overflow:hidden}
.mc-root button.mc-project:hover,.mc-root .mc-item:hover{border-color:var(--blue);background:var(--soft)}
.mc-project strong{font-size:14px}
.mc-project .mc-between{flex-wrap:nowrap}
.mc-root button.mc-item{display:grid;align-items:center;gap:10px;width:100%;grid-template-columns:minmax(0,1fr) 100px 95px 110px 15px;text-align:start;border-bottom:1px solid var(--line);border-radius:0;padding:12px}
.mc-root button.mc-item:last-child{border-bottom:none}
.mc-item strong{font-size:13px}
.mc-empty{text-align:center;color:var(--dim);padding:20px 10px}
.mc-notice{border-left:3px solid var(--blue);padding:6px 10px;background:var(--soft);border-radius:4px;font-size:12px}
.mc-root details summary{font-weight:600}
.mc-root details[open] summary{margin-bottom:10px}
.mc-root .mc-meta{display:grid;gap:8px}
@container (max-width:850px){.mc-board{grid-template-columns:minmax(0,1fr)}.mc-detail{border-left:none;border-top:1px solid var(--line)}.mc-detail .mc-log{display:flex;gap:15px;margin:0;flex-wrap:wrap}.mc-root button.mc-item{grid-template-columns:minmax(0,1fr) 85px 75px 12px}.mc-item time{display:none}}
@container (max-width:590px){.mc-body{padding:10px;gap:9px}.mc-stats{grid-template-columns:1fr 1fr;row-gap:10px}.mc-stats>div:nth-child(3){border:0}.mc-root .mc-hide{display:none}.mc-root button.mc-item{grid-template-columns:minmax(0,1fr) 78px 12px}.mc-root input{width:100%}.mc-nav strong{max-width:90%}.mc-root .mc-map{max-height:275px}}`;
    const txt = (cn, en) => [cn, en];
    const statusLabels = {
      running: txt("执行中", "Running"),
      waiting: txt("待确认", "Approval"),
      done: txt("已完成", "Done"),
      error: txt("出错", "Error"),
      stopped: txt("已中止", "Stopped"),
      unfinished: txt("缺少结束记录", "No end"),
      idle: txt("无执行记录", "Idle"),
      loading: txt("读取中", "Loading"),
      unavailable: txt("读取失败", "Unreadable"),
      unknown: txt("未标明", "Unknown"),
      start: txt("开始一轮", "Turn started"),
      model: txt("模型返回", "Model response"),
      approval: txt("请求确认", "Approval requested"),
      tool: txt("调用工具", "Tool call"),
      toolError: txt("工具报错", "Tool error"),
      retry: txt("模型重试", "Model retry"),
      delivery: txt("团队消息", "Team message"),
    };
    const group = (list, key) => {
      const result = new Map();
      for (const r of list) {
        const k = key(r);
        if (!result.has(k)) result.set(k, []);
        result.get(k).push(r);
      }
      return result;
    };
    const active = (r) => r.status === "running" || r.status === "waiting";
    const total = (items, key) => items.reduce((n, x) => n + (x[key] ?? 0), 0);
    const count = (n) => (n == null ? "—" : n.toLocaleString());
    const short = (n) =>
      n == null
        ? "—"
        : n >= 1e6
          ? (n / 1e6).toFixed(2) + "M"
          : n >= 1e3
            ? (n / 1000).toFixed(1) + "k"
            : count(n);
    const clock = (n) =>
      new Date(n).toLocaleTimeString([], {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    const when = (n) =>
      new Date(n).toLocaleString([], {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    const tail = (s) => s?.split(/[\\/]/).filter(Boolean).at(-1) || s;
    const div = (cls, ...items) =>
      h("div", { className: "mc-" + cls }, ...items);
    const btn = (text, fn, cls = "", attrs = {}) =>
      h(
        "button",
        {
          type: "button",
          className: cls ? "mc-" + cls : "",
          onClick: fn,
          ...attrs,
        },
        ...(Array.isArray(text) ? text : [text]),
      );
    const small = (s) => h("small", null, s);
    const title = (s) => h("h2", null, s);
    const clip = (s, k = "span") => h(k, { title: s, className: "mc-clip" }, s);
    const badge = (s) => h("span", { className: "mc-tag" }, s);
    function icon({ size = 18 } = {}) {
      return h(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.7,
          strokeLinecap: "round",
          "aria-hidden": true,
        },
        h("path", { d: "M7 12h2q3 0 3-3t3-3h2M9 12q3 0 3 3t3 3h2" }),
        [
          [4, 12],
          [20, 6],
          [20, 18],
        ].map(([cx, cy]) => h("circle", { key: cy, cx, cy, r: 2.6 })),
      );
    }
    function families(rows) {
      const result = [];
      for (const [id, agents] of group(rows, (r) => r.root)) {
        const root = agents.find((r) => r.id === id);
        if (!root) continue;
        agents.sort((a, b) => a.created - b.created);
        const runs = agents.filter(active).length,
          errors = agents.filter((r) => r.status === "error").length;
        const latest = Math.max(...agents.map((r) => r.last ?? r.created));
        const status = agents.some((r) => r.status === "waiting")
          ? "waiting"
          : runs
            ? "running"
            : errors
              ? "error"
              : root.status;
        result.push({
          id,
          root,
          agents,
          runs,
          errors,
          latest,
          status,
          project: root.project,
        });
      }
      return result.sort(
        (a, b) => Number(!!b.runs) - Number(!!a.runs) || b.latest - a.latest,
      );
    }
    // A delegation is attached to the verified parent session. Siblings do not depend on one another.
    function layout(family) {
      const kids = group(family.agents, (r) => r.parent),
        points = new Map(),
        lines = [];
      let lane = 0,
        width = 0;
      function visit(row, depth) {
        const children = kids.get(row.id) || [];
        const targets = children.map((child) => visit(child, depth + 1));
        const x = 16 + depth * 234;
        const y = targets.length
          ? (targets[0].y + targets.at(-1).y) / 2
          : 16 + lane++ * 86;
        const point = { row, x, y };
        width = Math.max(width, x + 198);
        points.set(row.id, point);
        for (const to of targets) lines.push([point, to]);
        return point;
      }
      visit(family.root, 0);
      return { points, lines, width, height: Math.max(128, lane * 86 + 16) };
    }
    function useFeed(sessionId) {
      const [result, set] = useState({ rows: [], at: 0 }),
        [error, fail] = useState(false),
        [refresh, request] = useState(0);
      useEffect(() => {
        let stopped = false,
          timer,
          controller;
        async function poll() {
          if (stopped || document.hidden) return;
          const own = (controller = new AbortController());
          const deadline = setTimeout(() => own.abort(), 30000);
          let interval = 2200;
          try {
            const response = await fetch("api/multiagent-captain/status", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ sessionId }),
              signal: own.signal,
              cache: "no-store",
            });
            if (!response.ok) throw Error("unavailable");
            const snapshot = await response.json();
            if (!Array.isArray(snapshot.rows)) throw Error("invalid");
            if (!stopped && controller === own) {
              set(snapshot);
              fail(false);
            }
            if (snapshot.pending) interval = 1100;
          } catch {
            if (!stopped && controller === own) fail(true);
            interval = 5000;
          } finally {
            clearTimeout(deadline);
            if (!stopped && controller === own)
              timer = setTimeout(poll, interval);
          }
        }
        function changed() {
          clearTimeout(timer);
          controller?.abort();
          controller = null;
          if (!document.hidden) poll();
        }
        document.addEventListener("visibilitychange", changed);
        poll();
        return () => {
          stopped = true;
          clearTimeout(timer);
          controller?.abort();
          document.removeEventListener("visibilitychange", changed);
        };
      }, [sessionId, refresh]);
      return { result, error, reload: () => request((n) => n + 1) };
    }

    function Dashboard({ initialId, english }) {
      const [en, setLanguage] = useState(() => {
        try {
          const s = localStorage.getItem(NS + "-locale");
          if (s) return s === "en";
        } catch {}
        return english;
      });
      const setEn = (value) => {
        setLanguage(value);
        try {
          localStorage.setItem(NS + "-locale", value ? "en" : "zh");
        } catch {}
      };
      const t = (cn, english) => (en ? english : cn);
      const label = (k) => t(...(statusLabels[k] || statusLabels.unknown));
      const state = (k) =>
        h("span", { className: "mc-state mc-" + k }, label(k));
      const [opened, setOpened] = useState(initialId || null),
        [project, setProject] = useState(null),
        [picked, select] = useState(initialId || null);
      const [query, search] = useState(""),
        [only, filter] = useState(false),
        [limit, more] = useState(16);
      const [tab, mode] = useState("map"),
        [directory, list] = useState("projects");
      const main = useRef(null),
        viewport = useRef(null);
      const [zoom, scaleMap] = useState(100);
      const { result, error, reload } = useFeed(opened);
      const { rows, at, pending } = result;
      const familiesAll = families(rows),
        projects = group(familiesAll, (f) => f.project);
      const projectName = (s) =>
        projects.get(s)?.[0]?.root.projectTitle ||
        tail(s) ||
        t("未记录项目", "Unknown project");
      const familyName = (f) =>
        f.root.title || f.root.name || t("对话 ", "Chat ") + f.id.slice(0, 8);
      const scoped =
        project === null ? familiesAll : projects.get(project) || [];
      const target = opened
        ? familiesAll.find((f) => f.agents.some((r) => r.id === opened))
        : null;
      const [scope, setScope] = useState("all"),
        [bucket, setBucket] = useState("all"),
        [termAgent, setTerm] = useState(""),
        [offset, setOffset] = useState(0);
      const featured = target;
      const groupOf = (r) =>
        r.status === "running"
          ? "working"
          : r.status === "waiting"
            ? "waiting"
            : ["error", "stopped", "unavailable", "unfinished"].includes(
                  r.status,
                )
              ? "issues"
              : r.status === "done"
                ? "done"
                : "other";
      const kinds = [
        ["all", t("全部", "All"), "var(--blue)"],
        ["waiting", t("待确认", "Waiting"), "#d49a31"],
        ["issues", t("需检查", "Review"), "#e36964"],
        ["working", t("执行中", "Running"), "#1cac90"],
        ["done", t("已完成", "Done"), "#7094de"],
        ["other", t("其他", "Other"), "var(--dim)"],
      ];
      const visibleFamilies = scoped.filter(
        (f) => scope === "all" || f.agents.some((r) => groupOf(r) === scope),
      );
      function summary(items, value, change) {
        const parts = kinds.map(([id, caption, color]) => ({
          id,
          caption,
          color,
          n:
            id === "all"
              ? items.length
              : items.filter((r) => groupOf(r) === id).length,
        }));
        return div(
          "flow",
          div(
            "ribbon",
            ...parts
              .slice(1)
              .filter((p) => p.n)
              .map((p) =>
                h("span", {
                  style: { flex: p.n, background: p.color },
                  title: p.caption + " · " + p.n,
                }),
              ),
          ),
          div(
            "groups",
            ...parts
              .filter((p) => p.n || p.id === value || p.id === "all")
              .map((p) =>
                btn(
                  [
                    h("i", { style: { background: p.color } }),
                    p.caption,
                    h("strong", null, count(p.n)),
                  ],
                  () => change(p.id),
                  "group",
                  { "aria-pressed": value === p.id },
                ),
              ),
          ),
        );
      }
      function fleet() {
        return div(
          "card mc-pad mc-flow",
          div(
            "between",
            title(t("智能体工作流", "Agent workflow")),
            small(
              t(
                "按状态筛选下方项目与对话",
                "Filter projects and chats by status",
              ),
            ),
          ),
          summary(
            scoped.flatMap((f) => f.agents),
            scope,
            (id) => {
              setScope(id);
              more(16);
            },
          ),
        );
      }
      const name = (r, f) =>
        r.name ||
        (r.id === f.id
          ? r.child
            ? t("独立子任务", "Orphan")
            : t("主智能体", "Lead")
          : t("子智能体 ", "Agent ") + r.id.slice(0, 6));
      const large = target?.agents.length > 8;
      const members = target?.agents.filter((r) => r.id !== target.id) || [];
      const rank = (r) => kinds.findIndex(([k]) => k === groupOf(r));
      const matches = members
        .filter(
          (r) =>
            (bucket === "all" || groupOf(r) === bucket) &&
            [name(r, target), r.id].some((s) =>
              s.toLowerCase().includes(termAgent.trim().toLowerCase()),
            ),
        )
        .sort(
          (a, b) =>
            rank(a) - rank(b) ||
            (b.last ?? b.created) - (a.last ?? a.created) ||
            a.id.localeCompare(b.id),
        );
      const size = 5,
        maxPage = Math.max(0, Math.ceil(matches.length / size) - 1),
        page = Math.min(maxPage, offset);
      const chunk = matches.slice(page * size, (page + 1) * size);
      const memberMap = new Map(target?.agents.map((r) => [r.id, r]));
      const ids = new Set([target?.id]);
      function includePath(r) {
        while (r && !ids.has(r.id)) {
          ids.add(r.id);
          r = memberMap.get(r.parent);
        }
      }
      chunk.forEach(includePath);
      if (picked && bucket === "all" && !termAgent && page === 0)
        includePath(memberMap.get(picked));
      const shown = large
        ? { ...target, agents: target.agents.filter((r) => ids.has(r.id)) }
        : target;
      const chosen =
        shown?.agents.find((r) => r.id === picked) || chunk[0] || shown?.root;
      const graph = shown ? layout(shown) : null;
      function browse() {
        return div(
          "pad mc-browse",
          div(
            "between",
            title(t("子智能体", "Delegates") + " · " + members.length),
            small(
              t(
                "待确认和异常优先，保留上级路径",
                "Waiting and issues first · includes ancestors",
              ),
            ),
          ),
          summary(members, bucket, (id) => {
            setBucket(id);
            setOffset(0);
            select(null);
          }),
          div(
            "between",
            h("input", {
              type: "search",
              placeholder: t("搜索子智能体或 ID", "Find agent or ID"),
              value: termAgent,
              onChange: (e) => {
                setTerm(e.target.value);
                setOffset(0);
                select(null);
              },
            }),
            div(
              "pager",
              btn(
                "‹",
                () => {
                  setOffset(page - 1);
                  select(null);
                },
                "action",
                { "aria-label": t("上一页", "Previous"), disabled: page === 0 },
              ),
              small(
                matches.length
                  ? page * size +
                      1 +
                      "–" +
                      Math.min(matches.length, (page + 1) * size) +
                      " / " +
                      matches.length
                  : t("没有匹配的子任务", "No matching agents"),
              ),
              btn(
                "›",
                () => {
                  setOffset(page + 1);
                  select(null);
                },
                "action",
                {
                  "aria-label": t("下一页", "Next"),
                  disabled: page >= maxPage,
                },
              ),
            ),
          ),
        );
      }
      useEffect(() => {
        const panel = viewport.current;
        if (!panel || !chosen || !graph) return;
        const point = graph.points.get(chosen.id);
        if (!point) return;
        panel.scrollTop = Math.max(0, (point.y * zoom) / 100 - 90);
        panel.scrollLeft = Math.max(
          0,
          ((point.x + 210) * zoom) / 100 - panel.clientWidth,
        );
      }, [chosen?.id, tab, opened, project, zoom]);
      function visit(folder = null, id = null) {
        setScope("all");
        setBucket("all");
        setTerm("");
        setOffset(0);
        scaleMap(100);
        mode("map");
        setProject(folder);
        setOpened(id);
        select(id);
        search("");
        more(16);
        filter(false);
        if (folder === null && id === null) list("projects");
        if (main.current) main.current.scrollTop = 0;
      }
      function choose(id) {
        select(id);
      }

      function metrics(set) {
        const agents = set.flatMap((f) => f.agents);
        const values = [
          [agents.length, t("智能体", "Agents")],
          [agents.filter(active).length, t("进行中", "Active")],
          [
            set.filter((f) => f.agents.length > 1).length,
            t("协作对话", "Multi-agent chats"),
          ],
          [set.length, t("全部对话", "Chats")],
        ];
        if (target)
          values.splice(
            2,
            2,
            [total(agents, "calls"), t("工具调用", "Calls")],
            [
              agents.filter((r) => r.status === "error").length,
              t("异常退出", "Errors"),
            ],
          );
        return div(
          "stats",
          values.map(([value, key]) =>
            h("div", { key }, h("strong", null, count(value)), small(key)),
          ),
        );
      }
      function diagram(f) {
        const { points, lines, width, height } = graph;
        return h(
          "div",
          { className: "mc-map", ref: viewport },
          h(
            "div",
            {
              className: "mc-canvas",
              style: { width, height, zoom: zoom / 100 },
            },
            h(
              "svg",
              { width, height, "aria-hidden": true },
              lines.map(([a, b]) => {
                const x = a.x + 182,
                  y = a.y + 35,
                  x2 = b.x - 3,
                  y2 = b.y + 35;
                const cls = active(b.row)
                  ? "mc-busy"
                  : a.row === chosen || b.row === chosen
                    ? "mc-hot"
                    : "";
                return h("path", {
                  key: b.row.id,
                  className: cls,
                  d: `M${x} ${y} C${x + 28} ${y} ${x2 - 28} ${y2} ${x2} ${y2} m-5 -4 l5 4 -5 4`,
                });
              }),
            ),
            [...points.values()].map(({ x, y, row: r }) =>
              btn(
                [
                  div("between", clip(name(r, f), "strong"), state(r.status)),
                  clip(
                    count(r.steps) +
                      t(" 步", " steps") +
                      " · " +
                      count(r.calls) +
                      t(" 次工具调用", " calls"),
                    "small",
                  ),
                ],
                () => choose(r.id),
                "agent",
                {
                  key: r.id,
                  style: { left: x, top: y },
                  "aria-pressed": r === chosen,
                  title: name(r, f),
                },
              ),
            ),
          ),
        );
      }
      function lanes(f) {
        const times = f.agents.filter((r) => r.first != null);
        if (!times.length)
          return div(
            "empty",
            t("还没有可用的时间记录", "No timed activity yet"),
          );
        const start = Math.min(...times.map((r) => r.first)),
          end = Math.max(...times.map((r) => r.last)),
          scale = Math.max(1, end - start);
        return div(
          "lanes",
          div(
            "between",
            small(clock(start)),
            small(
              t(
                "首末活动区间，含等待",
                "First to last activity, including gaps",
              ),
            ),
            small(clock(end)),
          ),
          times.map((r) =>
            btn(
              [
                clip(name(r, f)),
                div(
                  "bars",
                  h("i", {
                    style: {
                      marginLeft: ((r.first - start) * 100) / scale + "%",
                      width:
                        (Math.max(0, r.last - r.first) * 100) / scale + "%",
                      minWidth: 3,
                      background: active(r) ? "var(--teal)" : undefined,
                    },
                  }),
                ),
                small(clock(r.last)),
              ],
              () => choose(r.id),
              "lane",
              { key: r.id, "aria-pressed": r === chosen },
            ),
          ),
        );
      }
      function detail(r, f) {
        const log = r.activity ?? [];
        return div(
          "detail",
          div("between", title(name(r, f)), state(r.status)),
          small(
            count(r.steps) +
              t(" 步", " steps") +
              " · " +
              count(r.calls) +
              t(" 次工具调用", " calls") +
              " · " +
              short(r.tokens) +
              " tokens",
          ),
          !log.length
            ? small(t("无可展示的步骤", "No recorded actions"))
            : h(
                "ol",
                { className: "mc-log" },
                log
                  .slice(-6)
                  .reverse()
                  .map((a, i) =>
                    h(
                      "li",
                      { key: i },
                      h("time", null, clock(a.time)),
                      clip(label(a.kind) + (a.tool ? " · " + a.tool : "")),
                    ),
                  ),
              ),
          r.errors
            ? small(
                r.errors +
                  t(
                    " 次工具报错，后续可能已恢复",
                    " tool errors, possibly recovered",
                  ),
              )
            : null,
        );
      }
      function workflow(f) {
        const role = t("智能体工作流", "Agent workflow");
        return div(
          "card",
          div(
            "pad mc-between",
            div("row", title(role), f.runs ? state(f.status) : null),
            div(
              "switch",
              btn(t("协作图", "Graph"), () => mode("map"), "", {
                "aria-pressed": tab === "map",
              }),
              btn(t("时间线", "Timeline"), () => mode("time"), "", {
                "aria-pressed": tab === "time",
              }),
            ),
          ),
          large ? browse() : null,
          div(
            "board",
            tab === "map" ? diagram(shown) : lanes(shown),
            detail(chosen, f),
          ),
          f.agents.length === 1
            ? div(
                "pad",
                small(
                  f.root.child
                    ? t(
                        "父会话不可用，单独显示子任务。",
                        "Parent unavailable. Showing this child alone.",
                      )
                    : t(
                        "该对话目前只记录了一个智能体。派生子任务后，连线会自动出现。",
                        "One agent recorded. Delegated agents appear automatically.",
                      ),
                ),
              )
            : div(
                "pad mc-between",
                small(
                  t(
                    "箭头表示任务委派，点击节点查看最近活动。",
                    "Arrows show delegation. Select an agent to inspect activity.",
                  ),
                ),
                div(
                  "row",
                  small(f.agents.length + t(" 个智能体", " agents")),
                  tab === "map"
                    ? div(
                        "switch",
                        btn("−", () => scaleMap(Math.max(40, zoom - 15)), "", {
                          "aria-label": t("缩小", "Zoom out"),
                          disabled: zoom <= 40,
                        }),
                        btn(zoom + "%", () => scaleMap(100), "", {
                          title: t("恢复原始大小", "Reset zoom"),
                        }),
                        btn("+", () => scaleMap(Math.min(160, zoom + 15)), "", {
                          "aria-label": t("放大", "Zoom in"),
                          disabled: zoom >= 160,
                        }),
                      )
                    : null,
                ),
              ),
        );
      }
      function directoryView() {
        const term = query.trim().toLowerCase();
        const filtered = visibleFamilies.filter(
          (f) =>
            (!only || f.agents.length > 1) &&
            (!term ||
              [
                familyName(f),
                f.project,
                projectName(f.project),
                ...f.agents.map((r) => r.name),
              ].some((s) => s?.toLowerCase().includes(term))),
        );
        const folders = group(filtered, (f) => f.project);
        const projectMode = project === null && directory === "projects";
        const entries = projectMode ? [...folders] : filtered;
        const switcher =
          project === null
            ? div(
                "switch",
                btn(
                  t("项目", "Projects"),
                  () => {
                    list("projects");
                    more(16);
                  },
                  "",
                  { "aria-pressed": projectMode },
                ),
                btn(
                  t("对话", "Chats"),
                  () => {
                    list("chats");
                    more(16);
                  },
                  "",
                  { "aria-pressed": !projectMode },
                ),
              )
            : title(t("项目对话", "Project chats"));
        return h(
          "section",
          { className: "mc-meta" },
          div(
            "between",
            div("row", switcher, small(count(entries.length))),
            div(
              "row",
              btn(
                t("只看多智能体", "Multi-agent only"),
                () => {
                  filter(!only);
                  more(16);
                },
                "action",
                { "aria-pressed": only },
              ),
              h("input", {
                type: "search",
                value: query,
                onChange: (e) => {
                  search(e.target.value);
                  more(16);
                },
                placeholder: t(
                  "搜索项目、对话或智能体",
                  "Project, chat or agent",
                ),
                "aria-label": t("搜索", "Search"),
              }),
            ),
          ),
          !entries.length
            ? div("empty", t("没有匹配的项目或对话", "No matches"))
            : projectMode
              ? div(
                  "grid",
                  entries.slice(0, limit).map(([folder, items]) => {
                    const running = items.reduce((s, f) => s + f.runs, 0);
                    const n = items.filter((f) => f.agents.length > 1).length;
                    return btn(
                      [
                        div(
                          "between",
                          clip(projectName(folder), "strong"),
                          running ? state("running") : small("›"),
                        ),
                        clip(folder || "—", "small"),
                        div(
                          "between",
                          small(items.length + t(" 个对话", " chats")),
                          badge(n + t(" 个协作对话", " multi-agent")),
                        ),
                      ],
                      () => visit(folder),
                      "project",
                      { key: folder, title: folder },
                    );
                  }),
                )
              : div(
                  "card",
                  entries
                    .slice(0, limit)
                    .map((f) =>
                      btn(
                        [
                          div(
                            "meta",
                            clip(familyName(f), "strong"),
                            clip(projectName(f.project), "small"),
                          ),
                          badge(f.agents.length + t(" 个智能体", " agents")),
                          state(f.status),
                          h(
                            "time",
                            { className: "mc-dim", key: "time" },
                            when(f.latest),
                          ),
                          "›",
                        ],
                        () => visit(f.project, f.id),
                        "item",
                        { key: f.id },
                      ),
                    ),
                ),
          entries.length > limit
            ? btn(t("显示更多", "Show more"), () => more(limit + 24), "action")
            : null,
        );
      }
      function usage(f) {
        const agents = f.agents;
        const recorded = agents.filter((r) => r.tokens != null),
          sum = total(recorded, "tokens");
        return h(
          "details",
          { className: "mc-card mc-pad" },
          h(
            "summary",
            null,
            t("用量与工具", "Usage and tools") +
              " · " +
              (recorded.length
                ? short(sum) + " tokens"
                : t("用量未知", "Unknown usage")),
          ),
          div(
            "meta",
            small(
              t(
                "总计覆盖整个对话，下方列出图中成员。仅统计上报用量，排除继承历史。",
                "Chat total · visible members below. Reported usage excludes inherited history.",
              ),
            ),
            ...shown.agents.map((r) =>
              btn(
                [
                  clip(name(r, f)),
                  div(
                    "bars",
                    h("i", {
                      style: {
                        width: (sum ? ((r.tokens || 0) * 100) / sum : 0) + "%",
                      },
                    }),
                  ),
                  small(short(r.tokens)),
                ],
                () => choose(r.id),
                "lane",
                { key: r.id, "aria-pressed": chosen === r },
              ),
            ),
            div(
              "row",
              ...(chosen.tools || []).map(([k, n]) =>
                h("span", { className: "mc-tag", key: k }, k + " × " + n),
              ),
            ),
            small(
              t("当前智能体有用量的回复", "Replies with usage for this agent") +
                " " +
                count(chosen.usage) +
                " / " +
                count(chosen.replies),
            ),
          ),
        );
      }
      const unavailable = rows.filter((r) => r.status === "unavailable").length;
      const crumbs = div(
        "nav",
        btn(t("全部项目", "All projects"), () => visit(), "link"),
        project !== null || target ? h("span", null, "›") : null,
        target
          ? btn(
              clip(projectName(target.project)),
              () => visit(target.project),
              "link",
            )
          : project !== null
            ? clip(projectName(project), "strong")
            : null,
        target ? "›" : null,
        target ? clip(familyName(target), "strong") : null,
      );
      return h(
        "div",
        { className: "mc-root", ref: main },
        h("style", null, styles),
        div(
          "body",
          div(
            "between",
            div(
              "row",
              icon({ size: 21 }),
              h("h1", null, t("多智能体洞察", "Multi-Agent Insights")),
            ),
            div(
              "row",
              small(
                error
                  ? t("连接中断", "Disconnected")
                  : !at
                    ? t("读取中…", "Loading…")
                    : pending
                      ? t("已分析 ", "Analyzed ") +
                        (rows.length - pending) +
                        " / " +
                        rows.length
                      : t("更新于 ", "Updated ") + clock(at),
              ),
              btn("↻ " + t("刷新", "Refresh"), reload, "action"),
              btn(en ? "中" : "EN", () => setEn(!en), "action"),
            ),
          ),
          error
            ? div(
                "notice",
                t(
                  "无法读取 DSH，保留上次结果并自动重试。",
                  "DSH unavailable. Keeping previous data and retrying.",
                ),
              )
            : null,
          unavailable
            ? div(
                "notice",
                unavailable +
                  t(
                    " 个会话读取失败，统计不完整。",
                    " sessions unavailable. Totals are partial.",
                  ),
              )
            : null,
          project !== null || opened ? crumbs : null,
          !at
            ? div("empty", t("正在读取会话列表…", "Loading conversations…"))
            : !rows.length
              ? div(
                  "empty",
                  t(
                    "还没有会话。在 DSH 开始对话后，这里会自动更新。",
                    "Start a DSH conversation to see activity.",
                  ),
                )
              : opened && !target
                ? div(
                    "notice",
                    t(
                      "找不到该对话，可从全部项目重新选择。",
                      "Conversation unavailable. Select another project.",
                    ),
                  )
                : h(
                    "div",
                    {
                      className: "mc-body",
                      style: { padding: 0, margin: 0, maxWidth: "none" },
                    },
                    metrics(target ? [target] : scoped),
                    featured ? workflow(featured) : fleet(),
                    target ? usage(target) : directoryView(),
                  ),
        ),
      );
    }
    function apply(ctx) {
      if (
        ctx.slots
          .entries?.("sidebar.panellist")
          ?.some((entry) => entry.options?.id === NS)
      )
        return;
      ctx.effect(() =>
        ctx.locale.register(NS, {
          zh: { title: "多智能体洞察", tab: "多智能体" },
          en: { title: "Multi-Agent Insights", tab: "Agents" },
        }),
      );
      const tr = ctx.locale.bind(NS);
      const screen = (id) =>
        h(Dashboard, {
          key: id || "overview",
          initialId: id,
          english: tr("tab") === "Agents",
        });
      const slot = (opts, render) =>
        ctx.effect(() =>
          ctx.slots.inject(opts.name, () =>
            ctx.slots.register({ ...opts, locale: NS }, render),
          ),
        );
      slot({ name: "main", key: NS }, () => screen(null));
      slot(
        {
          name: "sidebar.panellist",
          id: NS,
          order: -50,
          label: () => tr("title"),
        },
        icon,
      );
      slot(
        { name: "conversation.view", id: NS, order: 1, label: () => tr("tab") },
        (props) => screen(props.sessionId),
      );
    }
    return { name: NS, inject: ["slots", "locale"], apply };
  },
});
