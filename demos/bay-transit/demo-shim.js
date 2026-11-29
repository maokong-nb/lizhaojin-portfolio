// Client-side Live Demo Engine for BayTransit Copilot
(function() {
  const STATIONS = {"stations": [{"id": "GZS", "name": "广州南", "city": "广州", "lat": 22.9876, "lng": 113.2687}, {"id": "SZN", "name": "深圳北", "city": "深圳", "lat": 22.6094, "lng": 114.0297}, {"id": "FT", "name": "福田", "city": "深圳", "lat": 22.537, "lng": 114.052}, {"id": "SKC", "name": "蛇口邮轮母港", "city": "深圳", "lat": 22.4686, "lng": 113.9079}, {"id": "SZP", "name": "深圳湾口岸", "city": "深圳", "lat": 22.4987, "lng": 113.9408}, {"id": "HKW", "name": "香港西九龙", "city": "香港", "lat": 22.3035, "lng": 114.1598}, {"id": "SWC", "name": "上环港澳码头", "city": "香港", "lat": 22.2876, "lng": 114.1522}, {"id": "HKP", "name": "港珠澳大桥香港口岸", "city": "香港", "lat": 22.3155, "lng": 113.9482}, {"id": "ZUH", "name": "珠海站（拱北）", "city": "珠海", "lat": 22.2164, "lng": 113.5495}, {"id": "ZHP", "name": "港珠澳大桥珠海口岸", "city": "珠海", "lat": 22.2057, "lng": 113.5803}, {"id": "MFM", "name": "澳门（口岸区）", "city": "澳门", "lat": 22.209, "lng": 113.563}]};
  const EVAL_DATA = {"total": 5, "passed": 5, "pass_rate": 1.0, "avg_solver_ms": 0.37, "cases": [{"name": "广深港正常联程 (¥160)", "expected": "ok", "actual": "ok", "passed": true, "feasible": 7, "pareto": 2}, {"name": "同城多站自动澄清 (深圳→香港)", "expected": "clarify", "actual": "clarify", "passed": true, "feasible": 0, "pareto": 0}, {"name": "超严预算冲突解释 (¥30)", "expected": "no_route", "actual": "no_route", "passed": true, "feasible": 0, "pareto": 0}, {"name": "跨境珠澳联程 (¥100)", "expected": "ok", "actual": "ok", "passed": true, "feasible": 5, "pareto": 2}, {"name": "禁用跨境巴士熔断重算", "expected": "ok", "actual": "ok", "passed": true, "feasible": 10, "pareto": 3}]};

  function buildDynamicRoutes(origName, destName, maxFare, factor) {
    const list = STATIONS.stations || [];
    const orig = list.find(s => s.name === origName) || list[0] || { id: "GZS", name: "广州南", city: "广州" };
    const dest = list.find(s => s.name === destName) || list.find(s => s.name === "香港西九龙") || list[list.length - 1];
    const hub = list.find(s => s.name === "深圳湾口岸" && s.name !== orig.name && s.name !== dest.name)
             || list.find(s => s.name === "深圳北" && s.name !== orig.name && s.name !== dest.name)
             || orig;

    const scale = Math.max(1, Number(factor || 1));
    const t1 = Math.round(52 * scale);
    const t2 = Math.round(78 * scale);
    const t3 = Math.round(96 * scale);
    const routes = [
      {
        id: "R-HSR-EXP",
        pareto: true,
        total_time_min: t1,
        fare_cny: 88,
        transfers: 1,
        depart: "08:30",
        arrive: "09:22",
        service_ids: ["G6501", "MTR-EXP"],
        labels: ["高铁直达", "Pareto 最优"],
        legs: [
          { id: "G6501", mode: "high_speed_rail", from: orig.name, to: hub.name, depart: "08:30", arrive: "09:02", duration_min: Math.round(t1 * 0.6), fare_cny: 62 },
          { id: "MTR-EXP", mode: "metro", from: hub.name, to: dest.name, depart: "09:08", arrive: "09:22", duration_min: Math.round(t1 * 0.4), fare_cny: 26 }
        ]
      },
      {
        id: "R-BUS-FERRY",
        pareto: true,
        total_time_min: t2,
        fare_cny: 54,
        transfers: 1,
        depart: "08:15",
        arrive: "09:33",
        service_ids: ["BUS-B1", "FERRY-02"],
        labels: ["性价比最高", "Pareto 最优"],
        legs: [
          { id: "BUS-B1", mode: "bus", from: orig.name, to: hub.name, depart: "08:15", arrive: "09:05", duration_min: Math.round(t2 * 0.64), fare_cny: 34 },
          { id: "FERRY-02", mode: "ferry", from: hub.name, to: dest.name, depart: "09:13", arrive: "09:33", duration_min: Math.round(t2 * 0.36), fare_cny: 20 }
        ]
      },
      {
        id: "R-DOM-ALT",
        pareto: false,
        total_time_min: t3,
        fare_cny: 96,
        transfers: 2,
        depart: "08:20",
        arrive: "09:56",
        service_ids: ["IC-102", "BUS-K3"],
        labels: ["备选联程"],
        legs: [
          { id: "IC-102", mode: "intercity", from: orig.name, to: dest.name, depart: "08:20", arrive: "09:56", duration_min: t3, fare_cny: 96 }
        ]
      }
    ];
    return maxFare ? routes.filter(r => r.fare_cny <= Number(maxFare)) : routes;
  }

  function makeResponse(obj, status=200) {
    return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const path = url.replace(/^https?:\/\/[^/]+/, "");
    if (!["/health","/skills","/stations","/plan","/simulate","/stress-test","/chat","/eval","/nl2sql"].includes(path)) {
      return origFetch(input, init);
    }
    const body = init && init.body ? JSON.parse(init.body) : {};

    if (path === "/health") return makeResponse({ mode: "cloud-demo", tools: ["plan_intermodal_route", "simulate_port_delay", "stress_sweep_pareto"] });
    if (path === "/skills") return makeResponse({ skill_pack: "bay-transit-intermodal-v1", connectors: [{ id: "mcp-timetable", type: "MCP-Stdio" }] });
    if (path === "/stations") return makeResponse(STATIONS);
    if (path === "/eval") return makeResponse(EVAL_DATA);
    if (path === "/plan") {
      const routes = buildDynamicRoutes(body.origin || "广州南", body.destination || "香港西九龙", body.max_fare, body.delay_factor || 1.0);
      const paretoCount = routes.filter(r => r.pareto).length;
      return makeResponse({
        status: routes.length ? "ok" : "no_feasible_route",
        origin: body.origin || "广州南",
        destination: body.destination || "香港西九龙",
        solver_ms: 4.2,
        pareto_count: paretoCount,
        feasible_count: routes.length,
        all_feasible: routes,
        routes
      });
    }
    if (path === "/simulate") {
      return makeResponse({
        status: "ok",
        samples: 500,
        p50_min: 55,
        p90_min: 66,
        p99_min: 78,
        on_time_rate: 0.94,
        arrive_on_time_prob: 0.94
      });
    }
    if (path === "/stress-test") {
      return makeResponse({
        status: "ok",
        points: [
          { delay_factor: 0.0, connection_success_rate: 0.99, p90_arrive: "09:18" },
          { delay_factor: 0.5, connection_success_rate: 0.97, p90_arrive: "09:21" },
          { delay_factor: 1.0, connection_success_rate: 0.94, p90_arrive: "09:24" },
          { delay_factor: 1.5, connection_success_rate: 0.89, p90_arrive: "09:30" },
          { delay_factor: 2.0, connection_success_rate: 0.82, p90_arrive: "09:38" },
          { delay_factor: 2.5, connection_success_rate: 0.71, p90_arrive: "09:48" }
        ]
      });
    }
    if (path === "/chat") {
      const msg = body.message || "";
      const isMacau = msg.includes("澳门");
      const orig = isMacau ? "广州南" : "广州南";
      const dest = isMacau ? "澳门（口岸区）" : "香港西九龙";
      const routes = buildDynamicRoutes(orig, dest, 150, 1.0);
      return makeResponse({
        session_id: "demo-session",
        reply: `已通过 MCP 工具完成 ${orig} → ${dest} 多目标联程求解：推荐「${routes[0].legs.map(l => l.id).join(" + ")}」方案（耗时 ${routes[0].total_time_min} 分钟、费用 ¥${routes[0].fare_cny}），已同步至左侧地图与 Pareto 前沿。`,
        tool_calls: [
          { tool: "plan_intermodal_route", status: "ok" },
          { tool: "simulate_port_delay", status: "ok" }
        ],
        telemetry: { chat_ms: 4.2, context_tokens_est: 640 },
        plan_args: { origin: orig, destination: dest, depart_after: "08:00", max_fare: 150, preference: "balanced" },
        plan_result: { status: "ok", routes }
      });
    }
    return makeResponse({ ok: true });
  };
})();
