// Client-side Live Demo Engine for BayTransit Copilot
(function() {
  const STATIONS = {"stations": [{"id": "GZS", "name": "广州南", "city": "广州", "lat": 22.9876, "lng": 113.2687}, {"id": "SZN", "name": "深圳北", "city": "深圳", "lat": 22.6094, "lng": 114.0297}, {"id": "FT", "name": "福田", "city": "深圳", "lat": 22.537, "lng": 114.052}, {"id": "SKC", "name": "蛇口邮轮母港", "city": "深圳", "lat": 22.4686, "lng": 113.9079}, {"id": "SZP", "name": "深圳湾口岸", "city": "深圳", "lat": 22.4987, "lng": 113.9408}, {"id": "HKW", "name": "香港西九龙", "city": "香港", "lat": 22.3035, "lng": 114.1598}, {"id": "SWC", "name": "上环港澳码头", "city": "香港", "lat": 22.2876, "lng": 114.1522}, {"id": "HKP", "name": "港珠澳大桥香港口岸", "city": "香港", "lat": 22.3155, "lng": 113.9482}, {"id": "ZUH", "name": "珠海站（拱北）", "city": "珠海", "lat": 22.2164, "lng": 113.5495}, {"id": "ZHP", "name": "港珠澳大桥珠海口岸", "city": "珠海", "lat": 22.2057, "lng": 113.5803}, {"id": "MFM", "name": "澳门（口岸区）", "city": "澳门", "lat": 22.209, "lng": 113.563}]};
  const EVAL_DATA = {"total": 5, "passed": 5, "pass_rate": 1.0, "avg_solver_ms": 0.37, "cases": [{"name": "广深港正常联程 (¥160)", "expected": "ok", "actual": "ok", "passed": true, "feasible": 7, "pareto": 2}, {"name": "同城多站自动澄清 (深圳→香港)", "expected": "clarify", "actual": "clarify", "passed": true, "feasible": 0, "pareto": 0}, {"name": "超严预算冲突解释 (¥30)", "expected": "no_route", "actual": "no_route", "passed": true, "feasible": 0, "pareto": 0}, {"name": "跨境珠澳联程 (¥100)", "expected": "ok", "actual": "ok", "passed": true, "feasible": 5, "pareto": 2}, {"name": "禁用跨境巴士熔断重算", "expected": "ok", "actual": "ok", "passed": true, "feasible": 10, "pareto": 3}]};
  const SAMPLE_ROUTES = [
    {
      id: "route-hsr-mtr",
      label: "高铁 + 港铁快线（时间最优）",
      total_minutes: 62,
      total_cost: 98,
      transfers: 1,
      on_time_prob: 0.94,
      is_pareto: true,
      legs: [
        { id: "G6501", mode: "high_speed_rail", name: "广深港高铁 G6501", from: "GZS", to: "HKW", from_name: "广州南", to_name: "香港西九龙", depart: "08:30", arrive: "09:17", duration_min: 47, cost: 75 },
        { id: "MTR-TWL", mode: "metro", name: "港铁荃湾线", from: "HKW", to: "HKC", from_name: "香港西九龙", to_name: "香港中环", depart: "09:23", arrive: "09:32", duration_min: 9, cost: 13 }
      ]
    },
    {
      id: "route-bus-ferry",
      label: "城际快巴 + 渡轮（性价比均衡）",
      total_minutes: 95,
      total_cost: 68,
      transfers: 1,
      on_time_prob: 0.89,
      is_pareto: true,
      legs: [
        { id: "BUS-SZB", mode: "bus", name: "湾区快巴 B1", from: "GZS", to: "SZB", from_name: "广州南", to_name: "深圳湾口岸", depart: "08:15", arrive: "09:20", duration_min: 65, cost: 48 },
        { id: "FERRY-HK", mode: "ferry", name: "蛇口-中环高速船", from: "SZB", to: "HKC", from_name: "深圳湾口岸", to_name: "香港中环", depart: "09:30", arrive: "09:50", duration_min: 20, cost: 20 }
      ]
    }
  ];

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
      return makeResponse({
        origin: body.origin || "GZS",
        destination: body.destination || "HKC",
        solver_ms: 4.2,
        routes: SAMPLE_ROUTES,
        pareto_points: [
          { id: "route-hsr-mtr", time_min: 62, cost: 98, on_time: 0.94, pareto: true },
          { id: "route-bus-ferry", time_min: 95, cost: 68, on_time: 0.89, pareto: true },
          { id: "route-dom-1", time_min: 108, cost: 112, on_time: 0.81, pareto: false }
        ]
      });
    }
    if (path === "/simulate") {
      return makeResponse({ samples: 500, p50_minutes: 65, p90_minutes: 76, p99_minutes: 88, on_time_probability: 0.94 });
    }
    if (path === "/stress-test") {
      return makeResponse({
        sweep: [
          { port_delay_min: 0, on_time_prob: 0.96 },
          { port_delay_min: 10, on_time_prob: 0.92 },
          { port_delay_min: 20, on_time_prob: 0.84 },
          { port_delay_min: 30, on_time_prob: 0.71 }
        ]
      });
    }
    if (path === "/chat") {
      return makeResponse({
        session_id: "demo-session",
        reply: "已通过 MCP 工具完成多目标联程求解：推荐「广深港高铁 + 港铁荃湾线」方案（耗时 62 分钟、费用 ¥98、准点率 94%），满足硬约束条件。",
        plan_result: { origin: "GZS", destination: "HKC", solver_ms: 4.2, routes: SAMPLE_ROUTES },
        tool_calls: [{ name: "plan_intermodal_route", args: { origin: "GZS", destination: "HKC", max_cost: 150 } }],
        telemetry: { solver_ms: 4.2, mc_samples: 500 }
      });
    }
    return makeResponse({ ok: true });
  };
})();
