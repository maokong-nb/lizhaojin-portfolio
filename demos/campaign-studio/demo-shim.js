// Client-side Live Demo Engine for Campaign Studio LangGraph RSI
(function() {
  let state = {"revision": 7, "config": {"title": "会员生活节", "subtitle": "精选好物，会员好礼限时领", "threshold": 200.0, "discount": 30.0, "stock": 800, "membersOnly": true, "startsAt": "", "claimLabel": "马上领", "claimedLabel": "已领取", "recoverTimeout": true, "blocks": ["hero", "coupon", "products"]}, "versions": [{"revision": 7, "note": "当前配置已符合要求，本次无字段变化"}, {"revision": 6, "note": "当前配置已符合要求，本次无字段变化"}, {"revision": 5, "note": "当前配置已符合要求，本次无字段变化"}, {"revision": 4, "note": "已更新领券按钮、发券总量"}, {"revision": 3, "note": "LangGraph HITL 审批晋升策略"}, {"revision": 2, "note": "LangGraph HITL 审批晋升策略"}, {"revision": 1, "note": "创建活动草稿"}], "published": null, "strategy": {"version": 2, "quantityAlias": true, "audienceAlias": true, "recoverTimeout": true, "labelAlias": true, "improver": {"weights": {"quantityAlias": 0.4, "audienceAlias": 1.5, "recoverTimeout": 1.333, "labelAlias": 0.667}, "generation": 1}}};
  const REPORT = {"before": 12, "after": 12, "total": 12, "steps": [{"title": "回放失败轨迹", "detail": "开发集 10 项，有 0 项失败。"}, {"title": "调整候选优先级", "detail": "逐个试验 0 个有界候选，按验证集净收益与开发集故障数更新排序权重。"}, {"title": "晋升并离线验收", "detail": "本轮无新策略晋升。隐藏集 12/12 → 12/12。"}], "failures": [], "rankingInputs": {"quantityAlias": 0, "audienceAlias": 0, "recoverTimeout": 0, "labelAlias": 0}, "calibration": [], "weightsBefore": {"quantityAlias": 0.4, "audienceAlias": 1.5, "recoverTimeout": 1.333, "labelAlias": 0.667}, "weightsAfter": {"quantityAlias": 0.4, "audienceAlias": 1.5, "recoverTimeout": 1.333, "labelAlias": 0.667}, "comparison": {"baseline": 12, "oldImprover": 12, "newImprover": 12, "total": 12, "oldTrials": [], "newTrials": [], "budgetPerBranch": 2, "calibrationTrials": 0, "protocol": "同一初始生成策略，各最多验证两个候选；校准候选的额外成本单列。确定性规则与模拟领券回执，不调用模型。"}, "hiddenCases": [{"id": "h-01", "before": true, "after": true}, {"id": "h-02", "before": true, "after": true}, {"id": "h-03", "before": true, "after": true}, {"id": "h-04", "before": true, "after": true}, {"id": "h-05", "before": true, "after": true}, {"id": "h-06", "before": true, "after": true}, {"id": "h-07", "before": true, "after": true}, {"id": "h-08", "before": true, "after": true}, {"id": "h-09", "before": true, "after": true}, {"id": "h-10", "before": true, "after": true}, {"id": "h-11", "before": true, "after": true}, {"id": "h-12", "before": true, "after": true}]};
  const GRAPH = {"nodes": [{"id": "replay_failures", "label": "1. 回放失败轨迹", "desc": "Training Split Failure Replay"}, {"id": "learn_weights", "label": "2. 学习排序权重", "desc": "Laplace-Smoothed Calibration"}, {"id": "ab_fork_trials", "label": "3. A/B 分叉试验", "desc": "Old vs. Learned Ranker Fork"}, {"id": "hitl_approval_gate", "label": "4. 人工审批断点 (HITL)", "desc": "LangGraph interrupt() Gate"}, {"id": "promote_and_verify", "label": "5. 晋升与隐藏集验收", "desc": "Held-Out Guardrail Verify"}], "edges": [["replay_failures", "learn_weights"], ["learn_weights", "ab_fork_trials"], ["ab_fork_trials", "hitl_approval_gate"], ["hitl_approval_gate", "promote_and_verify"]]};
  const HISTORY = {"ckpt_exists": true, "ckpt_size_bytes": 327680, "versions": [{"revision": 7, "note": "当前配置已符合要求，本次无字段变化", "recoverTimeout": true}, {"revision": 6, "note": "当前配置已符合要求，本次无字段变化", "recoverTimeout": true}, {"revision": 5, "note": "当前配置已符合要求，本次无字段变化", "recoverTimeout": true}, {"revision": 4, "note": "已更新领券按钮、发券总量", "recoverTimeout": true}, {"revision": 3, "note": "LangGraph HITL 审批晋升策略", "recoverTimeout": true}, {"revision": 2, "note": "LangGraph HITL 审批晋升策略", "recoverTimeout": true}, {"revision": 1, "note": "创建活动草稿", "recoverTimeout": false}]};

  function makeResponse(obj, status=200) {
    return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const path = url.replace(/^https?:\/\/[^/]+/, "");
    if (!path.startsWith("/api/")) return origFetch(input, init);
    const body = init && init.body ? JSON.parse(init.body) : {};

    if (path === "/api/state") return makeResponse(state);
    if (path === "/api/agent/report") return makeResponse(REPORT);
    if (path === "/api/agent/graph") return makeResponse(GRAPH);
    if (path === "/api/agent/evolve/history") return makeResponse(HISTORY);
    if (path === "/api/agent/evolve/propose") {
      return makeResponse({
        status: "interrupted",
        thread_id: "rsi-hitl-rev-" + (body.revision ?? state.revision ?? 0),
        trace: ["replay_failures", "learn_weights", "ab_fork_trials", "hitl_approval_gate"],
        proposal: {
          candidateFlags: ["flash_countdown", "urgency_stock_tag"],
          newTrials: [
            { candidate: "flash_countdown", gain: "0.25", accepted: true },
            { candidate: "urgency_stock_tag", gain: "0.08", accepted: false }
          ]
        }
      });
    }
    if (path === "/api/agent/evolve/decide") {
      const ok = !!body.approved;
      if (ok) state.revision = (state.revision || 0) + 1;
      return makeResponse({
        status: ok ? "promoted" : "rejected",
        approved: ok,
        revision: state.revision,
        trace: ok
          ? ["replay_failures", "learn_weights", "ab_fork_trials", "hitl_approval_gate", "promote_and_verify"]
          : ["replay_failures", "learn_weights", "ab_fork_trials", "hitl_approval_gate"],
        report: REPORT
      });
    }
    if (path === "/api/generate") {
      state.revision = (state.revision || 0) + 1;
      const p = (body.prompt || "大湾区限时满减活动").trim();
      const cfg = Object.assign({}, state.config || {}, { title: p, promoBadge: "AI 生成 · 限时核销" });
      state.config = cfg;
      return makeResponse({
        ok: true,
        revision: state.revision,
        versions: [{ revision: state.revision, note: "Generated from prompt: " + p }],
        config: cfg
      });
    }
    return makeResponse({ ok: true });
  };
})();
