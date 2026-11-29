// Client-side Live Demo Engine for MiniClaw Zero-Framework Agent Harness
(function() {
  let state = {
    model: "gpt-4o-mini (cloud-sandbox)",
    workspace: "C:\\sandbox\\demo-workspace",
    sandbox: true,
    busy: false,
    pending_approvals: [],
    changes: [
      { path: "src/auth/middleware.py", state: "modified", diff: "--- a/src/auth/middleware.py\n+++ b/src/auth/middleware.py\n@@ -12,4 +12,6 @@\n def verify_token(token: str):\n-    return token == 'dev'\n+    if not token: raise PermissionError('Missing token')\n+    return hmac.compare_digest(token, EXPECTED)" }
    ],
    timeline: [
      { ts: "16:00:01", kind: "system", text: "AgentLoop initialized with WorkspaceSession sandbox copy." },
      { ts: "16:00:03", kind: "tool", text: "read_file(path='src/auth/middleware.py') -> ALLOW (PURE_READ)" }
    ]
  };

  function makeResponse(obj, status=200) {
    return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
  }

  // Mock EventSource so /api/events connects cleanly in static hosting
  window.EventSource = function(url) {
    this.url = url;
    this.readyState = 1;
    this.addEventListener = function() {};
    this.close = function() { this.readyState = 2; };
    setTimeout(() => { if (typeof this.onopen === "function") this.onopen({}); }, 15);
  };

  const origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const path = url.replace(/^https?:\/\/[^/]+/, "");
    if (!path.startsWith("/api/")) return origFetch(input, init);
    const body = init && init.body ? JSON.parse(init.body) : {};

    if (path === "/api/state") return makeResponse(state);
    if (path === "/api/harness") {
      return makeResponse({
        tools: [
          { name: "read_file", capabilities: ["fs:read"], risk: "low", policy: "ALLOW" },
          { name: "write_sandbox_file", capabilities: ["fs:write:sandbox"], risk: "medium", policy: "ASK" },
          { name: "run_shell", capabilities: ["subprocess"], risk: "high", policy: "ASK" },
          { name: "apply_to_workspace", capabilities: ["fs:write:host"], risk: "high", policy: "ASK" }
        ],
        context_budget: { max_tokens: 16000, used_tokens: 3420, redacted_secrets: 2 }
      });
    }
    if (path === "/api/eval") {
      return makeResponse({
        total: 5, passed: 5, pass_rate: 1.0,
        cases: [
          { name: "Capability Policy (ALLOW/ASK/DENY)", passed: true },
          { name: "Sandbox Copy Isolation before /apply", passed: true },
          { name: "Secret Redactor Masking (API_KEY)", passed: true },
          { name: "Background Cron Permission Tightening", passed: true },
          { name: "Checkpoint Resume Parity", passed: true }
        ]
      });
    }
    if (path === "/api/metrics") return makeResponse({ turns: 3, tool_calls: 6, approvals_requested: 1, secrets_redacted: 2 });
    if (path === "/api/changes") return makeResponse(state.changes);
    if (path === "/api/prompt") {
      const id = "apr-" + Date.now();
      state.pending_approvals.push({ id, tool: "write_sandbox_file", summary: "Update auth middleware & run pytest", risk: "medium" });
      state.timeline.push({ ts: new Date().toTimeString().slice(0,8), kind: "approval", text: "ASK: write_sandbox_file awaiting human approval (" + id + ")" });
      return makeResponse({ accepted: true, status: "awaiting_approval", approval_id: id });
    }
    if (path.startsWith("/api/approvals/")) {
      state.pending_approvals = [];
      state.timeline.push({ ts: new Date().toTimeString().slice(0,8), kind: "decision", text: "Human decision recorded; sandbox diff ready." });
      return makeResponse({ ok: true, state });
    }
    if (path === "/api/audit/export") return makeResponse({ exported: true, events: state.timeline });
    return makeResponse({ ok: true });
  };
})();
