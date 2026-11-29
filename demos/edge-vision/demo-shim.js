// Client-side Live Demo Engine for EdgeVision FDE Copilot
(function() {
  const FLEET = {"nodes": [{"node_id": "RK3588-SiteA-01", "platform": "RK3588", "streams": 4, "latency_ms": 28.0, "cpu_pct": 56.0, "day_map": 0.855, "night_map": 0.41, "ir_mode": true, "status": "night_degraded"}, {"node_id": "RK3588-SiteA-02", "platform": "RK3588", "streams": 4, "latency_ms": 27.4, "cpu_pct": 54.0, "day_map": 0.855, "night_map": 0.81, "ir_mode": true, "status": "healthy_mixed_fp16"}, {"node_id": "Jetson-Orin-01", "platform": "Jetson Orin Nano", "streams": 10, "latency_ms": 8.5, "cpu_pct": 48.0, "day_map": 0.855, "night_map": 0.81, "ir_mode": true, "status": "healthy_mixed_fp16"}, {"node_id": "Jetson-Orin-02", "platform": "Jetson Orin Nano", "streams": 10, "latency_ms": 22.0, "cpu_pct": 89.0, "day_map": 0.87, "night_map": 0.82, "ir_mode": false, "status": "unpruned_overload"}]};
  const EVAL_DATA = {"total": 5, "passed": 5, "pass_rate": 1.0, "cases": [{"name": "Jetson 10路并发时延达标 (<=10ms)", "passed": true, "detail": "8.55 ms · 10 路"}, {"name": "红外夜间 mAP 恢复 (>=0.80)", "passed": true, "detail": "0.41 → 0.806"}, {"name": "30% L1 剪枝白天精度保持 (>=0.85)", "passed": true, "detail": "mAP = 0.855"}, {"name": "端云带宽节省 (>=90%)", "passed": true, "detail": "94.5% 本地闭环"}, {"name": "LangGraph HITL OTA 审批门就绪", "passed": true, "detail": "5 节点 SqliteSaver + interrupt()"}]};
  const BASE_PROPOSE = {"status": "awaiting_ota_approval", "thread_id": "edge-RK3588-SiteA-01-379d3c90", "trace": ["telemetry_ingest", "ablation_diagnose", "edge_cloud_router"], "proposal": {"type": "edge_ota_hitl", "node_id": "RK3588-SiteA-01", "ablation_steps": [{"step": "EXP-01", "action": "普通夜间校准样本翻倍 (20%→40%)", "night_map": 0.43, "verdict": "证伪：非样本数量问题"}, {"step": "EXP-02", "action": "原模型 FP32 夜间推理基线", "night_map": 0.82, "verdict": "确认：量化引入精度崩溃"}, {"step": "EXP-03", "action": "Backbone 前三层切回 FP16", "night_map": 0.76, "verdict": "锁定：首端伪RGB激活偏移"}, {"step": "ROOT-04", "action": "30% 红外校准集 + 前三层 FP16", "night_map": 0.81, "verdict": "闭环：近 FP32 (0.82) 上限"}], "routing_decision": {"recommended_mode": "Edge INT8 + First-3-Layers FP16 (Cloud VLM Fallback for conf < 0.35)", "edge_latency_ms": 28.0, "cloud_vlm_latency_ms": 420.0, "monthly_bandwidth_saved_gb": 740, "privacy_boundary": "100% 本地闭环推理，仅低置信度脱敏裁剪框异步复核"}}};
  const BASE_RAG = {"grounded": true, "injection_blocked": false, "citations": [{"topic": "红外夜视精度崩溃", "doc": "RK3588_IR_Calibration.md", "content": "低照度下摄像头自动切换为红外伪 RGB 灰度图，导致 Backbone 前三层激活分布偏移（夜间 mAP 0.83→0.41）。加入 30% 红外校准帧并将前 3 层保留 FP16 后，夜间 mAP 恢复至 0.81（接近 FP32 的 0.82）。"}]};
  const BASE_SQL = {"blocked": false, "read_only_verified": true, "sql": "SELECT node_id, platform, latency_ms, day_map, night_map, status FROM fleet WHERE night_map < 0.6 OR status != 'healthy_mixed_fp16' ORDER BY night_map ASC", "columns": ["node_id", "platform", "latency_ms", "day_map", "night_map", "status"], "rows": [["RK3588-SiteA-01", "RK3588", 28.0, 0.855, 0.41, "night_degraded"], ["Jetson-Orin-02", "Jetson Orin Nano", 22.0, 0.87, 0.82, "unpruned_overload"]], "row_count": 2};

  function makeResponse(obj, status=200) {
    return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const path = url.replace(/^https?:\/\/[^/]+/, "");
    if (!path.startsWith("/api/")) return origFetch(input, init);
    const body = init && init.body ? JSON.parse(init.body) : {};

    if (path === "/api/fleet") return makeResponse(FLEET);
    if (path === "/api/eval") return makeResponse(EVAL_DATA);
    if (path === "/api/graph-topology") {
      return makeResponse({
        nodes: [
          { id: "telemetry_ingest", label: "1. 遥测接入" },
          { id: "ablation_diagnose", label: "2. 消融定位" },
          { id: "edge_cloud_router", label: "3. 端云路由" },
          { id: "hitl_ota_gate", label: "4. OTA审批" },
          { id: "ota_canary_verify", label: "5. 灰度验收" }
        ],
        edges: [
          ["telemetry_ingest", "ablation_diagnose"],
          ["ablation_diagnose", "edge_cloud_router"],
          ["edge_cloud_router", "hitl_ota_gate"],
          ["hitl_ota_gate", "ota_canary_verify"]
        ]
      });
    }
    if (path === "/api/ablation/simulate") {
      const p = Number(body.pruning_pct ?? 30);
      const ir = Number(body.ir_calib_pct ?? 30);
      const fp16 = body.mixed_fp16_front !== false;
      const plat = body.platform || "Jetson Orin Nano";
      const isJetson = plat.includes("Jetson");
      const dayMap = Math.max(0.76, +(0.89 - Math.max(0, p - 10) * 0.0018).toFixed(3));
      const nightMap = Math.min(0.82, +(0.41 + (ir / 30) * 0.14 + (fp16 ? 0.26 : 0.02)).toFixed(3));
      const lat = +( (isJetson ? 22.0 : 42.0) * (1 - Math.min(45, p) * 0.012) * (fp16 ? 1.0 : 0.88) ).toFixed(2);
      const streams = isJetson ? Math.max(4, Math.min(16, Math.round(85 / lat))) : Math.max(2, Math.min(8, Math.round(110 / lat)));
      return makeResponse({
        platform: plat, pruning_pct: p, ir_calib_pct: ir, mixed_fp16_front: fp16,
        day_map: dayMap, night_map: nightMap, latency_ms: lat,
        max_1080p_streams: streams, cloud_bandwidth_saved_pct: 94.5
      });
    }
    if (path === "/api/agent/diagnose/propose") {
      const nid = body.node_id || "RK3588-SiteA-01";
      const res = JSON.parse(JSON.stringify(BASE_PROPOSE));
      res.thread_id = "edge-" + nid;
      res.proposal.node_id = nid;
      return makeResponse(res);
    }
    if (path === "/api/agent/diagnose/decide") {
      const ok = !!body.approved;
      return makeResponse({
        status: ok ? "canary_deployed" : "aborted_rollback",
        approved: ok,
        trace: ok
          ? ["telemetry_ingest", "ablation_diagnose", "edge_cloud_router", "hitl_ota_gate", "ota_canary_verify"]
          : ["telemetry_ingest", "ablation_diagnose", "edge_cloud_router", "hitl_ota_gate"],
        rollout_report: {
          rollout_id: "OTA-RK3588-CANARY-01",
          status_label: ok ? "已批准灰度下发" : "已拒绝并保持基线",
          before_night_map: "0.410",
          after_night_map: ok ? "0.810" : "0.410",
          edge_latency_ms: 8.5
        }
      });
    }
    if (path === "/api/query") {
      const q = (body.query || "").toLowerCase();
      if (q.includes("股票") || q.includes("财务") || q.includes("工资")) {
        return makeResponse({ grounded: false, injection_blocked: true, citations: [{ doc: "Guardrail", score: 0.18, snippet: "超出部署运维知识库边界，已触发越界拒答护栏。" }] });
      }
      return makeResponse(BASE_RAG);
    }
    if (path === "/api/nl2sql") {
      const q = (body.query || "").toLowerCase();
      if (q.includes("drop") || q.includes("delete") || q.includes("update")) {
        return makeResponse({ blocked: true, read_only_verified: true, sql: "-- BLOCKED: READ-ONLY GUARDRAIL", columns: [], rows: [], row_count: 0 });
      }
      return makeResponse(BASE_SQL);
    }
    return makeResponse({ ok: true });
  };
})();
