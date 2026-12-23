(function () {
  const D = window.PORTFOLIO_DATA;
  let lang = "zh";
  let honorFilter = "all";

  // Theme initialization
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const savedTheme = localStorage.getItem("lzj_theme");
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  if (initialTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");

  function t(key) {
    return D.i18n[lang][key] || key;
  }

  function applyI18nStatic() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.getElementById("brand-name").textContent = lang === "zh" ? D.meta.nameZh : D.meta.nameEn;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (D.i18n[lang][k] !== undefined) {
        if (k === "heroLede") el.innerHTML = D.i18n[lang][k];
        else el.textContent = D.i18n[lang][k];
      }
    });
    document.getElementById("lang-toggle").textContent = t("langBtn");
  }

  function renderQuickPaths() {
    const el = document.getElementById("hero-quick-paths");
    if (!el) return;
    const items = lang === "zh"
      ? [
          { target: "work-tnse", accent: "sci", tag: "01 · SCI 一区", title: "看 SCI 一区一作", sub: "IEEE TNSE · 显存 -84.8% / 时延 -36%" },
          { target: "work-openviking", accent: "oss", tag: "02 · 字节开源", title: "看字节开源 PR 与演示视频", sub: "OpenViking 44k★ & LoopX 6.9k★ · 6 项 PR" },
          { target: "work-edge", accent: "edge", tag: "03 · 端侧落地", title: "看端侧夜间精度恢复实录", sub: "RK3588 / Jetson · mAP 0.41 → 0.81" }
        ]
      : [
          { target: "work-tnse", accent: "sci", tag: "01 · SCI Q1", title: "IEEE TNSE First-Author Paper", sub: "VRAM −84.8% / Latency −36%" },
          { target: "work-openviking", accent: "oss", tag: "02 · BYTEDANCE OSS", title: "ByteDance OSS PRs & Video Demos", sub: "OpenViking 44k★ & LoopX 6.9k★ · 6 PRs" },
          { target: "work-edge", accent: "edge", tag: "03 · EDGE FDE", title: "Edge Nighttime mAP Recovery", sub: "RK3588 / Jetson · mAP 0.41 → 0.81" }
        ];
    const headLabel = lang === "zh" ? "招聘方 3 秒直达 · QUICK PATHS" : "RECRUITER QUICK PATHS";
    el.innerHTML = `
      <div class="quick-paths-head">
        <span class="mono-tag-teal" style="margin:0">${headLabel}</span>
      </div>
      <div class="quick-paths-grid">
        ${items
          .map(
            (it) => `
          <button type="button" class="quick-path-card" data-accent="${it.accent}" data-jump-target="${it.target}">
            <span class="quick-path-tag">${it.tag}</span>
            <span class="quick-path-title">${it.title} <i aria-hidden="true">↓</i></span>
            <span class="quick-path-sub">${it.sub}</span>
          </button>`
          )
          .join("")}
      </div>`;
    el.querySelectorAll("[data-jump-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-jump-target");
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("highlight-flash");
          setTimeout(() => target.classList.remove("highlight-flash"), 1600);
        }
      });
    });
  }

  function renderPillars() {
    const el = document.getElementById("pillars-strip");
    el.className = "wrap hero-skills-wrap";
    const accents = ["teal", "rust", "cuhk", "ink"];
    const subsZh = ["核心壁垒 · 生产级工作流", "高并发压缩 · 端云协同", "全栈工程 · 图结构计算", "顶刊科研 · 高压执行力"];
    const subsEn = ["Core Edge · Agent Workflows", "Compression · Edge-Cloud", "Full-Stack · Graph Systems", "SCI Q1 · Execution"];
    el.innerHTML = `
      <div class="hero-skills-head">
        <span class="mono-tag-teal">${lang === "zh" ? "CORE TECH STACK & CAPABILITIES · 核心技术栈与交付能力" : "CORE TECH STACK & CAPABILITIES"}</span>
        <span class="hero-skills-sub"><span class="hl-red">SCI 一区一作 (IF=7.9)</span> · Agent 运行时 / LangGraph HITL · 端边量化部署</span>
      </div>
      <div class="hero-skills-grid">
        ${D.skills
          .map(
            (s, idx) => `
          <div class="hero-skill-card" data-accent="${accents[idx % accents.length]}">
            <div class="skill-card-top">
              <span class="skill-card-idx">0${idx + 1}</span>
              <div>
                <strong>${lang === "zh" ? s.groupZh : s.groupEn}</strong>
                <small>${lang === "zh" ? subsZh[idx] : subsEn[idx]}</small>
              </div>
            </div>
            <div class="skill-tags">${s.items.map((i) => `<span>${i}</span>`).join("")}</div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderTimeline() {
    const container = document.getElementById("interactive-timeline");
    const rail = container.querySelector(".tl-rail").outerHTML;
    const isMobile = window.innerWidth <= 1060;

    const nodesHtml = D.timelineNodes
      .map((n) => {
        const title = lang === "zh" ? n.titleZh : n.titleEn;
        const sub = lang === "zh" ? n.subZh : n.subEn;
        const popTitle = lang === "zh" ? n.popTitleZh : n.popTitleEn;
        const popDesc = lang === "zh" ? n.popDescZh : n.popDescEn;
        const cls = [
          "tl-n",
          n.side,
          n.inst === "cuhk" ? "cuhk" : "",
          n.big ? "big" : "",
          n.target ? "is-link" : "",
          n.pos <= 15 ? "edge-left" : "",
          n.pos >= 85 ? "edge-right" : ""
        ]
          .filter(Boolean)
          .join(" ");
        const stylePos = isMobile ? "" : `style="left:${n.pos}%"`;

        return `
        <div class="${cls}" ${stylePos} data-target="${n.target || ""}" role="button" tabindex="0">
          <div class="tl-dot"></div>
          <div class="tl-lbl">
            <span class="tl-date">${n.date}</span>
            <span class="tl-title">${title}</span>
            <span class="tl-sub">${sub}</span>
          </div>
          <div class="tl-pop">
            <strong>${popTitle}</strong>
            <p>${popDesc}</p>
          </div>
        </div>`;
      })
      .join("");

    container.innerHTML = rail + nodesHtml;

    container.querySelectorAll(".tl-n.is-link").forEach((node) => {
      const jump = () => {
        const id = node.getAttribute("data-target");
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("highlight-flash");
          setTimeout(() => target.classList.remove("highlight-flash"), 1600);
        }
      };
      node.addEventListener("click", jump);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          jump();
        }
      });
    });
  }

  function buildDiagramHtml(type, id) {
    if (type === "edge") {
      return `
      <div class="diagram-frame" data-diagram="${id}">
        <div class="diagram-tabs">
          <button class="diag-tab active" data-pane="p1">${lang === "zh" ? "FIG. 02 · 部署流水线" : "FIG. 02 · Pipeline"}</button>
          <button class="diag-tab" data-pane="p2">${lang === "zh" ? "500张校准分布" : "500-Frame Calib"}</button>
          <button class="diag-tab" data-pane="p3">${lang === "zh" ? "剪枝 & 量化表" : "Pruning & Quant"}</button>
        </div>
        <div class="diag-pane" data-pane-id="p1">
          <div class="diag-pipe">
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "1. 双平台转换 (.pt → ONNX)" : "1. Dual Export (.pt → ONNX)"}</strong><small>${lang === "zh" ? "YOLOv5s → RKNN INT8 (RK3588) | YOLOv8s → TensorRT (Jetson)" : "YOLOv5s → RKNN INT8 | YOLOv8s → TensorRT"}</small></div>
              <span class="pipe-chip">28ms / 8.5ms</span>
            </div>
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "2. 红外夜视混合精度修复" : "2. IR Pseudo-RGB Mixed Precision"}</strong><small>${lang === "zh" ? "30% 红外校准集 + Backbone 前三层保留 FP16" : "30% IR Calib + First 3 Backbone Layers FP16"}</small></div>
              <span class="pipe-chip warm">mAP 0.41 → 0.81</span>
            </div>
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "3. L1 通道剪枝 (30% 甜点)" : "3. L1 Structured Pruning (30%)"}</strong><small>${lang === "zh" ? "20 epoch cosine 微调，mAP 0.855，计算延迟直降 22%" : "20-epoch cosine fine-tune, 0.855 mAP, -22% latency"}</small></div>
              <span class="pipe-chip">10 Streams Jetson</span>
            </div>
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "4. RTSP 硬解 + 最新帧覆盖队列" : "4. RTSP HW Decode + Latest-Frame Queue"}</strong><small>${lang === "zh" ? "FFmpeg 硬解码，3–5 fps 抽样，丢弃过期帧防积压" : "FFmpeg HW decode, 3–5 fps sample, zero stale backlog"}</small></div>
              <span class="pipe-chip">CPU &lt; 60%</span>
            </div>
          </div>
        </div>
        <div class="diag-pane" data-pane-id="p2" hidden>
          <table class="mini-table">
            <thead><tr><th>${lang === "zh" ? "场景分布" : "Scene"}</th><th>${lang === "zh" ? "张数" : "Count"}</th><th>${lang === "zh" ? "设计依据" : "Rationale"}</th></tr></thead>
            <tbody>
              <tr><td>${lang === "zh" ? "日间晴天" : "Sunny Day"}</td><td>~200</td><td>${lang === "zh" ? "覆盖主流常态画面" : "Base distribution"}</td></tr>
              <tr class="em-row"><td>${lang === "zh" ? "夜间 / 红外" : "Night / IR"}</td><td>~120</td><td>${lang === "zh" ? "修复伪 RGB 分布偏移（红外占 30%）" : "Fix IR pseudo-RGB shift"}</td></tr>
              <tr><td>${lang === "zh" ? "逆光场景" : "Backlight"}</td><td>~80</td><td>${lang === "zh" ? "高动态范围激活保护" : "HDR activation range"}</td></tr>
              <tr><td>${lang === "zh" ? "雨天 / 阴天" : "Rain / Overcast"}</td><td>~60</td><td>${lang === "zh" ? "低照度与低对比度" : "Low contrast"}</td></tr>
              <tr><td>${lang === "zh" ? "远距离小目标" : "Small Targets"}</td><td>~40</td><td>${lang === "zh" ? "细小安全帽与反光衣" : "Tiny helmets/vests"}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="diag-pane" data-pane-id="p3" hidden>
          <table class="mini-table">
            <thead><tr><th>${lang === "zh" ? "实验项" : "Config"}</th><th>mAP</th><th>${lang === "zh" ? "时延 / 并发" : "Latency / Streams"}</th></tr></thead>
            <tbody>
              <tr><td>L1 剪枝 10% / 20%</td><td>0.865 / 0.860</td><td>−8% / −15%</td></tr>
              <tr class="em-row"><td>L1 剪枝 30% (选定)</td><td>0.855</td><td>−22% (甜点)</td></tr>
              <tr><td>L1 剪枝 40% / 50%</td><td>0.840 / 0.810</td><td>−30% / −38%</td></tr>
              <tr><td>${lang === "zh" ? "专项对照：FP32 / 纯 INT8" : "Ablation: FP32 / INT8"}</td><td>0.890 / 0.810</td><td>11.3ms (8路) / 4.2ms (16路)</td></tr>
              <tr class="em-row"><td>${lang === "zh" ? "专项对照：混合精度" : "Ablation: Mixed"}</td><td>0.852</td><td>4.8ms (14路)</td></tr>
            </tbody>
          </table>
        </div>
      </div>`;
    }

    if (type === "tnse") {
      return `
      <div class="diagram-frame" data-diagram="${id}">
        <div class="diagram-tabs">
          <button class="diag-tab active" data-pane="p1">${lang === "zh" ? "FIG. 03 · 闭环架构" : "FIG. 03 · Closed-Loop"}</button>
          <button class="diag-tab" data-pane="p2">${lang === "zh" ? "18配置与显存对比" : "18-Config & Memory"}</button>
        </div>
        <div class="diag-pane" data-pane-id="p1">
          <div class="diag-pipe">
            <div class="pipe-step">
              <div><strong>Stage 1 · DAoB (What to Optimize)</strong><small>B_block(ρ) 含 γ=6 倍 Agent 元数据 + 香农重传 + M/M/1 排队 → 欺诈窗口 W_fraud(ρ)</small></div>
              <span class="pipe-chip">T_adapt &lt; W_fraud</span>
            </div>
            <div class="pipe-step">
              <div><strong>Stage 2 · FESLM (Where to Route)</strong><small>(τ, φ, μ, ν) 解耦行为波动性 ν，Welford O(1) 滑窗 + DAC 改名频次 → 过滤 G_valid</small></div>
              <span class="pipe-chip warm">&gt;95% Detect</span>
            </div>
            <div class="pipe-step">
              <div><strong>Stage 3 · GAT-ES2 Encoder</strong><small>3层 Block: FP32 投影 → FP16 Cast → INT8 Q/K Tensor Core → FP32 Residual (O(N² )→O(N'd))</small></div>
              <span class="pipe-chip">−84.8% VRAM</span>
            </div>
            <div class="pipe-step">
              <div><strong>Stage 4 · Autoregressive Pointer Decoder</strong><small>Visited-Node Mask + FP32 Logits (tanh clip, NaN/Inf 防护) + 三路动态温度调度 RL</small></div>
              <span class="pipe-chip">422.7s @200N</span>
            </div>
          </div>
        </div>
        <div class="diag-pane" data-pane-id="p2" hidden>
          <table class="mini-table">
            <thead><tr><th>${lang === "zh" ? "对比项 (RTX 3080Ti)" : "Benchmark (3080Ti)"}</th><th>GAT-ES2</th><th>${lang === "zh" ? "基线对比" : "Baselines"}</th></tr></thead>
            <tbody>
              <tr class="em-row"><td>N=200, d=128 显存</td><td>1056 MiB</td><td>GAT: 6936 / GAT-F2: 3864</td></tr>
              <tr><td>N=200, W=100kHz DAoB</td><td>422.7 s</td><td>Gossip: 651.3 / GAT-S2: 457.1</td></tr>
              <tr><td>N=101, W=100kHz DAoB</td><td>221.4 s</td><td>Gossip: 373.4 / GAT: 梯度爆炸</td></tr>
              <tr><td>N=65, W=100kHz DAoB</td><td>146.7 s</td><td>Gossip: 214.4 / Greedy: 156.7</td></tr>
              <tr class="em-row"><td>On-off / Whitewashing</td><td>&lt;2 tx / ~1 tx</td><td>TSL / EigenTrust: 5–18 tx</td></tr>
            </tbody>
          </table>
        </div>
      </div>`;
    }

    // AML Graph diagram
    return `
      <div class="diagram-frame" data-diagram="${id}">
        <div class="diagram-tabs">
          <button class="diag-tab active" data-pane="p1">${lang === "zh" ? "FIG. 04 · 资金流图谱与传播" : "FIG. 04 · Graph & Propagation"}</button>
          <button class="diag-tab" data-pane="p2">${lang === "zh" ? "五类结构阈值" : "5 Pattern Rules"}</button>
        </div>
        <div class="diag-pane" data-pane-id="p1">
          <div class="diag-pipe">
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "有向图聚合 (seed=42)" : "Directed Flow Graph"}</strong><small>${lang === "zh" ? "69 模拟账户 · 125 笔流水 → 117 条聚合有向边（保留额/次/日期）" : "69 accounts · 125 txns → 117 aggregated edges"}</small></div>
              <span class="pipe-chip">NetworkX</span>
            </div>
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "时间衰减信任传播 (15 轮)" : "Time-Decayed Propagation"}</strong><small>W = 金额 × 0.5^(Δt/60) · risk = 0.4·seed + 0.6·P·risk · 锚点 ×0.7 抑制</small></div>
              <span class="pipe-chip warm">60-Day Half-Life</span>
            </div>
            <div class="pipe-step">
              <div><strong>${lang === "zh" ? "正反例人工复核解释" : "Auditable Case Review"}</strong><small>G0 (环路+团伙): 1.000 · G2: 0.904 · 正常 N003 (误标中转): 0.276</small></div>
              <span class="pipe-chip">6.1× Separation</span>
            </div>
          </div>
        </div>
        <div class="diag-pane" data-pane-id="p2" hidden>
          <table class="mini-table">
            <thead><tr><th>${lang === "zh" ? "模式" : "Pattern"}</th><th>${lang === "zh" ? "核心约束" : "Core Thresholds"}</th></tr></thead>
            <tbody>
              <tr><td>${lang === "zh" ? "资金漏斗" : "Funnel"}</td><td>入度≥3, 入≥出×2, 流入&gt;流出×1.5</td></tr>
              <tr><td>${lang === "zh" ? "资金扇出" : "Fan-out"}</td><td>出度≥5, 出≥入×2, 流出&gt;流入×1.5</td></tr>
              <tr><td>${lang === "zh" ? "环形回路" : "Cycle"}</td><td>2–6 节点环, 环均额 ≥ 50,000</td></tr>
              <tr><td>${lang === "zh" ? "中转节点" : "Pass-through"}</td><td>出入度≥2, 流入≥P60, 比值 0.7–1.4</td></tr>
              <tr><td>${lang === "zh" ? "紧密团伙" : "Community"}</td><td>4–12 节点, 密度&gt;0.35, 内边&gt;外边</td></tr>
            </tbody>
          </table>
        </div>
      </div>`;
  }

  let galleryState = { images: [], captions: [], title: "", index: 0 };

  function renderGalleryLightbox() {
    const { images, captions, title, index } = galleryState;
    if (!images.length) return;
    document.getElementById("cert-title").textContent = title;
    document.getElementById("cert-counter").textContent =
      images.length > 1 ? `GALLERY · ${index + 1} / ${images.length}` : "FIGURE / CERTIFICATE PREVIEW";
    document.getElementById("cert-img").src = images[index];
    document.getElementById("cert-caption").textContent = captions[index] || "";
    const navRow = document.getElementById("cert-nav-row");
    const showBtns = images.length > 1;
    document.getElementById("cert-prev").style.visibility = showBtns ? "visible" : "hidden";
    document.getElementById("cert-next").style.visibility = showBtns ? "visible" : "hidden";
    navRow.hidden = !showBtns && !captions[index];
  }

  function openGalleryLightbox(images, captions, title, startIdx = 0) {
    if (!images || !images.length) return;
    galleryState = {
      images,
      captions: captions || [],
      title: title || "",
      index: Math.max(0, Math.min(startIdx, images.length - 1))
    };
    renderGalleryLightbox();
    document.getElementById("cert-modal").hidden = false;
  }

  function renderShotStripHtml(shots, captions, title, compact = false) {
    if (!shots || !shots.length) return "";
    const payload = encodeURIComponent(JSON.stringify({ shots, captions: captions || [], title: title || "" }));
    const cls = compact ? "shot-strip compact" : "shot-strip";
    const firstCap = (captions && captions[0]) || title || "";
    const zoomLabel = lang === "zh" ? "放大查看 ↗" : "Expand ↗";
    const thumbsHtml =
      shots.length > 1
        ? `<div class="${cls}">
      ${shots
        .map(
          (src, idx) => `
        <button class="shot-thumb ${idx === 0 ? "active" : ""}" type="button" data-shot-idx="${idx}" title="${(captions && captions[idx]) || title}">
          <img src="${src}" alt="${(captions && captions[idx]) || title}" loading="lazy" decoding="async" />
          <span class="shot-thumb-badge">${idx + 1}/${shots.length}</span>
        </button>`
        )
        .join("")}
    </div>`
        : "";
    return `<div class="shot-showcase" data-gallery="${payload}">
      <button class="shot-featured" type="button" data-featured-btn data-active-idx="0" title="${firstCap}">
        <img src="${shots[0]}" alt="${firstCap}" loading="${compact ? "lazy" : "eager"}" fetchpriority="${compact ? "auto" : "high"}" decoding="async" />
        <span class="shot-featured-bar">
          <span class="shot-featured-caption">${firstCap}</span>
          <span class="shot-featured-zoom">${zoomLabel}</span>
        </span>
      </button>
      ${thumbsHtml}
    </div>`;
  }

  function bindShotStrips(root) {
    root.querySelectorAll(".shot-showcase[data-gallery]").forEach((showcase) => {
      const data = JSON.parse(decodeURIComponent(showcase.getAttribute("data-gallery")));
      const featBtn = showcase.querySelector("[data-featured-btn]");
      const featImg = featBtn ? featBtn.querySelector("img") : null;
      const featCap = featBtn ? featBtn.querySelector(".shot-featured-caption") : null;

      if (featBtn) {
        featBtn.addEventListener("click", () => {
          const curIdx = Number(featBtn.getAttribute("data-active-idx") || "0");
          openGalleryLightbox(data.shots, data.captions, data.title, curIdx);
        });
      }

      showcase.querySelectorAll("[data-shot-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-shot-idx"));
          if (featBtn && featImg) {
            featBtn.setAttribute("data-active-idx", String(idx));
            featImg.src = data.shots[idx];
            const cap = (data.captions && data.captions[idx]) || data.title || "";
            featImg.alt = cap;
            featBtn.title = cap;
            if (featCap) featCap.textContent = cap;
            showcase.querySelectorAll(".shot-thumb").forEach((t) => t.classList.remove("active"));
            btn.classList.add("active");
          } else {
            openGalleryLightbox(data.shots, data.captions, data.title, idx);
          }
        });
      });
    });
  }

  function buildRagVisualHtml() {
    const metrics = [
      { label: lang === "zh" ? "检索命中率 (28题)" : "Retrieval Hit", val: "100%", pct: 100 },
      { label: lang === "zh" ? "答案命中 (28/28)" : "Answer Hit", val: "100%", pct: 100 },
      { label: lang === "zh" ? "越界拒答 (2/2)" : "Refusal (2/2)", val: "100%", pct: 100 },
      { label: lang === "zh" ? "引用溯源合规" : "Citation Rate", val: "100%", pct: 100 }
    ];
    return `
      <div class="rag-visual">
        <div class="rag-pipe-row">
          <span class="rag-node">5 Safety Docs</span><span class="rag-arrow">→</span>
          <span class="rag-node">bge-small-zh-v1.5</span><span class="rag-arrow">→</span>
          <span class="rag-node">Milvus Lite</span><span class="rag-arrow">→</span>
          <span class="rag-node">Citation + Refusal (2.79s · ¥0.0712)</span>
        </div>
        <div class="rag-bars">
          ${metrics
            .map(
              (m) => `
            <div class="rag-bar-item">
              <span>${m.label}</span>
              <div class="rag-bar-track"><div class="rag-bar-fill" style="width:${m.pct}%"></div></div>
              <span class="rag-bar-val">${m.val}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="rag-demo-bar" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
          <button type="button" class="filter-pill active" data-rag-q="0">${lang === "zh" ? "示例: 安全帽规定" : "Query: Helmet Rules"}</button>
          <button type="button" class="filter-pill" data-rag-q="1">${lang === "zh" ? "示例: 动火审批" : "Query: Hot-Work Permit"}</button>
          <button type="button" class="filter-pill" data-rag-q="2">${lang === "zh" ? "越界拒答: 内幕交易" : "Out-of-Scope Refusal"}</button>
        </div>
        <div class="rag-demo-out" id="rag-demo-out" style="font-size:12px;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px;line-height:1.55">
          <strong>[Citation: 01-安全帽与劳保用品佩戴规定.md · cos=0.89]</strong> 进入施工现场必须正确佩戴合格安全帽并系紧下颌带，高处作业另须配双钩安全带。
        </div>
      </div>`;
  }

  function renderSelectedWork() {
    const container = document.getElementById("selected-work-list");
    container.innerHTML = D.selectedWork
      .map((w, idx) => {
        const rev = "";
        const tag = lang === "zh" ? w.tagZh : w.tagEn;
        const title = lang === "zh" ? w.titleZh : w.titleEn;
        const summary = lang === "zh" ? w.summaryZh : w.summaryEn;
        const choice = lang === "zh" ? w.choiceZh : w.choiceEn;
        const kpis = w.kpis
          .map(
            (k) => `
          <div class="kpi-box">
            <strong>${k.val}</strong>
            <span>${lang === "zh" ? k.labelZh : k.labelEn}</span>
          </div>`
          )
          .join("");

        const badgesHtml = Array.isArray(w.badges) && w.badges.length
          ? `<div class="oss-badges">${w.badges
              .map((b) => `<span class="oss-badge oss-badge-${b.kind || "default"}">${lang === "zh" ? b.textZh : b.textEn}</span>`)
              .join("")}</div>`
          : "";
        const safeTitle = title.replace(/"/g, "&quot;");
        const buildVideoCtaCard = (url, labelZh, labelEn, subZh, subEn, fmtZh, fmtEn, isSecondary = false) => {
          if (!url) return "";
          const label = lang === "zh" ? (labelZh || "播放官方演示") : (labelEn || "Play Official Demo");
          const sub = lang === "zh" ? (subZh || "") : (subEn || "");
          const fmt = lang === "zh" ? (fmtZh || (url.endsWith(".mp4") ? "MP4 视频" : "GIF 实机")) : (fmtEn || (url.endsWith(".mp4") ? "MP4" : "GIF"));
          const subHtml = sub ? `<span class="work-video-cta-sub">${sub}</span>` : "";
          const cls = isSecondary ? "work-video-cta work-video-cta-secondary" : "work-video-cta";
          return `
            <button class="${cls}" type="button" data-video-src="${url}" data-video-title="${safeTitle} — ${label.replace(/"/g, "&quot;")}">
              <span class="work-video-cta-icon" aria-hidden="true">▶</span>
              <span class="work-video-cta-body">
                <span class="work-video-cta-title">${label}</span>
                ${subHtml}
              </span>
              <span class="work-video-cta-badge">${fmt}</span>
            </button>`;
        };
        const videoCtaGroupHtml = w.videoUrl
          ? `<div class="work-video-cta-group">
              ${buildVideoCtaCard(w.videoUrl, w.videoLabelZh, w.videoLabelEn, w.videoSubZh, w.videoSubEn, w.videoFormatZh, w.videoFormatEn, false)}
              ${w.secondaryVideoUrl ? buildVideoCtaCard(w.secondaryVideoUrl, w.secondaryVideoLabelZh, w.secondaryVideoLabelEn, w.secondaryVideoSubZh, w.secondaryVideoSubEn, w.secondaryVideoFormatZh, w.secondaryVideoFormatEn, true) : ""}
            </div>`
          : "";

        return `
        <article id="${w.id}" class="work-row ${rev}">
          <div class="work-copy">
            ${badgesHtml}
            <p class="mono-tag-teal">${tag}</p>
            <h3 class="work-title">${title}</h3>
            <p class="work-summary">${summary}</p>
            <div class="design-choice">
              <span>${t("designChoiceLabel")}</span>
              <p>${choice}</p>
            </div>
            <div class="kpi-pair">${kpis}</div>
            <div class="work-copy-actions">
              <button class="case-btn" type="button" data-case-id="${w.id}">${t("readCaseStudy")}</button>
              ${w.demoUrl ? `<a class="demo-link-btn" href="${w.demoUrl}" target="_blank" rel="noopener">${lang === "zh" ? "在线演示 ↗" : "Live Demo ↗"}</a>` : ""}
              ${w.repoUrl ? `<a class="repo-link-btn" href="${w.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
            </div>
          </div>
          <div class="work-diagram">
            <div class="work-media-tabs">
              <button type="button" class="work-media-tab active" data-wtab="shots">${lang === "zh" ? "实机界面与图集" : "Live UI & Figures"}</button>
              <button type="button" class="work-media-tab" data-wtab="arch">${lang === "zh" ? "架构流水线与指标表" : "Architecture & Benchmarks"}</button>
            </div>
            <div class="work-media-pane" data-wpane="shots">
              ${renderShotStripHtml(w.shots, lang === "zh" ? w.shotCaptionsZh : w.shotCaptionsEn, title, false)}
            </div>
            <div class="work-media-pane" data-wpane="arch" hidden>
              ${buildDiagramHtml(w.diagramType, w.id)}
            </div>
            ${videoCtaGroupHtml}
          </div>
        </article>`;
      })
      .join("");

    bindShotStrips(container);

    // Inline modal viewer for local MP4 videos and animated GIF walkthroughs
    container.querySelectorAll("button[data-video-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-video-src");
        const vTitle = btn.getAttribute("data-video-title") || "Demo Video";
        if (!src) return;
        const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);
        let overlay = document.getElementById("video-modal-overlay");
        if (overlay) overlay.remove();
        overlay = document.createElement("div");
        overlay.id = "video-modal-overlay";
        overlay.className = "video-modal-backdrop";
        const mediaHtml = isVideo
          ? `<video src="${src}" controls autoplay playsinline webkit-playsinline="true" x5-playsinline="true" x5-video-player-type="h5" preload="auto" class="video-modal-player"></video>`
          : `<img src="${src}" alt="${vTitle.replace(/"/g, "&quot;")}" decoding="async" class="video-modal-player video-modal-gif" />`;
        const hintText = isVideo
          ? (lang === "zh" ? "HTML5 原生高清播放 · 兼容微信/Safari" : "HTML5 HD Playback · Mobile Ready")
          : (lang === "zh" ? "官方实机动态录屏 · 循环播放" : "Official animated walkthrough · Looping");
        const fallbackText = lang === "zh" ? "若手机浏览器加载较慢，点此直接打开原文件 ↗" : "Open raw media directly ↗";
        overlay.innerHTML = `
          <div class="video-modal-panel" role="dialog" aria-modal="true">
            <div class="video-modal-head">
              <div class="video-modal-head-text">
                <strong>${vTitle}</strong>
                <span>${hintText}</span>
              </div>
              <button type="button" class="video-modal-close" aria-label="Close">✕</button>
            </div>
            ${mediaHtml}
            <div class="video-modal-foot">
              <a href="${src}" target="_blank" rel="noopener">${fallbackText}</a>
            </div>
          </div>`;
        const onKeyDown = (e) => { if (e.key === "Escape") close(); };
        const close = () => {
          document.removeEventListener("keydown", onKeyDown);
          const vid = overlay.querySelector("video");
          if (vid) vid.pause();
          overlay.remove();
        };
        document.addEventListener("keydown", onKeyDown);
        overlay.querySelector(".video-modal-close").addEventListener("click", close);
        overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
        document.body.appendChild(overlay);
        if (isVideo) {
          const vid = overlay.querySelector("video");
          if (vid) vid.play().catch(() => {});
        }
      });
    });

    // Bind top-level UI vs Architecture tab switchers inside each work card
    container.querySelectorAll(".work-diagram").forEach((wd) => {
      wd.querySelectorAll(".work-media-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-wtab");
          wd.querySelectorAll(".work-media-tab").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          wd.querySelectorAll(".work-media-pane").forEach((p) => {
            p.hidden = p.getAttribute("data-wpane") !== target;
          });
        });
      });
    });

    // Bind diagram tab switchers
    container.querySelectorAll(".diagram-frame").forEach((frame) => {
      frame.querySelectorAll(".diag-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const paneId = btn.getAttribute("data-pane");
          frame.querySelectorAll(".diag-tab").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          frame.querySelectorAll(".diag-pane").forEach((p) => {
            p.hidden = p.getAttribute("data-pane-id") !== paneId;
          });
        });
      });
    });

    // Bind Case Study modal triggers
    container.querySelectorAll("[data-case-id]").forEach((btn) => {
      btn.addEventListener("click", () => openCaseModal(btn.getAttribute("data-case-id")));
    });
  }

  function renderAtlas() {
    const grid = document.getElementById("atlas-grid");
    grid.innerHTML = D.researchAtlas
      .map((a) => {
        const domain = lang === "zh" ? a.domainZh : a.domainEn;
        const title = lang === "zh" ? a.titleZh : a.titleEn;
        const q = lang === "zh" ? a.questionZh : a.questionEn;
        const status = lang === "zh" ? a.statusZh : a.statusEn;
        const chips = a.chips.map((c) => `<span class="chip">${c}</span>`).join("");
        const shotsHtml = renderShotStripHtml(a.shots, lang === "zh" ? a.shotCaptionsZh : a.shotCaptionsEn, title, true);
        const ragHtml = a.hasRagVisual ? buildRagVisualHtml() : "";

        return `
        <article id="${a.id}" class="atlas-card">
          <div>
            <div class="atlas-top">
              <span class="mono-tag-teal" style="margin:0">${domain}</span>
              <span class="atlas-num">${a.num}</span>
            </div>
            <h3>${title}</h3>
            <p class="atlas-q">${q}</p>
            <div class="atlas-chips">${chips}</div>
            ${ragHtml}
            ${shotsHtml}
          </div>
          <div class="atlas-foot">
            <span class="atlas-status">${status}</span>
            <div class="atlas-foot-actions">
              <button class="case-btn" type="button" data-atlas-id="${a.id}">${t("readCaseStudy")}</button>
              ${a.demoUrl ? `<a class="demo-link-btn" href="${a.demoUrl}" target="_blank" rel="noopener">${lang === "zh" ? "在线演示 ↗" : "Live Demo ↗"}</a>` : ""}
              ${a.repoUrl ? `<a class="repo-link-btn" href="${a.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");

    bindShotStrips(grid);
    grid.querySelectorAll("[data-rag-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        grid.querySelectorAll("[data-rag-q]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const samples = [
          "<strong>[Citation: 01-安全帽与劳保用品佩戴规定.md · cos=0.89]</strong> 进入施工现场必须正确佩戴合格安全帽并系紧下颌带，高处作业另须配双钩安全带。",
          "<strong>[Citation: 03-动火作业审批与管理规定.md · cos=0.86]</strong> 一级动火须由项目安全总监与属地监护人双签审批，现场配备双灭火器并清理 10 米内易燃物。",
          "<strong>[Guardrail Refusal · top_cos=0.24 &lt; 0.45]</strong> 知识库仅覆盖工地安全规范（5 份文档），未检索到股票或金融内幕交易相关依据，已触发拒答护栏。"
        ];
        const out = document.getElementById("rag-demo-out");
        if (out) out.innerHTML = samples[Number(btn.getAttribute("data-rag-q")) || 0];
      });
    });
    grid.querySelectorAll("[data-atlas-id]").forEach((btn) => {
      btn.addEventListener("click", () => openCaseModal(btn.getAttribute("data-atlas-id")));
    });
  }

  function renderPublications() {
    const list = document.getElementById("publications-list");
    list.innerHTML = D.publications
      .map((p) => {
        const status = lang === "zh" ? p.statusZh : p.statusEn;
        const summary = lang === "zh" ? p.summaryZh : p.summaryEn;
        const doiHtml = p.doi
          ? `<span>DOI: <a href="${p.doiUrl}" target="_blank" rel="noopener">${p.doi} ↗</a></span>`
          : "";
        const metricsHtml = p.metrics.length
          ? `<div class="paper-metrics-row">${p.metrics
              .map(
                (m) => `
            <div class="paper-metric-card">
              <small>${m.k}</small>
              <strong>${m.v}</strong>
            </div>`
              )
              .join("")}</div>`
          : "";

        const shotsHtml = renderShotStripHtml(p.shots, lang === "zh" ? p.shotCaptionsZh : p.shotCaptionsEn, p.title, true);

        const badge = lang === "zh" ? p.badgeZh : p.badgeEn;
        const badgeHtml = badge
          ? `<div class="paper-badge-row"><span class="paper-tier-badge ${p.isTopTier ? "tier-sci1" : "tier-ei"}">${badge}</span></div>`
          : "";

        return `
        <article class="paper-block ${p.isTopTier ? "paper-top-tier" : ""}">
          ${badgeHtml}
          <h3 class="paper-title">${p.title}</h3>
          <p class="paper-authors">${p.authors}</p>
          <div class="paper-meta">
            <span>${p.venue}</span>
            <span>${status}</span>
            ${doiHtml}
          </div>
          <p class="paper-summary">${summary}</p>
          ${metricsHtml}
          ${shotsHtml}
        </article>`;
      })
      .join("");

    bindShotStrips(list);
  }

  function renderHonors() {
    document.getElementById("honors-heading").textContent =
      lang === "zh" ? "竞赛荣誉、学术资质与领导力（全部汇总）" : "Competition Awards, Academic Honors & Leadership";

    const filters = [
      { id: "all", label: t("filterAll") },
      { id: "academic", label: t("filterAcademic") },
      { id: "competition", label: t("filterCompetition") },
      { id: "leadership", label: t("filterLeadership") }
    ];
    const fBar = document.getElementById("honors-filters");
    fBar.innerHTML = filters
      .map(
        (f) => `<button class="filter-btn ${honorFilter === f.id ? "active" : ""}" type="button" data-filter="${f.id}">${f.label}</button>`
      )
      .join("");

    fBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        honorFilter = btn.getAttribute("data-filter");
        renderHonors();
      });
    });

    const items = D.honors.filter((h) => honorFilter === "all" || h.category === honorFilter);
    const grid = document.getElementById("honors-grid");
    grid.innerHTML = items
      .map((h) => {
        const badge = lang === "zh" ? h.badgeZh : h.badgeEn;
        const title = lang === "zh" ? h.titleZh : h.titleEn;
        const detail = lang === "zh" ? h.detailZh : h.detailEn;
        const shotsHtml = h.hasGallery
          ? renderShotStripHtml(h.galleryImages, h.galleryCaptionsZh, title, true)
          : "";
        const certBtn = h.hasGallery
          ? `<button class="cert-preview-btn" type="button" data-honor-gallery="${h.id}">${
              lang === "zh"
                ? `查看大图 (${h.galleryImages.length} 张) ↗`
                : `View Gallery (${h.galleryImages.length}) ↗`
            }</button>`
          : "";

        return `
        <article class="honor-card">
          <div>
            <div class="honor-top">
              <span class="honor-badge">${badge}</span>
              <span class="honor-date">${h.date}</span>
            </div>
            <h4 style="margin-top:8px">${title}</h4>
            <p style="margin-top:6px">${detail}</p>
            ${shotsHtml}
          </div>
          ${certBtn}
        </article>`;
      })
      .join("");

    bindShotStrips(grid);
    grid.querySelectorAll("[data-honor-gallery]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = D.honors.find((x) => x.id === btn.getAttribute("data-honor-gallery"));
        if (h) openGalleryLightbox(h.galleryImages, h.galleryCaptionsZh, lang === "zh" ? h.titleZh : h.titleEn, 0);
      });
    });
  }

  function renderAbout() {
    document.getElementById("about-name").textContent = lang === "zh" ? "李兆晋（Zhaojin Li）" : "Zhaojin Li (李兆晋)";
    document.getElementById("about-tagline").textContent =
      lang === "zh"
        ? "ENTJ · 广东工业大学 2027 届本科 → 香港中文大学（深圳）2028 届硕士"
        : "ENTJ · GDUT B.Eng. '27 → CUHK-Shenzhen M.S. '28";
    document.getElementById("about-bio-text").textContent =
      lang === "zh"
        ? "本科就读于广东工业大学物联网工程专业（GPA 93.2/100，专业前 1%，转专业补修 9 门课程仍稳居前 1%），已获香港中文大学（深圳）通信工程硕士录取（2027.09 入学）。兼具曾获国家一级短跑运动员时期锻造的目标拆解与执行力、MeteXlab 团队负责人（16 人）统筹经验，以及一线 AIoT 边缘部署与券商图风控原型实战；近期聚焦 AI 应用开发、Agent 系统工程与 FDE（前线部署工程师）方向。"
        : "Undergraduate in IoT Engineering at GDUT (GPA 93.2/100, Top 1% even after completing 9 make-up courses upon major transfer) and incoming M.S. student at CUHK-Shenzhen (Sept 2027). Combining execution discipline honed as a former National 1st-Class Sprinter, MeteXlab 16-member team leadership, edge AIoT deployment, and financial graph prototyping toward AI Application & Forward Deployed Engineering roles.";

    document.getElementById("skills-matrix").innerHTML = D.skills
      .map(
        (s) => `
      <div class="skill-row">
        <strong>${lang === "zh" ? s.groupZh : s.groupEn}</strong>
        <div class="skill-tags">${s.items.map((i) => `<span>${i}</span>`).join("")}</div>
      </div>`
      )
      .join("");

    document.getElementById("exp-heading").textContent = lang === "zh" ? "教育与实习经历" : "Education & Experience";
    document.getElementById("exp-list").innerHTML = D.experienceList
      .map(
        (e) => `
      <li class="exp-item">
        <span class="exp-period">${e.period}</span>
        <div>
          <h4>${lang === "zh" ? e.orgZh : e.orgEn}</h4>
          <p>${lang === "zh" ? e.roleZh : e.roleEn}</p>
        </div>
      </li>`
      )
      .join("");
  }

  function openCaseModal(id) {
    const item = D.selectedWork.find((x) => x.id === id) || D.researchAtlas.find((x) => x.id === id);
    if (!item || !item.caseStudy) return;
    const cs = item.caseStudy;

    document.getElementById("modal-tag").textContent = lang === "zh" ? item.tagZh || item.domainZh : item.tagEn || item.domainEn;
    document.getElementById("modal-title").textContent = lang === "zh" ? item.titleZh : item.titleEn;

    const storyline = (lang === "zh" ? cs.storylineZh : cs.storylineEn)
      .map((li) => `<li>${li}</li>`)
      .join("");

    const tablesHtml = (cs.tables || [])
      .map(
        (tb) => `
      <div class="modal-sec">
        <h4>${lang === "zh" ? tb.captionZh : tb.captionEn}</h4>
        <table class="mini-table">
          <thead><tr>${tb.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>`
      )
      .join("");

    const modalShots = item.shots && item.shots.length
      ? `<div class="modal-sec">
          <h4>${lang === "zh" ? "04 · 论文图表与系统实景截图" : "04 · FIGURES & SCREENSHOTS"}</h4>
          ${renderShotStripHtml(item.shots, lang === "zh" ? item.shotCaptionsZh : item.shotCaptionsEn, lang === "zh" ? item.titleZh : item.titleEn, false)}
        </div>`
      : "";

    document.getElementById("modal-body").innerHTML = `
      <div class="modal-sec">
        <h4>${lang === "zh" ? "01 · 一句话定义" : "01 · ONE-LINER"}</h4>
        <p>${lang === "zh" ? cs.oneLinerZh : cs.oneLinerEn}</p>
      </div>
      <div class="modal-sec">
        <h4>${lang === "zh" ? "02 · 项目背景与核心痛点" : "02 · BACKGROUND & CHALLENGE"}</h4>
        <p>${lang === "zh" ? cs.backgroundZh : cs.backgroundEn}</p>
        <p style="margin-top:8px;color:var(--fg)"><strong>${lang === "zh" ? "核心难点：" : "Key Challenges: "}</strong>${
      lang === "zh" ? cs.challengeZh : cs.challengeEn
    }</p>
      </div>
      <div class="modal-sec">
        <h4>${lang === "zh" ? "03 · 技术故事线与工程实现" : "03 · TECHNICAL STORYLINE"}</h4>
        <ul>${storyline}</ul>
      </div>
      ${tablesHtml}
      ${modalShots}
      <div class="boundary-callout">
        <strong>${lang === "zh" ? "事实边界与个人贡献口径：" : "Scope & Fact Boundary: "}</strong>
        ${lang === "zh" ? cs.boundaryZh : cs.boundaryEn}
      </div>`;

    bindShotStrips(document.getElementById("modal-body"));
    document.getElementById("case-modal").hidden = false;
  }

  function renderResumeSheet() {
    document.getElementById("resume-sheet").innerHTML = `
      <div class="res-top">
        <div>
          <h3>李兆晋 (Zhaojin Li)</h3>
          <p>Tel: 13650898812 | Email: 1651577224@qq.com | GitHub: github.com/maokong-nb</p>
          <p>目标岗位：AI 解决方案工程师 / 前线部署工程师 (FDE) / AI Agent 开发工程师</p>
        </div>
        <div style="text-align:right;font-family:var(--mono);font-size:11.5px;">
          <div>GPA: 93.2/100 (前 1%)</div>
          <div>IEEE TNSE 一作 (SCI Q1)</div>
        </div>
      </div>

      <div class="res-sec">
        <h4>教育背景</h4>
        <div class="res-row"><span>香港中文大学（深圳）· 通信工程（硕士，已获录取）</span><span>2027.09 – 2028.06</span></div>
        <div class="res-row"><span>广东工业大学 · 物联网工程（本科）</span><span>2023.09 – 2027.06</span></div>
        <p>GPA：93.2/100（4.32/5.00，专业排名前 1%，转专业补修 9 门课仍保持前 1%）· 雅思 6.5 · 曾获国家一级短跑运动员</p>
      </div>

      <div class="res-sec">
        <h4>实习经历</h4>
        <div class="res-row"><span>上海极点狐网络科技有限公司 · AIoT 算法与 FDE 实习生</span><span>2026.01 – 2026.03</span></div>
        <ul>
          <li>负责工地安全检测模型轻量化与双平台部署：完成 .pt → ONNX → RKNN / TensorRT 转换、500 张场景校准集与 30% L1 剪枝（mAP 0.855，时延 −22%）；定位红外夜视伪 RGB 偏移至 backbone 前三层，通过 30% 红外校准 + 前三层 FP16 将夜间 mAP 从 0.41 恢复至 0.81。</li>
          <li>设计 RTSP 多线程硬解码调度（RK3588 28ms 4 路；Jetson 8.5ms 10 路），并升级沉淀为 <strong>EdgeVision FDE Copilot</strong>：LangGraph 5 节点 <code>SqliteSaver</code> + HITL OTA 审批门、端云协同路由（节省 94.5% 本地带宽）、部署手册 RAG 与集群只读 NL2SQL（<code>5/5</code> FDE 评测 &amp; Docker/K8s/CI 全绿）。</li>
        </ul>

        <div class="res-row"><span>中信证券华南股份有限公司（广州番禺福华路营业部）· 量化研究员</span><span>2026.06 – 2026.07</span></div>
        <ul>
          <li>严守模拟数据合规边界（69 模拟账户、117 有向边），独立搭建五类洗钱结构检测与 60 天半衰期时间衰减信任传播原型，14/14 核心账户命中、可疑/正常风险区分度达 6.06×。</li>
          <li>进一步工程化升级为 <strong>AML Graph Copilot</strong>：FastAPI + 交互式 2-Hop 图谱穿透 + LangGraph 5 节点 HITL 合规复核 + Graph-RAG 结构化问答与越界拒答护栏（<code>/api/query</code>），实现误报样本（N003）人工排除与 SAR 初稿导出（4/4 单测 &amp; 5/5 合规评测通过）。</li>
        </ul>
      </div>

      <div class="res-sec">
        <h4>核心科研与 Agent 工程交付矩阵</h4>
        <div class="res-row"><span>智能体互联网的可信区块传播优化 · IEEE TNSE (SCI 一区) 第一作者</span><span>2026</span></div>
        <ul>
          <li>提出 DAoB 动态时延指标、FESLM 四元主观逻辑信任模型（Welford O(1) 滑窗突变检测）及适配 visited-node mask 与 FP32 logits 的 GAT-ES2 量化图注意力强化学习框架。</li>
          <li>200 节点 128 维下显存从 6936 降至 1056 MiB（−84.8%），100 kHz 低带宽下较 Gossip 时延平均降低 36%，三类攻击检测率 &gt; 95%，论文被 IEEE TNSE Vol.13 录用发表（另有 IEEE-AIEA 2026 EI 一作与 IBCEE 2025 机器人控制独作论文录用发表）。</li>
        </ul>

        <div class="res-row"><span>Agent 运行时与全栈 AI 解决方案矩阵（Harness / LangGraph / MCP / RAG）</span><span>2026</span></div>
        <ul>
          <li><strong>MiniClaw Harness（零框架 AIoT 运维 Agent）</strong>：手写 AgentLoop 状态机、Context Token 预算裁剪、能力声明式权限策略（ALLOW/ASK/DENY）、工作区副本沙箱 Diff 隔离与 SSE 密钥脱敏，实现端侧运维热修复闭环（7/7 WebUI 单测 &amp; 5/5 安全治理评测通过）。</li>
          <li><strong>Campaign Studio（LangGraph 5 节点 RSI 治理）</strong>：将策略自进化重构为显式 StateGraph（SqliteSaver 断点恢复 + HITL <code>interrupt()</code> 人工审批 + <code>Command(resume=...)</code>），隐藏集通过率提升至 12/12，32 项单测全过。</li>
          <li><strong>BayTransit Copilot &amp; Milvus RAG 私有知识库</strong>：FastAPI + MCP 3-Tool + OpenStreetMap + Pareto 散点与蒙特卡洛抗扰动仿真（31 项单测通过）；Milvus Lite + bge-small-zh-v1.5 私有知识库 30 题评测 100% 检索与答案命中、2/2 越界拒答（平均延迟 2.79s）。</li>
        </ul>
      </div>

      <div class="res-sec">
        <h4>核心技术栈与工程能力</h4>
        <p><strong>Agent &amp; LLM 工程</strong>：Context Engineering（预算裁剪/记忆压缩）、Harness Engineering（沙箱/能力策略/脱敏）、LangGraph（StateGraph/HITL/SqliteSaver）、MCP Server/Client、RAG（Milvus/BGE/引用溯源与拒答）、Offline Evals · <strong>端边部署与系统</strong>：Python / TypeScript / FastAPI / React / RKNN-Toolkit2 (INT8) / TensorRT / NetworkX · <strong>资质</strong>：雅思 6.5、MeteXlab 团队负责人（自动化学院备案 16 人团队）、曾获国家一级短跑运动员、9 项省级以上竞赛奖项（ISCC 国赛三等、3D 大赛省一等、蓝桥杯省二等）。</p>
      </div>
    `;
  }

  function renderAll() {
    applyI18nStatic();
    renderQuickPaths();
    renderPillars();
    renderTimeline();
    renderSelectedWork();
    renderAtlas();
    renderPublications();
    renderHonors();
    renderAbout();
    renderResumeSheet();
  }

  // Event listeners
  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("lzj_theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("lzj_theme", "dark");
    }
  });

  // Modals open/close
  const openResume = () => (document.getElementById("resume-modal").hidden = false);
  document.getElementById("open-resume-btn").addEventListener("click", openResume);
  document.getElementById("hero-resume-btn").addEventListener("click", openResume);
  document.getElementById("footer-resume-btn").addEventListener("click", openResume);
  document.getElementById("print-resume-btn").addEventListener("click", () => window.print());

  [
    ["case-modal", "modal-close"],
    ["cert-modal", "cert-close"],
    ["resume-modal", "resume-close"]
  ].forEach(([modalId, closeId]) => {
    const modal = document.getElementById(modalId);
    document.getElementById(closeId).addEventListener("click", () => (modal.hidden = true));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.getElementById("cert-prev").addEventListener("click", () => {
    if (!galleryState.images.length) return;
    galleryState.index = (galleryState.index - 1 + galleryState.images.length) % galleryState.images.length;
    renderGalleryLightbox();
  });
  document.getElementById("cert-next").addEventListener("click", () => {
    if (!galleryState.images.length) return;
    galleryState.index = (galleryState.index + 1) % galleryState.images.length;
    renderGalleryLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("case-modal").hidden = true;
      document.getElementById("cert-modal").hidden = true;
      document.getElementById("resume-modal").hidden = true;
    } else if (!document.getElementById("cert-modal").hidden && galleryState.images.length > 1) {
      if (e.key === "ArrowLeft") {
        galleryState.index = (galleryState.index - 1 + galleryState.images.length) % galleryState.images.length;
        renderGalleryLightbox();
      } else if (e.key === "ArrowRight") {
        galleryState.index = (galleryState.index + 1) % galleryState.images.length;
        renderGalleryLightbox();
      }
    }
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderTimeline, 120);
  });

  renderAll();
})();
