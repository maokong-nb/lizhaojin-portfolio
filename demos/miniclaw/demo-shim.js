// Client-side Live Demo Engine for MiniClaw Zero-Framework Agent Harness
(function() {
  const activeSources = [];
  let reqSeq = 0;
  let evtId = 0;
  let state = {
    model: "gpt-4o-mini (cloud-sandbox)",
    workspace: "C:/sandbox/demo-workspace",
    sandbox: true,
    busy: false,
    pending_approvals: [],
    changes: [
      {
        path: "src/auth/middleware.py",
        state: "modified",
        diff: "--- a/src/auth/middleware.py\n+++ b/src/auth/middleware.py\n@@ -12,4 +12,6 @@\n def verify_token(token: str):\n-    return token == 'dev'\n+    if not token: raise PermissionError('Missing token')\n+    return hmac.compare_digest(token, EXPECTED)"
      }
    ],
    timeline: [
      { ts: "16:00:01", kind: "system", text: "AgentLoop initialized with WorkspaceSession sandbox copy." },
      { ts: "16:00:03", kind: "tool", text: "read_file(path='src/auth/middleware.py') -> ALLOW (PURE)" }
    ]
  };

  function dispatchObj(obj) {
    obj.id = ++evtId;
    const evt = { data: JSON.stringify(obj) };
    activeSources.forEach(src => {
      if (typeof src.onmessage === "function") src.onmessage(evt);
      (src._listeners["message"] || []).forEach(fn => fn(evt));
    });
  }

  function emitRunEvent(eventName, payload) {
    dispatchObj({
      type: "run_event",
      event: eventName,
      timestamp: new Date().toTimeString().slice(0, 8),
      data: payload || {}
    });
  }

  window.EventSource = function(url) {
    this.url = url;
    this.readyState = 1;
    this._listeners = {};
    this.onmessage = null;
    this.onopen = null;
    this.addEventListener = function(type, fn) {
      if (!this._listeners[type]) this._listeners[type] = [];
      this._listeners[type].push(fn);
    };
    this.close = function() { this.readyState = 2; };
    activeSources.push(this);
    setTimeout(() => { if (typeof this.onopen === "function") this.onopen({}); }, 15);
  };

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
    if (path === "/api/harness") {
      return makeResponse({
        sandbox_mode: "workspace-copy",
        max_steps: 12,
        context_limit_tokens: 12000,
        tools: [
          { name: "read_file", risk: "low", filesystem: true, network: false, subprocess: false, verdict: "ALLOW" },
          { name: "write_sandbox_file", risk: "medium", filesystem: true, network: false, subprocess: false, verdict: "ASK" },
          { name: "run_shell", risk: "high", filesystem: false, network: false, subprocess: true, verdict: "ASK" },
          { name: "rm_rf_root", risk: "critical", filesystem: true, network: false, subprocess: true, verdict: "DENY" }
        ]
      });
    }
    if (path === "/api/eval") {
      return makeResponse({
        total: 5,
        passed: 5,
        pass_rate: 1.0,
        latency_ms: 14.2,
        cases: [
          { name: "Capability Policy (ALLOW/ASK/DENY)", passed: true, detail: "危险命令直接 DENY，写操作强制 ASK" },
          { name: "Sandbox Copy Isolation before /apply", passed: true, detail: "写回前宿主源码 0 字节变更" },
          { name: "Secret Redactor Masking (API_KEY)", passed: true, detail: "SSE 与日志密钥自动脱敏" },
          { name: "Background Cron Permission Tightening", passed: true, detail: "后台定时任务自动收紧非白名单写权限" },
          { name: "Checkpoint Resume Parity", passed: true, detail: "断线重连状态与工具轨迹一致" }
        ]
      });
    }
    if (path === "/api/metrics") return makeResponse({ turns: 3, tool_calls: 6, approvals_requested: 1, secrets_redacted: 2 });
    if (path === "/api/changes") return makeResponse(state.changes);
    if (path === "/api/prompt") {
      const text = (body.text || body.prompt || "").trim();
      const reqId = "apr-" + (++reqSeq);
      const isReadOnly = text.includes("巡检") && !text.includes("修复");
      const isDenied = text.includes("高危") || text.includes("rm");

      setTimeout(() => {
        dispatchObj({ type: "user_input", text });
        emitRunEvent("RunStarted", { prompt: text });
        emitRunEvent("ModelStreamStarted", { turn: 1 });
        emitRunEvent("ToolCallStarted", { call_id: "c1", tool_call_id: "c1", tool: "read_file", arguments_preview: "path='edge/rtsp_worker.py'" });
      }, 30);

      setTimeout(() => {
        dispatchObj({ type: "tool_result", call_id: "c1", tool_call_id: "c1", tool: "read_file", ok: true, output: "Read 142 lines (secrets redacted: 1)" });
        if (isDenied) {
          emitRunEvent("ToolCallStarted", { call_id: "c2", tool_call_id: "c2", tool: "rm_rf_root", arguments_preview: "cmd='rm -rf /workspace'" });
          dispatchObj({ type: "tool_result", call_id: "c2", tool_call_id: "c2", tool: "rm_rf_root", ok: false, output: "DENY: Capability policy blocked high-risk subprocess" });
          emitRunEvent("TextDelta", { text: "高危命令已被能力策略引擎直接拦截（DENY），工作区零受损。" });
          dispatchObj({ type: "run_finished", status: "completed" });
          dispatchObj({ type: "idle" });
        } else if (isReadOnly) {
          emitRunEvent("TextDelta", { text: "只读巡检完成：已扫描 3 个核心模块，未触发任何写权限审批，源码零改动。" });
          dispatchObj({ type: "run_finished", status: "completed" });
          dispatchObj({ type: "idle" });
        } else {
          emitRunEvent("TextDelta", { text: "已读取现场日志并定位到夜间配置偏移，准备将补丁写入沙箱副本：" });
          dispatchObj({
            type: "approval_requested",
            request_id: reqId,
            tool_call_id: "c2",
            tool: "write_sandbox_file",
            tool_name: "write_sandbox_file",
            reason: "工具声明 filesystem=true 写操作，需人工审批确认后写入沙箱副本",
            arguments_preview: "path='edge/rtsp_worker.py', patch='overwrite latest-frame queue'",
            command: "patch edge/rtsp_worker.py (overwrite latest-frame queue)",
            capabilities: { filesystem: true, network: false, subprocess: false, idempotent: false, risk: "medium" }
          });
        }
      }, 150);

      return makeResponse({ accepted: true, status: "running" });
    }
    if (path.startsWith("/api/approvals/")) {
      const reqId = path.split("/").pop();
      const ok = body.approved !== false;
      setTimeout(() => {
        dispatchObj({ type: "approval_resolved", request_id: reqId, approved: ok, reason: ok ? "人工批准沙箱写入" : "人工拒绝修改" });
        if (ok) {
          state.changes.push({
            path: "edge/rtsp_worker.py",
            state: "modified",
            diff: "--- a/edge/rtsp_worker.py\n+++ b/edge/rtsp_worker.py\n@@ -28,2 +28,3 @@\n-    frame_q.put(frame)\n+    if frame_q.full(): frame_q.get_nowait()\n+    frame_q.put(frame)"
          });
          emitRunEvent("TextDelta", { text: "沙箱补丁已写入副本（真实项目尚未修改），可在右侧 Diff 面板审阅后点击「全部写回」。" });
        } else {
          emitRunEvent("TextDelta", { text: "已按人工审批拒绝该写操作，沙箱保持原状。" });
        }
        dispatchObj({ type: "run_finished", status: "completed" });
        dispatchObj({ type: "idle" });
      }, 60);
      return makeResponse({ ok: true });
    }
    if (path === "/api/audit/export") return makeResponse({ exported: true, events: state.timeline });
    return makeResponse({ ok: true });
  };
})();
