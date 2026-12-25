/* ==========================================================================
   Native Mobile App Controller v2 (QQ 9.0 / iOS 18 Full-Screen Progressive UI)
   - Full school name: 香港中文大学（深圳） everywhere (no short form)
   - Prominent SCI 一区 + IF = 7.9 badges and hero KPI banner
   - Instant WeChat/iOS external navigation (zero target="_blank" popup block)
   - Full-screen Home layout (Bento visual showcase + 6 authentic squircle icons)
   ========================================================================== */
(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;
  const A = window.__assetUrl || function (p) { return p; };

  const params = new URLSearchParams(window.location.search);
  if (params.get("view") === "mobile") {
    document.documentElement.setAttribute("data-force-mobile", "1");
  }

  const root = document.getElementById("mobile-app");
  if (!root) return;

  let mLang = document.documentElement.lang === "en" ? "en" : "zh";
  let depth = 0; // 0 = Home, 1 = Category List, 2 = Item Detail
  let activeTab = "all";
  let activeItemId = null;
  let detailSeg = "highlights";
  let activeMediaIdx = 0;
  let activeDiagStep = 3;
  let carouselIdx = 0;
  let carouselTimer = null;
  let carouselPausedUntil = 0;

  const UI_ICONS = {
    chevron: '<svg class="m-chevron" viewBox="0 0 20 20" fill="none"><path d="M7.5 4.5L13 10L7.5 15.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none"><path d="M15 5L8 12L15 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 6.5v11l9-5.5-9-5.5z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.7"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.7"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 14.5A7.5 7.5 0 019.5 4.5a7.5 7.5 0 1010 10z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3.5" width="14" height="17" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    contact: '<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 7.5A2.5 2.5 0 017 5h10a2.5 2.5 0 012.5 2.5v9A2.5 2.5 0 0117 19H7a2.5 2.5 0 01-2.5-2.5v-9z" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 7l6.5 5 6.5-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function zh() {
    return mLang === "zh";
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(html) {
    return String(html || "").replace(/<[^>]+>/g, "");
  }

  function buildCatalog() {
    const items = [];
    const byId = {};
    (D.selectedWork || []).forEach((w) => { byId[w.id] = w; });
    const atlasMap = {};
    (D.researchAtlas || []).forEach((a) => { if (a) atlasMap[a.id] = a; });

    // 1. IEEE TNSE SCI Q1 (IF = 7.9 Prominently Featured #1!)
    if (byId["work-tnse"]) {
      const w = byId["work-tnse"];
      items.push({
        id: "work-tnse",
        cat: "research",
        featured: true,
        isSciQ1: true,
        topBadge: zh() ? "SCI 一区顶刊 · IF = 7.9 · 第一作者" : "SCI Q1 · IF = 7.9 · First Author",
        topBadgeClass: "m-sci-banner-pill",
        kicker: zh() ? "SCI 一区顶刊 · IEEE TNSE 第一作者 · IF = 7.9" : "SCI Q1 · IEEE TNSE 1st Author · IF = 7.9",
        title: zh() ? "【SCI 一区 · IF 7.9】IEEE TNSE 第一作者：量化图注意力与可信传播优化" : "[SCI Q1 · IF 7.9] IEEE TNSE 1st Author: Quantized Graph Attention Routing",
        sub: zh() ? "影响因子 IF = 7.9 已正式见刊 · 200节点显存直降 84.8% (6936→1056 MiB) · 时延降 36%" : "Published in IEEE TNSE (IF = 7.9) · 84.8% lower VRAM, 36% lower latency, >95% attack detection",
        metaLeft: zh() ? "SCI 一区 · IF = 7.9" : "SCI Q1 · IF = 7.9",
        metaClass: "m-meta-sci",
        metaRight: zh() ? "IEEE TNSE 正式见刊" : "Published · Vol.13",
        thumb: A("assets/tnse-fig-arch.jpg"),
        rawType: "work",
        raw: w,
        prLinks: [
          { label: zh() ? "IEEE Xplore 正式见刊论文主页 (SCI 一区)" : "IEEE Xplore Official Paper (SCI Q1)", status: "IF = 7.9", url: "https://doi.org/10.1109/TNSE.2026.3731984" }
        ]
      });
    }

    // 2. LoopX (Merged Highlight + Video)
    if (byId["work-loopx"]) {
      const w = byId["work-loopx"];
      items.push({
        id: "work-loopx",
        cat: "oss",
        featured: true,
        topBadge: zh() ? "字节跳动生态 · PR #12013 已 Merged" : "ByteDance OSS · PR #12013 Merged",
        topBadgeClass: "m-oss-banner-pill",
        kicker: zh() ? "字节跳动员工维护 · ★ 6.9k Stars" : "ByteDance Ecosystem · ★ 6.9k Stars",
        title: zh() ? "LoopX (6.9k★)：Agent 控制面 4 项架构 PR（含已合入主干）" : "LoopX (6.9k★): 4 Control-Plane PRs (PR #12013 Merged)",
        sub: zh() ? "PR #12013 已正式 Merged 合入主干 · 协同升级 Supermemory v5 · 36/36 测试全通" : "PR #12013 Merged into main + Supermemory v5 migration + M0-M3 Eval + TS Wait Ownership",
        metaLeft: zh() ? "Merged 合入主干 ✓" : "Merged into main ✓",
        metaClass: "m-meta-merged",
        metaRight: zh() ? "双 MP4 实机视频" : "2 MP4 Video Demos",
        thumb: A("assets/loopx-workbench.webp"),
        hasVideo: true,
        rawType: "work",
        raw: w,
        prLinks: [
          { label: "PR #12013 · Phase 1 语义记忆扩展", status: "Merged ✓", url: "https://github.com/loopx-project/loopx/pull/12013" },
          { label: "PR #12275 · Supermemory v5 命名空间迁移", status: "10/10 Pytest", url: "https://github.com/loopx-project/loopx/pull/12275" },
          { label: "PR #12011 · LayerFS M0-M3 离线评测套件", status: "14/14 Pytest", url: "https://github.com/loopx-project/loopx/pull/12011" },
          { label: "PR #12014 · DSH 后台任务等待归属权 (TS)", status: "12/12 Vitest", url: "https://github.com/loopx-project/loopx/pull/12014" }
        ]
      });
    }

    // 3. OpenViking 44k Stars
    if (byId["work-openviking"]) {
      const w = byId["work-openviking"];
      items.push({
        id: "work-openviking",
        cat: "oss",
        featured: true,
        kicker: zh() ? "字节跳动火山引擎开源 · ★ 44.0k Stars" : "ByteDance Volcengine · ★ 44.0k Stars",
        title: zh() ? "字节跳动 OpenViking (44k★)：Agent 上下文数据库 3 项核心贡献" : "ByteDance OpenViking (44k★): 3 Core Agent Context DB PRs",
        sub: zh() ? "11路队列退避轮询降10倍 · DeepSeek思考工具链修复 · OTLP无内容脱敏 Trace" : "10x idle polling drop, DeepSeek reasoning_content tool-round fix, content-free OTLP trace",
        metaLeft: "★ 44.0k Stars",
        metaClass: "m-meta-highlight",
        metaRight: zh() ? "含工作区动态演示" : "Studio Demo Included",
        thumb: A("assets/openviking-studio.png"),
        hasVideo: true,
        rawType: "work",
        raw: w,
        prLinks: [
          { label: "PR #9676 · QueueFS 事件唤醒与空闲退避", status: "5/5 Passed", url: "https://github.com/volcengine/OpenViking/pull/9676" },
          { label: "PR #9660 · DeepSeek 思考模式多轮工具调用修复", status: "15/15 Passed", url: "https://github.com/volcengine/OpenViking/pull/9660" },
          { label: "PR #9690 · OTLP & Langfuse 零正文脱敏 Trace", status: "3/3 + Ruff", url: "https://github.com/volcengine/OpenViking/pull/9690" }
        ]
      });
    }

    // 4. CITIC Securities Internship
    if (byId["work-aml"]) {
      const w = byId["work-aml"];
      items.push({
        id: "work-aml",
        cat: "intern",
        featured: true,
        kicker: zh() ? "中信证券 · 量化研究与 AI Agent 实习" : "CITIC Securities · AI Agent Intern",
        title: zh() ? "中信证券：可疑交易图风控与 LangGraph 合规审批台" : "CITIC Securities: AML Directed Graph & LangGraph HITL Workbench",
        sub: zh() ? "69账户117有向边五类结构命中 14/14 · 6.06× 风险区分度 · Graph-RAG + 只读 NL2SQL" : "14/14 core targets hit, 6.06x risk separation, 5-node LangGraph HITL + Graph-RAG",
        metaLeft: "2026.06 – 2026.07",
        metaClass: "m-meta-highlight",
        metaRight: zh() ? "5/5 合规评测通过" : "5/5 Compliance Evals",
        thumb: A("assets/aml-copilot-main.png"),
        rawType: "work",
        raw: w
      });
    }

    // 5. Shanghai Jidianhu Edge + LangGraph Internship
    if (byId["work-edge"]) {
      const w = byId["work-edge"];
      items.push({
        id: "work-edge",
        cat: "intern",
        featured: true,
        kicker: zh() ? "上海极点狐 · AI 开发工程师实习" : "Shanghai Jidianhu · AI Dev & Edge Agent Intern",
        title: zh() ? "上海极点狐：RK3588/Jetson 端侧量化与端云 Agent 治理台" : "Jidianhu: RK3588/Jetson Quantization & LangGraph Console",
        sub: zh() ? "夜间 INT8 mAP 从 0.41 恢复至 0.81 · Jetson 8.5ms 10路并发 · 助签 8 家客户" : "Night INT8 mAP 0.41→0.81, Jetson 8.5ms/10 streams, 94.5% bandwidth saved",
        metaLeft: "2026.01 – 2026.03",
        metaClass: "m-meta-highlight",
        metaRight: zh() ? "内置 4 步交互排障" : "4-Step Interactive Trace",
        thumb: A("assets/edge-fde-main.png"),
        hasDiagnostic: true,
        rawType: "work",
        raw: w
      });
    }

    // 6. BayTransit National Grant
    if (atlasMap["atlas-intermodal"]) {
      const a = atlasMap["atlas-intermodal"];
      items.push({
        id: "atlas-intermodal",
        cat: "research",
        kicker: zh() ? "国家级大创学生负责人 · 全栈部署" : "National Innovation Lead · Full-Stack MCP",
        title: zh() ? "BayTransit：大湾区跨境联程决策与蒙特卡洛仿真" : "BayTransit: GBA Cross-Border Intermodal MCP Agent",
        sub: zh() ? "LLM 软偏好与硬约束分离 · OpenStreetMap 路网 + Pareto 前沿 · 31项单测全通" : "Preference-vs-constraint RL modeling, Leaflet routing & Monte Carlo disruption sim",
        metaLeft: zh() ? "国家级大创主持" : "National Grant Lead",
        metaClass: "m-meta-highlight",
        metaRight: "FastAPI + MCP",
        thumb: A("assets/bay-demo.png"),
        rawType: "atlas",
        raw: a
      });
    }

    // Additional 2 First-Author Papers under Research
    (D.publications || []).slice(1).forEach((pub, idx) => {
      items.push({
        id: "pub-" + (idx + 2),
        cat: "research",
        kicker: zh() ? pub.badgeZh : pub.badgeEn,
        title: pub.title,
        sub: stripTags(zh() ? pub.summaryZh : pub.summaryEn),
        metaLeft: zh() ? pub.statusZh.split("·")[0].trim() : pub.statusEn.split("·")[0].trim(),
        metaClass: "m-meta-highlight",
        metaRight: pub.doi ? ("DOI: " + pub.doi) : "Paper ID: IBCEE 2538",
        tileType: "is-sci",
        tileText: idx === 0 ? "EI" : "CPS",
        rawType: "pub",
        raw: pub
      });
    });

    ["atlas-harness", "atlas-rsi", "atlas-rag"].forEach((aid) => {
      const a = atlasMap[aid];
      if (!a) return;
      items.push({
        id: a.id,
        cat: "system",
        kicker: zh() ? a.domainZh : a.domainEn,
        title: zh() ? a.titleZh : a.titleEn,
        sub: zh() ? a.caseStudy.oneLinerZh : a.caseStudy.oneLinerEn,
        metaLeft: zh() ? a.statusZh.split("·")[0].trim() : a.statusEn.split("·")[0].trim(),
        metaClass: "m-meta-highlight",
        metaRight: (a.chips || []).slice(0, 2).join(" · "),
        thumb: a.shots && a.shots[0],
        rawType: "atlas",
        raw: a
      });
    });

    (D.honors || []).forEach((h) => {
      items.push({
        id: h.id,
        cat: "honors",
        kicker: zh() ? h.badgeZh : h.badgeEn,
        title: zh() ? h.titleZh : h.titleEn,
        sub: zh() ? h.detailZh : h.detailEn,
        metaLeft: h.date,
        metaClass: "m-meta-highlight",
        metaRight: zh() ? `附 ${(h.galleryImages || []).length} 张原件证明` : `${(h.galleryImages || []).length} Proof Image(s)`,
        thumb: h.galleryImages && h.galleryImages[0],
        tileType: "is-cert",
        tileText: "CERT",
        rawType: "honor",
        raw: h
      });
    });

    return items;
  }

  const TABS = [
    { key: "all", zh: "精选总览", en: "Featured" },
    { key: "research", zh: "SCI一区与大创", en: "SCI Q1 & Grant" },
    { key: "oss", zh: "字节开源", en: "ByteDance OSS" },
    { key: "intern", zh: "Agent实习", en: "Internships" },
    { key: "system", zh: "自研系统", en: "Systems" },
    { key: "honors", zh: "荣誉与原件", en: "Honors" },
    { key: "profile", zh: "履历与技能", en: "Bio & Skills" },
    { key: "resume", zh: "一页简历", en: "1-Page CV" }
  ];

  let toastTimer = null;
  function showToast(msg) {
    const el = root.querySelector("#m-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-shown"), 1800);
  }

  function copyText(val, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => showToast((zh() ? "已复制 " : "Copied ") + label));
    } else {
      const ta = document.createElement("textarea");
      ta.value = val;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast((zh() ? "已复制 " : "Copied ") + label);
    }
  }

  // Instant WeChat & iOS WebView External URL Navigation (bypasses target="_blank" popup block!)
  function openExternalImmediate(url) {
    if (!url) return;
    const mask = root.querySelector("#m-contact-mask");
    if (mask) mask.classList.remove("is-open");
    showToast(zh() ? "正在跳转..." : "Opening...");
    window.location.assign(url);
  }

  function openZoomGallery(images, captions, startIdx) {
    const modal = document.getElementById("cert-modal");
    const imgEl = document.getElementById("cert-img");
    const titleEl = document.getElementById("cert-title");
    const capEl = document.getElementById("cert-caption");
    const counterEl = document.getElementById("cert-counter");
    const navRow = document.getElementById("cert-nav-row");
    const prevBtn = document.getElementById("cert-prev");
    const nextBtn = document.getElementById("cert-next");
    if (!modal || !imgEl) return;

    let idx = startIdx || 0;
    function sync() {
      imgEl.src = images[idx];
      if (titleEl) titleEl.textContent = (captions && captions[idx]) || (zh() ? "高清原件预览" : "HD Preview");
      if (capEl) capEl.textContent = `${idx + 1} / ${images.length}`;
      if (counterEl) counterEl.textContent = `PREVIEW · ${idx + 1} / ${images.length}`;
      if (navRow) navRow.style.display = images.length > 1 ? "flex" : "none";
    }
    if (prevBtn) prevBtn.onclick = () => { idx = (idx - 1 + images.length) % images.length; sync(); };
    if (nextBtn) nextBtn.onclick = () => { idx = (idx + 1) % images.length; sync(); };
    sync();
    modal.hidden = false;
  }

  function openOnePageResume() {
    if (activeTab === "resume" && depth === 1) {
      openExternalImmediate("assets/lizhaojin-resume-v20.pdf");
      return;
    }
    pushToList("resume");
  }

  function pushToList(tabKey, fromPop) {
    activeTab = tabKey || "all";
    depth = 1;
    renderListScreen();
    syncStage();
    if (!fromPop) {
      history.pushState({ mApp: true, depth: 1, tab: activeTab }, "");
    }
  }

  function pushToDetail(itemId, optTab, fromPop) {
    if (optTab) {
      activeTab = optTab;
      renderListScreen();
    }
    activeItemId = itemId;
    detailSeg = "highlights";
    activeMediaIdx = 0;
    depth = 2;
    renderDetailScreen();
    syncStage();
    const body = root.querySelector("#m-detail-body");
    if (body) body.scrollTop = 0;
    if (!fromPop) {
      history.pushState({ mApp: true, depth: 2, tab: activeTab, itemId }, "");
    }
  }

  function goBack() {
    root.querySelectorAll("video").forEach((v) => { try { v.pause(); } catch (_) {} });
    if (history.state && history.state.mApp) {
      history.back();
    } else if (depth === 2) {
      depth = 1;
      syncStage();
    } else {
      depth = 0;
      syncStage();
    }
  }

  window.addEventListener("popstate", (e) => {
    root.querySelectorAll("video").forEach((v) => { try { v.pause(); } catch (_) {} });
    const st = e.state;
    if (!st || !st.mApp) {
      depth = 0;
      syncStage();
      return;
    }
    if (st.depth === 1) {
      activeTab = st.tab || activeTab;
      depth = 1;
      renderListScreen();
      syncStage();
    } else if (st.depth === 2) {
      activeTab = st.tab || activeTab;
      activeItemId = st.itemId;
      depth = 2;
      renderDetailScreen();
      syncStage();
    }
  });

  function syncStage() {
    const stage = root.querySelector(".m-stage");
    if (stage) {
      stage.scrollLeft = 0;
      stage.scrollTop = 0;
      stage.setAttribute("data-depth", String(depth));
    }
  }

  // ========================================================================
  // Render Level 1: Full-Screen Lush Home Drawer
  // ========================================================================
  function setupHomeCarousel() {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
    const track = root.querySelector("#m-carousel-track");
    if (!track) return;
    const cards = Array.from(track.querySelectorAll(".m-carousel-card"));
    const dots = Array.from(root.querySelectorAll(".m-carousel-dot"));
    if (!cards.length) return;

    function syncDots(idx) {
      carouselIdx = idx;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    }

    function scrollToSlide(idx) {
      const target = cards[idx];
      if (!target) return;
      const left = Math.max(0, target.offsetLeft - 13);
      track.scrollTo({ left, behavior: "smooth" });
      syncDots(idx);
    }

    let scrollTick = false;
    track.addEventListener("scroll", () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        scrollTick = false;
        const sl = track.scrollLeft + 30;
        let best = 0;
        let bestDist = Infinity;
        cards.forEach((c, i) => {
          const dist = Math.abs((c.offsetLeft - 13) - (sl - 30));
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        syncDots(best);
      });
    }, { passive: true });

    const pauseAuto = () => {
      carouselPausedUntil = Date.now() + 6500;
    };
    track.addEventListener("touchstart", pauseAuto, { passive: true });
    track.addEventListener("pointerdown", pauseAuto, { passive: true });

    carouselTimer = setInterval(() => {
      if (depth !== 0) return;
      if (Date.now() < carouselPausedUntil) return;
      const next = (carouselIdx + 1) % cards.length;
      scrollToSlide(next);
    }, 3300);
  }

  function renderHomeScreen() {
    const slides = [
      {
        itemId: "work-tnse",
        fromTab: "research",
        cover: A("assets/tnse-fig-arch.jpg"),
        badge: zh() ? "SCI 一区 · IF 7.9" : "SCI Q1 · IF 7.9",
        badgeCls: "is-sci",
        title: zh() ? "IEEE TNSE 第一作者见刊" : "IEEE TNSE 1st Author",
        sub: zh() ? "200节点显存 -84.8% · 时延 -36%" : "VRAM -84.8% · Latency -36%",
        cta: zh() ? "点击看论文 ›" : "Read Paper ›",
        ctaCls: "is-sci"
      },
      {
        itemId: "work-loopx",
        fromTab: "oss",
        cover: A("assets/loopx-workbench.webp"),
        badge: zh() ? "▶ 视频 · Merged" : "▶ Video · Merged",
        badgeCls: "is-oss",
        title: zh() ? "字节开源 LoopX 主干合入" : "ByteDance LoopX Merged",
        sub: zh() ? "6.9k★ · 4 项架构 PR · 36/36 全通" : "6.9k★ · 4 Control-Plane PRs",
        cta: zh() ? "▶ 看实机视频 ›" : "▶ Watch Demo ›",
        ctaCls: ""
      },
      {
        itemId: "work-openviking",
        fromTab: "oss",
        cover: A("assets/openviking-studio.png"),
        badge: zh() ? "▶ 视频 · 44k★" : "▶ Video · 44k★",
        badgeCls: "is-oss",
        title: zh() ? "字节跳动 OpenViking 贡献" : "ByteDance OpenViking 44k★",
        sub: zh() ? "11路队列轮询降10倍 · 思考工具链" : "10x Idle Polling Drop · 3 PRs",
        cta: zh() ? "▶ 看演示视频 ›" : "▶ Watch Demo ›",
        ctaCls: ""
      },
      {
        itemId: "work-aml",
        fromTab: "intern",
        cover: A("assets/aml-copilot-main.png"),
        badge: zh() ? "中信证券 · Agent" : "CITIC Securities",
        badgeCls: "is-dark",
        title: zh() ? "中信证券 AI Agent 实习" : "CITIC Securities AI Agent",
        sub: zh() ? "有向图 14/14 命中 · LangGraph 审批台" : "Graph AML 14/14 · LangGraph HITL",
        cta: zh() ? "点击看架构 ›" : "View Details ›",
        ctaCls: ""
      },
      {
        itemId: "work-edge",
        fromTab: "intern",
        cover: A("assets/edge-fde-main.png"),
        badge: zh() ? "助签 8 家客户" : "8 Client Contracts",
        badgeCls: "is-dark",
        title: zh() ? "RK3588/Jetson 端云治理" : "RK3588/Jetson Edge Agent",
        sub: zh() ? "夜间 INT8 mAP 0.41→0.81 · 4步排障" : "Night INT8 mAP 0.41→0.81",
        cta: zh() ? "点击看排障 ›" : "View Trace ›",
        ctaCls: ""
      }
    ];

    const dirRows = [
      {
        tab: "oss",
        iconSrc: A("assets/m-icon-bytedance.svg"),
        title: zh() ? "字节跳动开源贡献" : "ByteDance Open Source",
        subline: zh() ? "OpenViking 44k★ · LoopX 6.9k★" : "OpenViking 44k★ · LoopX 6.9k★",
        pill: zh() ? "已合入主干" : "Merged ✓",
        pillClass: "is-merged"
      },
      {
        tab: "research",
        iconSrc: A("assets/m-icon-sci-ieee.webp"),
        title: zh() ? "SCI 一区顶刊与大创" : "SCI Q1 Paper & Grant",
        subline: zh() ? "IEEE TNSE 一作见刊 · 国家级大创" : "IEEE TNSE 1st Author · Nat'l Grant",
        pill: "IF = 7.9",
        pillClass: "is-sci"
      },
      {
        tab: "intern",
        iconSrc: A("assets/m-icon-intern-citic.webp"),
        title: zh() ? "两段 AI Agent 实习" : "AI Agent Internships",
        subline: zh() ? "中信证券Agent研发与上海极点狐AI开发" : "CITIC Securities Agent · Jidianhu AI Dev",
        pill: zh() ? "2 段实习" : "2 Interns",
        pillClass: ""
      },
      {
        tab: "system",
        iconSrc: A("assets/m-icon-agent-core.webp"),
        title: zh() ? "自研 Agent 系统矩阵" : "Agent Harness & RAG",
        subline: zh() ? "MiniClaw · LangGraph · 知识库" : "MiniClaw · LangGraph · Milvus",
        pill: zh() ? "4 套系统" : "4 Systems",
        pillClass: ""
      },
      {
        tab: "honors",
        iconSrc: A("assets/m-icon-honor-cert.webp"),
        title: zh() ? "荣誉与证书原件" : "Awards & Certificates",
        subline: zh() ? "硕士录取书 · 成绩单 · 9项省国奖" : "Admission Offer · 9+ Awards",
        pill: zh() ? "原件可查" : "Verified",
        pillClass: ""
      },
      {
        tab: "profile",
        iconSrc: A("assets/m-icon-cuhksz.webp"),
        title: zh() ? "双校教育与技术栈" : "Education & Tech Stack",
        subline: zh() ? "香港中文大学（深圳）· 广东工业大学" : "CUHK-Shenzhen · GDUT GPA Top 1%",
        pill: zh() ? "绩点前 1%" : "GPA Top 1%",
        pillClass: ""
      }
    ];

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const el = root.querySelector("#m-home-screen");
    if (!el) return;
    carouselIdx = 0;

    el.innerHTML = `
      <div class="m-home-scroll">
        <div class="m-home-banner">
          <button type="button" class="m-glass-pill" data-m-act="open-contact">
            <span class="m-status-dot"></span>
            <span>${zh() ? "立即到岗 · 实习8个月+" : "Available Now · 8+ Mo"}</span>
          </button>
          <div class="m-banner-right">
            <button type="button" class="m-glass-pill" data-m-act="toggle-lang">${zh() ? "EN" : "中文"}</button>
            <button type="button" class="m-glass-pill" data-m-act="open-resume">${zh() ? "一页简历" : "Résumé"}</button>
          </div>
        </div>

        <div class="m-profile-card">
          <div class="m-profile-top">
            <img src="${A("assets/portrait.jpg")}" alt="李兆晋" class="m-avatar" />
            <div class="m-profile-info">
              <div class="m-name-row">
                <span class="m-name">${zh() ? "李兆晋" : "Zhaojin Li"}</span>
                <span class="m-role-capsule">${zh() ? "AI 应用 & Agent 研发" : "AI Agent & Systems"}</span>
                <img src="${A("assets/cuhksz-emblem-clean.webp")}" alt="香港中文大学（深圳）" class="m-crest-icon" />
              </div>
              <p class="m-school-primary">${zh() ? "香港中文大学（深圳）2028届通信工程硕士" : "M.S. '28 @ CUHK-Shenzhen (Comm. Eng.)"}</p>
              <p class="m-school-secondary">${zh() ? "广东工业大学物联网 · 绩点前 1%（学业之星）" : "B.Eng. @ GDUT · GPA 93.2 (Top 1% Star)"}</p>
              <div class="m-cred-row">
                <button type="button" class="m-cred-chip is-sci" data-m-open-item="work-tnse" data-m-from-tab="research">${zh() ? "SCI 一区一作 · IF 7.9 ›" : "SCI Q1 1st · IF 7.9 ›"}</button>
                <button type="button" class="m-cred-chip is-blue" data-m-open-item="work-loopx" data-m-from-tab="oss">${zh() ? "字节开源已合入主干 ›" : "ByteDance Merged ›"}</button>
              </div>
            </div>
          </div>

          <div class="m-profile-foot">
            <div class="m-quick-stats">
              <span>${zh() ? "3 篇一作" : "3 Papers"}</span>
              <i class="m-stat-sep"></i>
              <span>${zh() ? "2 段实习" : "2 Interns"}</span>
              <i class="m-stat-sep"></i>
              <span>${zh() ? "9 项省国奖" : "9 Awards"}</span>
            </div>
            <button type="button" class="m-outline-pill-btn" data-m-push-tab="all">
              <span>${zh() ? "全部成果总览" : "Browse All"}</span>
              ${UI_ICONS.chevron}
            </button>
          </div>
        </div>

        <!-- Horizontal Swipeable & Auto-Rotating Core Achievements Carousel -->
        <div class="m-carousel-wrap">
          <div class="m-sec-bar">
            <span class="m-sec-title"><i class="m-sec-dot"></i>${zh() ? "代表成果轮播" : "Featured Highlights"}</span>
            <div class="m-sec-right">
              <span class="m-sec-hint">${zh() ? "⇄ 左右滑动 · 点击细看" : "⇄ Swipe · Tap to View"}</span>
              <div class="m-carousel-dots" role="tablist">
                ${slides.map((_, i) => `<button type="button" class="m-carousel-dot ${i === 0 ? "is-active" : ""}" data-m-slide-idx="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
              </div>
            </div>
          </div>

          <div class="m-carousel-track" id="m-carousel-track">
            ${slides.map((s) => `
              <button type="button" class="m-carousel-card" data-m-open-item="${s.itemId}" data-m-from-tab="${s.fromTab}">
                <div class="m-bento-cover">
                  <img src="${s.cover}" alt="${esc(s.title)}" />
                  <span class="m-bento-badge ${s.badgeCls}">${esc(s.badge)}</span>
                </div>
                <div class="m-carousel-foot">
                  <div class="m-carousel-texts">
                    <div class="m-bento-title">${esc(s.title)}</div>
                    <div class="m-bento-sub">${esc(s.sub)}</div>
                  </div>
                  <span class="m-card-cta ${s.ctaCls}">${esc(s.cta)}</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Inset-Grouped Directory Card with Explicit Click Guidance & Authentic Icons -->
        <div class="m-dir-card-wrap">
          <div class="m-sec-bar" style="margin-left:2px;margin-right:2px;">
            <span class="m-sec-title"><i class="m-sec-dot"></i>${zh() ? "项目与经历" : "Projects & Experience"}</span>
            <span class="m-sec-hint">${zh() ? "点击任一栏进入详情 ›" : "Tap any row for details ›"}</span>
          </div>
          <div class="m-dir-list" role="navigation" aria-label="Portfolio directory">
            ${dirRows.map((r) => `
              <button type="button" class="m-dir-cell" data-m-push-tab="${r.tab}">
                <img src="${r.iconSrc}" alt="" class="m-dir-appicon" />
                <span class="m-dir-text-col">
                  <span class="m-dir-title">${esc(r.title)}</span>
                  <span class="m-dir-subline">${esc(r.subline)}</span>
                </span>
                <span class="m-dir-right">
                  <span class="m-dir-pill ${r.pillClass}">${esc(r.pill)}</span>
                  <span class="m-dir-enter">${zh() ? "细看" : "Open"}${UI_ICONS.chevron}</span>
                </span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="m-home-dock">
        <button type="button" class="m-dock-btn" data-m-push-tab="all">
          ${UI_ICONS.grid}
          <span>${zh() ? "总目录" : "Catalog"}</span>
        </button>
        <button type="button" class="m-dock-btn" data-m-act="open-resume">
          ${UI_ICONS.doc}
          <span>${zh() ? "一页简历" : "Résumé"}</span>
        </button>
        <button type="button" class="m-dock-btn" data-m-act="open-contact">
          ${UI_ICONS.contact}
          <span>${zh() ? "联系我" : "Contact"}</span>
        </button>
        <button type="button" class="m-dock-btn" data-m-act="toggle-theme">
          ${UI_ICONS.moon}
          <span>${isDark ? (zh() ? "日间" : "Light") : (zh() ? "夜间" : "Dark")}</span>
        </button>
      </div>
    `;
    setupHomeCarousel();
  }

  // ========================================================================
  // Render Level 2: Category List / Profile / Native Resume
  // ========================================================================
  function renderListScreen() {
    const el = root.querySelector("#m-list-screen");
    if (!el) return;
    const catalog = buildCatalog();
    const currentTabObj = TABS.find((t) => t.key === activeTab) || TABS[0];

    let bodyHtml = "";
    if (activeTab === "profile") {
      bodyHtml = renderProfileGroupedHtml();
    } else if (activeTab === "resume") {
      bodyHtml = renderNativeResumeHtml();
    } else {
      const filtered = activeTab === "all"
        ? catalog.filter((it) => it.featured || it.id === "atlas-intermodal" || it.id === "h-gpa")
        : catalog.filter((it) => it.cat === activeTab);

      bodyHtml = `
        <div class="m-collection-list">
          ${filtered.map((it) => `
            <button type="button" class="m-item-card" data-m-open-item="${it.id}">
              <div class="m-item-main">
                ${it.topBadge ? `<div class="m-item-badge-row"><span class="${it.topBadgeClass}">${esc(it.topBadge)}</span></div>` : ""}
                <p class="m-item-title">${esc(it.title)}</p>
                <p class="m-item-sub">${esc(it.sub)}</p>
                <div class="m-item-meta">
                  <span class="${it.metaClass || ""}">${esc(it.metaLeft)}</span>
                  <span>·</span>
                  <span>${esc(it.metaRight)}</span>
                  <span style="margin-left:auto;color:var(--m-blue);font-weight:600;">${zh() ? "点击细看 ›" : "Details ›"}</span>
                </div>
              </div>
              <div class="m-item-aside">
                ${it.thumb
                  ? `<img src="${it.thumb}" alt="" loading="lazy" />${it.hasVideo ? `<span class="m-play-badge">${UI_ICONS.play}</span>` : ""}`
                  : `<div class="m-type-tile ${it.tileType || "is-oss"}">${esc(it.tileText || "DOC")}</div>`
                }
              </div>
            </button>
          `).join("")}
        </div>
      `;
    }

    const navRightHtml = activeTab === "resume"
      ? `<a class="m-nav-action" href="assets/lizhaojin-resume-v20.pdf" data-m-ext-url="assets/lizhaojin-resume-v20.pdf" style="text-decoration:none;display:inline-flex;align-items:center">${zh() ? "原版PDF ↗" : "PDF ↗"}</a>`
      : `<button type="button" class="m-nav-action" data-m-act="open-resume">${zh() ? "简历" : "CV"}</button>`;

    el.innerHTML = `
      <div class="m-navbar">
        <button type="button" class="m-nav-back" data-m-act="back">
          ${UI_ICONS.back}
          <span>${zh() ? "首页" : "Home"}</span>
        </button>
        <span class="m-nav-title">${esc(zh() ? currentTabObj.zh : currentTabObj.en)}</span>
        ${navRightHtml}
      </div>

      <div class="m-tabs-bar" role="tablist">
        ${TABS.map((tb) => `
          <button type="button" role="tab" class="m-tab-btn ${tb.key === activeTab ? "is-active" : ""}" data-m-switch-tab="${tb.key}">
            ${esc(zh() ? tb.zh : tb.en)}
          </button>
        `).join("")}
      </div>

      <div class="m-scroll-body" id="m-list-body">
        ${bodyHtml}
      </div>
    `;

    const bar = el.querySelector(".m-tabs-bar");
    const activeTabBtn = el.querySelector(".m-tab-btn.is-active");
    if (bar && activeTabBtn) {
      const targetLeft = activeTabBtn.offsetLeft - (bar.clientWidth - activeTabBtn.offsetWidth) / 2;
      bar.scrollLeft = Math.max(0, targetLeft);
    }
  }

  function renderProfileGroupedHtml() {
    return `
      <p class="m-group-label">${zh() ? "教育背景与录取（点击查验原件）" : "Education & Admission (Tap to Verify)"}</p>
      <div class="m-group-card">
        <button type="button" class="m-group-row" data-m-open-item="h-gpa">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "香港中文大学（深圳）· 2028届硕士" : "The Chinese University of Hong Kong, Shenzhen · M.S. '28"}</div>
            <div class="m-row-desc">${zh() ? "理工学院 · 通信工程硕士 · 申请制提前录取（2027.09 – 2028.06）" : "M.S. in Communication Engineering (Admitted)"}</div>
          </div>
          <div class="m-row-right"><span>${zh() ? "录取书" : "Offer"}</span>${UI_ICONS.chevron}</div>
        </button>
        <button type="button" class="m-group-row" data-m-open-item="h-studystar">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "广东工业大学 · 物联网工程本科" : "GDUT · B.Eng. in IoT Engineering"}</div>
            <div class="m-row-desc">${zh() ? "GPA 93.2/100（4.32/5.00）· 绩点专业前 1% · 全校学业之星" : "GPA 93.2/100 (GPA Top 1%) · University Academic Star"}</div>
          </div>
          <div class="m-row-right"><span>${zh() ? "成绩单" : "Proof"}</span>${UI_ICONS.chevron}</div>
        </button>
      </div>

      <p class="m-group-label">${zh() ? "核心技术栈" : "Core Tech Stack"}</p>
      <div class="m-group-card">
        ${(D.skills || []).map((s) => `
          <div class="m-group-row" style="cursor:default">
            <div class="m-row-left">
              <div class="m-row-title">${esc(zh() ? s.groupZh : s.groupEn)}</div>
              <div class="m-skill-pills">
                ${(s.items || []).map((tag) => `<span class="m-skill-pill">${esc(tag)}</span>`).join("")}
              </div>
            </div>
          </div>
        `).join("")}
      </div>

      <p class="m-group-label">${zh() ? "实习、开源与科研时间线" : "Experience & Research Timeline"}</p>
      <div class="m-group-card">
        ${(D.experienceList || []).map((ex) => `
          <div class="m-group-row" style="cursor:default">
            <div class="m-row-left">
              <div class="m-row-title">${esc(zh() ? ex.orgZh : ex.orgEn)}</div>
              <div class="m-row-desc">${esc(ex.period)} · ${esc(zh() ? ex.roleZh : ex.roleEn)}</div>
            </div>
          </div>
        `).join("")}
      </div>

      <p class="m-group-label">${zh() ? "联系方式与 GitHub（点击直接跳转或复制）" : "Direct Contact & GitHub"}</p>
      <div class="m-group-card">
        <button type="button" class="m-group-row" data-m-copy="13650898812" data-m-label="${zh() ? "手机号" : "phone"}">
          <div class="m-row-left"><div class="m-row-title">${zh() ? "手机 / 微信同号" : "Phone / WeChat"}</div></div>
          <div class="m-row-right"><span>13650898812</span>${UI_ICONS.chevron}</div>
        </button>
        <button type="button" class="m-group-row" data-m-copy="1651577224@qq.com" data-m-label="${zh() ? "邮箱" : "email"}">
          <div class="m-row-left"><div class="m-row-title">${zh() ? "常用邮箱" : "Email"}</div></div>
          <div class="m-row-right"><span>1651577224@qq.com</span>${UI_ICONS.chevron}</div>
        </button>
        <a class="m-group-row" href="https://github.com/maokong-nb" data-m-ext-url="https://github.com/maokong-nb">
          <div class="m-row-left">
            <div class="m-row-title">GitHub (@maokong-nb)</div>
            <div class="m-row-desc">https://github.com/maokong-nb</div>
          </div>
          <div class="m-row-right">
            <button type="button" class="m-mini-copy-btn" data-m-copy="https://github.com/maokong-nb" data-m-label="GitHub 链接">${zh() ? "复制" : "Copy"}</button>
            <span class="m-meta-highlight">${zh() ? "打开" : "Open"}</span>
            ${UI_ICONS.chevron}
          </div>
        </a>
      </div>
    `;
  }

  function renderNativeResumeHtml() {
    return `
      <div class="m-group-card" style="margin-bottom:10px">
        <a class="m-group-row" href="assets/lizhaojin-resume-v20.pdf" data-m-ext-url="assets/lizhaojin-resume-v20.pdf">
          <div class="m-row-left">
            <div class="m-row-title" style="color:var(--m-blue)">${zh() ? "打开 / 保存 A4 原版 PDF 简历" : "Open / Save Official A4 PDF Résumé"}</div>
            <div class="m-row-desc">${zh() ? "支持微信内直接预览、保存或转发给用人部门" : "Print-ready 1-page A4 PDF (516 KB)"}</div>
          </div>
          <div class="m-row-right"><span class="m-meta-highlight">PDF</span>${UI_ICONS.chevron}</div>
        </a>
      </div>

      <p class="m-group-label">${zh() ? "教育背景与学术荣誉" : "Education & Academic Honors"}</p>
      <div class="m-group-card">
        <button type="button" class="m-group-row" data-m-open-item="h-gpa">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "香港中文大学（深圳）· 通信工程硕士" : "CUHK-Shenzhen · M.S. in Comm. Eng."}</div>
            <div class="m-row-desc">${zh() ? "2027.09 – 2028.06 · 理工学院 · 申请制提前录取" : "2027.09 – 2028.06 · Early Admission Offer"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
        <button type="button" class="m-group-row" data-m-open-item="h-studystar">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "广东工业大学 · 物联网工程本科" : "GDUT · B.Eng. in IoT Engineering"}</div>
            <div class="m-row-desc">${zh() ? "2023.09 – 2027.06 · GPA 93.2/100（绩点专业前 1% · 全校学业之星）" : "2023.09 – 2027.06 · GPA 93.2/100 (GPA Top 1% · Academic Star)"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
      </div>

      <p class="m-group-label">${zh() ? "AI Agent 与研发实习经历（点击看详情）" : "AI Agent Internships (Tap for Details)"}</p>
      <div class="m-group-card">
        <button type="button" class="m-group-row" data-m-open-item="work-aml">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "中信证券华南 · 量化研究与 AI Agent 实习生" : "CITIC Securities South China · AI Agent Intern"}</div>
            <div class="m-row-desc">${zh() ? "2026.06 – 2026.07 · 69账户117有向边图风控（14/14命中 · 6.06×区分度）+ 5节点 LangGraph HITL 合规工作台" : "2026.06 – 2026.07 · Directed Graph AML (6.06x separation) + 5-node LangGraph HITL"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
        <button type="button" class="m-group-row" data-m-open-item="work-edge">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "上海极点狐 · AI 开发工程师实习生" : "Shanghai Jidianhu · AI Dev Intern"}</div>
            <div class="m-row-desc">${zh() ? "2026.01 – 2026.03 · RK3588/Jetson 双端量化剪枝（夜间 mAP 0.41→0.81）+ LangGraph 端云治理台（省 94.5% 带宽，助签 8 家）" : "2026.01 – 2026.03 · RK3588/Jetson Quantization + LangGraph Console (8 contracts)"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
      </div>

      <p class="m-group-label">${zh() ? "SCI 一区顶刊与字节开源贡献（点击看详情）" : "SCI Q1 Research & ByteDance Open Source"}</p>
      <div class="m-group-card">
        <button type="button" class="m-group-row" data-m-open-item="work-tnse">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "【SCI 一区 · IF = 7.9】IEEE TNSE 第一作者" : "[SCI Q1 · IF = 7.9] IEEE TNSE First Author"}</div>
            <div class="m-row-desc">${zh() ? "增强型 SageAttention2 量化图注意力 · 显存直降 84.8% (6936→1056 MiB) · 时延降 36% · 检测率 >95%" : "Quantized Graph Attention · -84.8% VRAM · -36% Latency · >95% Attack Detection"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
        <button type="button" class="m-group-row" data-m-open-item="work-loopx">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "LoopX (6.9k★ · PR #12013 已合入主干)" : "loopx-project/loopx (6.9k★ · PR #12013 Merged)"}</div>
            <div class="m-row-desc">${zh() ? "4 项架构 PR：语义记忆扩展 Merged + Supermemory v5 迁移 + M0-M3 评测套件 + TS 等待归属权" : "4 Control-Plane PRs: Recall Memory (Merged) + v5 Migration + M0-M3 Eval + TS Wait Ownership"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
        <button type="button" class="m-group-row" data-m-open-item="work-openviking">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "字节跳动 OpenViking (44.0k★) 开源贡献" : "volcengine/OpenViking (44.0k★) Contributor"}</div>
            <div class="m-row-desc">${zh() ? "3 项核心 PR：11路队列退避空载轮询降10倍 · DeepSeek 思考工具链修复 · OTLP 零正文脱敏 Trace" : "3 Core PRs: 10x Idle Polling Drop + DeepSeek Tool-Call Fix + OTLP Content-Free Trace"}</div>
          </div>
          <div class="m-row-right">${UI_ICONS.chevron}</div>
        </button>
      </div>
    `;
  }

  // ========================================================================
  // Render Level 3: Item Detail View
  // ========================================================================
  function buildMediaEntries(item) {
    const list = [];
    const r = item.raw;
    if (!r) return list;

    if (r.videoUrl) {
      const isMp4 = /\.mp4(?:\?.*)?$/i.test(r.videoUrl);
      list.push({
        kind: isMp4 ? "video" : "image",
        src: r.videoUrl,
        poster: r.videoPoster || item.thumb || "",
        chip: zh() ? (r.secondaryVideoUrl ? "▶ 演示 1" : "▶ 实机演示") : (r.secondaryVideoUrl ? "▶ Demo 1" : "▶ Demo"),
        caption: zh() ? (r.videoLabelZh || "官方工作区实机演示") : (r.videoLabelEn || "Official Demo")
      });
    }
    if (r.secondaryVideoUrl) {
      list.push({
        kind: "video",
        src: r.secondaryVideoUrl,
        poster: r.secondaryVideoPoster || item.thumb || "",
        chip: zh() ? "▶ 演示 2" : "▶ Demo 2",
        caption: zh() ? (r.secondaryVideoLabelZh || "控制台状态迁移演示") : (r.secondaryVideoLabelEn || "Dashboard Walkthrough")
      });
    }

    const shots = r.shots || r.galleryImages || [];
    const caps = (zh() ? (r.shotCaptionsZh || r.galleryCaptionsZh) : (r.shotCaptionsEn || r.galleryCaptionsZh)) || [];
    shots.forEach((src, i) => {
      list.push({
        kind: "image",
        src,
        chip: zh() ? `图 ${i + 1}` : `Fig ${i + 1}`,
        caption: caps[i] || item.title
      });
    });
    return list;
  }

  function renderDetailScreen() {
    const el = root.querySelector("#m-detail-screen");
    if (!el) return;
    const catalog = buildCatalog();
    const item = catalog.find((x) => x.id === activeItemId) || catalog[0];
    if (!item) return;

    const r = item.raw;
    const mediaList = buildMediaEntries(item);
    if (activeMediaIdx >= mediaList.length) activeMediaIdx = 0;
    const curMedia = mediaList[activeMediaIdx];

    let kpis = [];
    if (r.kpis && r.kpis.length) {
      kpis = r.kpis.map((k) => ({ val: k.val, lbl: zh() ? k.labelZh : k.labelEn }));
    } else if (r.metrics && r.metrics.length) {
      kpis = r.metrics.slice(0, 2).map((m) => ({ val: m.v, lbl: m.k }));
    }

    const isSimpleCert = item.rawType === "honor" || item.rawType === "pub";

    let mediaCardHtml = "";
    if (mediaList.length > 0 && curMedia) {
      const allImgs = mediaList.filter((m) => m.kind === "image");
      mediaCardHtml = `
        <div class="m-media-card">
          ${mediaList.length > 1 ? `
            <div class="m-media-switcher">
              ${mediaList.map((m, idx) => `
                <button type="button" class="m-media-chip ${idx === activeMediaIdx ? "is-active" : ""}" data-m-media-idx="${idx}">
                  ${esc(m.chip)}
                </button>
              `).join("")}
            </div>
          ` : ""}
          <div class="m-media-stage">
            ${curMedia.kind === "video"
              ? `
                <video id="m-active-video" src="${curMedia.src}" ${curMedia.poster ? `poster="${curMedia.poster}"` : ""} controls playsinline webkit-playsinline x5-playsinline preload="metadata"></video>
                <button type="button" class="m-video-play-overlay" data-m-play-video="1">
                  <span class="m-play-circle">${UI_ICONS.play}</span>
                  <span class="m-play-label">${zh() ? "点击播放实机演示视频" : "Tap to Play Demo Video"}</span>
                </button>
              `
              : `<img src="${curMedia.src}" alt="${esc(curMedia.caption)}" data-m-zoom="1" />`
            }
          </div>
          <div class="m-media-caption">
            <span class="m-caption-text">${esc(curMedia.caption)}</span>
            ${curMedia.kind === "image" && allImgs.length ? `<button type="button" class="m-zoom-pill" data-m-zoom-src="${esc(curMedia.src)}">${zh() ? "点击放大" : "Zoom"}</button>` : ""}
          </div>
        </div>
      `;
    }

    let detailContentHtml = "";
    if (isSimpleCert) {
      detailContentHtml = `
        <div class="m-prose-card">
          <p class="m-prose-p">${esc(item.sub)}</p>
        </div>
        ${r.doiUrl ? `
          <div class="m-group-card">
            <a class="m-group-row" href="${r.doiUrl}" data-m-ext-url="${r.doiUrl}">
              <div class="m-row-left">
                <div class="m-row-title">${zh() ? "打开 IEEE Xplore / DOI 官方链接" : "Open Official DOI Link"}</div>
                <div class="m-row-desc">${esc(r.doi)}</div>
              </div>
              <div class="m-row-right">${UI_ICONS.chevron}</div>
            </a>
          </div>
        ` : ""}
      `;
    } else {
      const cs = r.caseStudy || {};
      const bullets = (zh() ? cs.storylineZh : cs.storylineEn) || [];
      const tables = cs.tables || [];

      let segBody = "";
      if (detailSeg === "highlights") {
        segBody = `
          <div class="m-prose-card">
            <p class="m-prose-p">${esc(zh() ? (cs.oneLinerZh || r.summaryZh) : (cs.oneLinerEn || r.summaryEn))}</p>
          </div>
          <p class="m-group-label">${zh() ? "关键交付成果" : "Key Engineering Deliverables"}</p>
          <div class="m-prose-card">
            <ul class="m-bullet-list">
              ${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>
          </div>
          ${renderVerificationLinksCard(item)}
        `;
      } else if (detailSeg === "tech") {
        const steps = (D.investigativeSteps || []).filter(Boolean);
        const curStep = steps[activeDiagStep] || steps[0];
        segBody = `
          ${item.hasDiagnostic && curStep ? `
            <p class="m-group-label">${zh() ? "交互复盘：点击切换 4 步夜间精度排障实验" : "Interactive 4-Step Nighttime mAP Diagnostic"}</p>
            <div class="m-prose-card">
              <div class="m-step-pills">
                ${steps.map((st, sIdx) => `
                  <button type="button" class="m-step-pill ${sIdx === activeDiagStep ? "is-active" : ""}" data-m-diag-idx="${sIdx}">
                    <span>Step ${sIdx + 1}</span>
                    <strong>${esc(st.mapVal)}</strong>
                  </button>
                `).join("")}
              </div>
              <div class="m-row-title" style="margin-bottom:4px">${esc(zh() ? curStep.labelZh : curStep.labelEn)}（${esc(zh() ? curStep.statusZh : curStep.statusEn)}）</div>
              <p class="m-prose-p" style="font-size:13px">${esc(zh() ? curStep.traceZh : curStep.traceEn)}</p>
            </div>
          ` : ""}
          <p class="m-group-label">${zh() ? "核心架构取舍" : "Core Architectural Trade-off"}</p>
          <div class="m-prose-card">
            <p class="m-prose-p">${esc(zh() ? (r.choiceZh || cs.challengeZh) : (r.choiceEn || cs.challengeEn))}</p>
          </div>
          <p class="m-group-label">${zh() ? "技术难点与背景" : "Problem Context & Bottlenecks"}</p>
          <div class="m-prose-card">
            <p class="m-prose-p">${esc(zh() ? cs.challengeZh : cs.challengeEn)}</p>
          </div>
        `;
      } else {
        segBody = `
          ${tables.map((tb) => `
            <p class="m-group-label">${esc(zh() ? tb.captionZh : tb.captionEn)}</p>
            <div class="m-prose-card m-mini-table-wrap">
              <table class="m-mini-table">
                <thead><tr>${tb.headers.map((h) => `<th>${esc(h.split("/")[0].trim())}</th>`).join("")}</tr></thead>
                <tbody>
                  ${tb.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          `).join("")}
          ${renderVerificationLinksCard(item)}
          ${(cs.boundaryZh || cs.boundaryEn) ? `
            <p class="m-group-label">${zh() ? "实测口径与事实边界" : "Verification & Scope Boundary"}</p>
            <div class="m-prose-card">
              <p class="m-prose-p" style="font-size:13px">${esc(zh() ? cs.boundaryZh : cs.boundaryEn)}</p>
            </div>
          ` : ""}
        `;
      }

      detailContentHtml = `
        <div class="m-seg-control" role="tablist">
          <button type="button" class="m-seg-btn ${detailSeg === "highlights" ? "is-active" : ""}" data-m-seg="highlights">${zh() ? "核心亮点" : "Highlights"}</button>
          <button type="button" class="m-seg-btn ${detailSeg === "tech" ? "is-active" : ""}" data-m-seg="tech">${zh() ? "技术拆解" : "Architecture"}</button>
          <button type="button" class="m-seg-btn ${detailSeg === "data" ? "is-active" : ""}" data-m-seg="data">${zh() ? "数据与验真" : "Data & Proof"}</button>
        </div>
        ${segBody}
      `;
    }

    const backTabObj = TABS.find((t) => t.key === activeTab) || TABS[0];

    // Special top Hero Impact Factor Banner when viewing SCI Q1 (work-tnse)
    const sciHeroKpiHtml = item.isSciQ1
      ? `
        <div class="m-kpi-box is-sci-hero">
          <div class="m-kpi-val">${zh() ? "SCI 一区 · IF = 7.9" : "SCI Q1 · IF = 7.9"}</div>
          <div class="m-kpi-lbl">${zh() ? "IEEE TNSE 第一作者见刊" : "IEEE TNSE 1st Author"}</div>
        </div>
      `
      : "";

    el.innerHTML = `
      <div class="m-navbar">
        <button type="button" class="m-nav-back" data-m-act="back">
          ${UI_ICONS.back}
          <span>${esc(zh() ? backTabObj.zh : backTabObj.en)}</span>
        </button>
        <span class="m-nav-title">${esc(item.isSciQ1 ? (zh() ? "SCI 一区顶刊 (IF 7.9)" : "SCI Q1 (IF 7.9)") : (zh() ? "项目详情" : "Details"))}</span>
        <button type="button" class="m-nav-action" data-m-act="open-contact">${zh() ? "联系" : "Contact"}</button>
      </div>

      <div class="m-scroll-body" id="m-detail-body">
        <div class="m-detail-header-card">
          <div class="m-detail-kicker-row">
            <span class="m-detail-kicker ${item.isSciQ1 ? "is-sci" : ""}">${esc(item.kicker)}</span>
          </div>
          <h1 class="m-detail-h1">${esc(item.title)}</h1>
          ${(sciHeroKpiHtml || kpis.length) ? `
            <div class="m-kpi-strip">
              ${sciHeroKpiHtml}
              ${kpis.map((k) => `
                <div class="m-kpi-box">
                  <div class="m-kpi-val">${esc(k.val)}</div>
                  <div class="m-kpi-lbl">${esc(k.lbl)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>

        ${mediaCardHtml}
        ${detailContentHtml}
      </div>
    `;

    const activeVid = el.querySelector("#m-active-video");
    const playOverlay = el.querySelector(".m-video-play-overlay");
    if (activeVid && playOverlay) {
      const hideOverlay = () => playOverlay.classList.add("is-hidden");
      const showOverlay = () => playOverlay.classList.remove("is-hidden");
      activeVid.addEventListener("play", hideOverlay);
      activeVid.addEventListener("playing", hideOverlay);
      activeVid.addEventListener("ended", showOverlay);
    }
  }

  function renderVerificationLinksCard(item) {
    const r = item.raw || {};
    const rows = [];
    if (item.prLinks && item.prLinks.length) {
      item.prLinks.forEach((p) => {
        rows.push(`
          <a class="m-group-row" href="${p.url}" data-m-ext-url="${p.url}">
            <div class="m-row-left"><div class="m-row-title">${esc(p.label)}</div></div>
            <div class="m-row-right">
              <button type="button" class="m-mini-copy-btn" data-m-copy="${esc(p.url)}" data-m-label="链接">${zh() ? "复制" : "Copy"}</button>
              <span class="${p.status.indexOf("Merged") >= 0 ? "m-meta-merged" : (p.status.indexOf("IF") >= 0 ? "m-meta-sci" : "m-meta-highlight")}">${esc(p.status)}</span>
              ${UI_ICONS.chevron}
            </div>
          </a>
        `);
      });
    }
    if (r.repoUrl) {
      rows.push(`
        <a class="m-group-row" href="${r.repoUrl}" data-m-ext-url="${r.repoUrl}">
          <div class="m-row-left">
            <div class="m-row-title">${zh() ? "打开 GitHub 代码仓库" : "Open GitHub Repository"}</div>
            <div class="m-row-desc">${esc(r.repoUrl.replace("https://", ""))}</div>
          </div>
          <div class="m-row-right">
            <button type="button" class="m-mini-copy-btn" data-m-copy="${esc(r.repoUrl)}" data-m-label="仓库链接">${zh() ? "复制" : "Copy"}</button>
            <span class="m-meta-highlight">GitHub</span>
            ${UI_ICONS.chevron}
          </div>
        </a>
      `);
    }
    if (r.demoUrl) {
      rows.push(`
        <a class="m-group-row" href="${r.demoUrl}" data-m-ext-url="${r.demoUrl}">
          <div class="m-row-left"><div class="m-row-title">${zh() ? "打开在线交互工作台 Demo" : "Launch Interactive Live Demo"}</div></div>
          <div class="m-row-right"><span class="m-meta-highlight">Live</span>${UI_ICONS.chevron}</div>
        </a>
      `);
    }
    if (!rows.length) return "";
    return `
      <p class="m-group-label">${zh() ? "源码与线上验真入口（点击即刻跳转）" : "Source & Live Verification"}</p>
      <div class="m-group-card">${rows.join("")}</div>
    `;
  }

  function renderContactSheet() {
    const sheet = root.querySelector("#m-contact-mask");
    if (!sheet) return;
    sheet.innerHTML = `
      <div class="m-action-sheet" role="dialog" aria-label="Contact options">
        <div class="m-sheet-handle"></div>
        <div class="m-group-card">
          <button type="button" class="m-group-row" data-m-copy="13650898812" data-m-label="${zh() ? "手机号 13650898812" : "phone"}">
            <div class="m-row-left">
              <div class="m-row-title">${zh() ? "复制手机号 / 微信：13650898812" : "Copy Phone / WeChat: 13650898812"}</div>
              <div class="m-row-desc">${zh() ? "立即可到岗 · 每周 5 天 · 稳定实习 8 个月以上" : "Available immediately · 5 days/week · 8+ months"}</div>
            </div>
            <div class="m-row-right"><span class="m-meta-highlight">${zh() ? "复制" : "Copy"}</span></div>
          </button>
          <button type="button" class="m-group-row" data-m-copy="1651577224@qq.com" data-m-label="${zh() ? "邮箱 1651577224@qq.com" : "email"}">
            <div class="m-row-left"><div class="m-row-title">${zh() ? "复制邮箱：1651577224@qq.com" : "Copy Email: 1651577224@qq.com"}</div></div>
            <div class="m-row-right"><span class="m-meta-highlight">${zh() ? "复制" : "Copy"}</span></div>
          </button>
          <a class="m-group-row" href="tel:13650898812">
            <div class="m-row-left"><div class="m-row-title">${zh() ? "直接拨打电话" : "Call Directly"}</div></div>
            <div class="m-row-right">${UI_ICONS.chevron}</div>
          </a>
          <a class="m-group-row" href="https://github.com/maokong-nb" data-m-ext-url="https://github.com/maokong-nb">
            <div class="m-row-left">
              <div class="m-row-title">${zh() ? "查看 GitHub 主页 (@maokong-nb)" : "Open GitHub (@maokong-nb)"}</div>
              <div class="m-row-desc">https://github.com/maokong-nb</div>
            </div>
            <div class="m-row-right">
              <button type="button" class="m-mini-copy-btn" data-m-copy="https://github.com/maokong-nb" data-m-label="GitHub 链接">${zh() ? "复制" : "Copy"}</button>
              <span class="m-meta-highlight">${zh() ? "跳转" : "Open"}</span>
              ${UI_ICONS.chevron}
            </div>
          </a>
        </div>
        <div class="m-group-card" style="margin-bottom:0">
          <button type="button" class="m-group-row" data-m-act="close-contact" style="justify-content:center">
            <span style="font-size:15px;font-weight:500">${zh() ? "取消" : "Close"}</span>
          </button>
        </div>
      </div>
    `;
  }

  function mountShell() {
    root.innerHTML = `
      <div class="m-stage" data-depth="0">
        <section class="m-screen m-screen-home" id="m-home-screen" aria-label="Mobile portfolio home"></section>
        <section class="m-screen m-screen-list" id="m-list-screen" aria-label="Category items"></section>
        <section class="m-screen m-screen-detail" id="m-detail-screen" aria-label="Project details"></section>
      </div>
      <div class="m-sheet-mask" id="m-contact-mask"></div>
      <div class="m-toast" id="m-toast" role="status" aria-live="polite"></div>
    `;
    renderHomeScreen();
    renderListScreen();
    renderContactSheet();
  }

  root.addEventListener("click", (e) => {
    // 1) Copy button takes priority (stops parent link row from navigating when user taps "复制")
    const copyBtn = e.target.closest("[data-m-copy]");
    if (copyBtn) {
      e.preventDefault();
      e.stopPropagation();
      copyText(copyBtn.getAttribute("data-m-copy"), copyBtn.getAttribute("data-m-label") || "");
      return;
    }

    // 2) Instant external navigation (bypasses iOS WeChat target="_blank" popup blocker!)
    const extLink = e.target.closest("[data-m-ext-url]");
    if (extLink) {
      e.preventDefault();
      openExternalImmediate(extLink.getAttribute("data-m-ext-url"));
      return;
    }

    const pushTabBtn = e.target.closest("[data-m-push-tab]");
    if (pushTabBtn) {
      pushToList(pushTabBtn.getAttribute("data-m-push-tab"));
      return;
    }

    const switchTabBtn = e.target.closest("[data-m-switch-tab]");
    if (switchTabBtn) {
      activeTab = switchTabBtn.getAttribute("data-m-switch-tab");
      renderListScreen();
      const lb = root.querySelector("#m-list-body");
      if (lb) lb.scrollTop = 0;
      if (history.state && history.state.mApp && history.state.depth === 1) {
        history.replaceState({ mApp: true, depth: 1, tab: activeTab }, "");
      }
      return;
    }

    const openItemBtn = e.target.closest("[data-m-open-item]");
    if (openItemBtn) {
      const fromTab = openItemBtn.getAttribute("data-m-from-tab");
      pushToDetail(openItemBtn.getAttribute("data-m-open-item"), fromTab || null);
      return;
    }

    const segBtn = e.target.closest("[data-m-seg]");
    if (segBtn) {
      detailSeg = segBtn.getAttribute("data-m-seg");
      renderDetailScreen();
      return;
    }

    const slideDotBtn = e.target.closest("[data-m-slide-idx]");
    if (slideDotBtn) {
      const idx = Number(slideDotBtn.getAttribute("data-m-slide-idx")) || 0;
      const track = root.querySelector("#m-carousel-track");
      const cards = track ? track.querySelectorAll(".m-carousel-card") : [];
      if (track && cards[idx]) {
        carouselPausedUntil = Date.now() + 6500;
        track.scrollTo({ left: Math.max(0, cards[idx].offsetLeft - 13), behavior: "smooth" });
      }
      return;
    }

    const playVidBtn = e.target.closest("[data-m-play-video]");
    if (playVidBtn) {
      const vid = root.querySelector("#m-active-video");
      if (vid) {
        playVidBtn.classList.add("is-hidden");
        const p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            vid.muted = true;
            vid.play().catch(() => {
              playVidBtn.classList.remove("is-hidden");
            });
          });
        }
      }
      return;
    }

    const mediaBtn = e.target.closest("[data-m-media-idx]");
    if (mediaBtn) {
      root.querySelectorAll("video").forEach((v) => { try { v.pause(); } catch (_) {} });
      activeMediaIdx = Number(mediaBtn.getAttribute("data-m-media-idx")) || 0;
      renderDetailScreen();
      return;
    }

    const diagBtn = e.target.closest("[data-m-diag-idx]");
    if (diagBtn) {
      activeDiagStep = Number(diagBtn.getAttribute("data-m-diag-idx")) || 0;
      renderDetailScreen();
      return;
    }

    const zoomTarget = e.target.closest("[data-m-zoom], [data-m-zoom-src]");
    if (zoomTarget) {
      const catalog = buildCatalog();
      const item = catalog.find((x) => x.id === activeItemId);
      if (item) {
        const imgs = buildMediaEntries(item).filter((m) => m.kind === "image");
        const clickedSrc = zoomTarget.getAttribute("data-m-zoom-src") || zoomTarget.getAttribute("src");
        const startIdx = Math.max(0, imgs.findIndex((m) => m.src === clickedSrc));
        openZoomGallery(imgs.map((m) => m.src), imgs.map((m) => m.caption), startIdx);
      }
      return;
    }

    const actBtn = e.target.closest("[data-m-act]");
    if (actBtn) {
      const act = actBtn.getAttribute("data-m-act");
      if (act === "back") {
        goBack();
      } else if (act === "open-resume") {
        openOnePageResume();
      } else if (act === "toggle-lang") {
        const desktopLang = document.getElementById("lang-toggle");
        if (desktopLang) desktopLang.click();
        mLang = mLang === "zh" ? "en" : "zh";
        renderHomeScreen();
        renderListScreen();
        if (depth === 2) renderDetailScreen();
        renderContactSheet();
      } else if (act === "toggle-theme") {
        const desktopTheme = document.getElementById("theme-toggle");
        if (desktopTheme) desktopTheme.click();
        else {
          const cur = document.documentElement.getAttribute("data-theme");
          if (cur === "dark") document.documentElement.removeAttribute("data-theme");
          else document.documentElement.setAttribute("data-theme", "dark");
        }
        renderHomeScreen();
      } else if (act === "open-contact") {
        const mask = root.querySelector("#m-contact-mask");
        if (mask) mask.classList.add("is-open");
      } else if (act === "close-contact") {
        const mask = root.querySelector("#m-contact-mask");
        if (mask) mask.classList.remove("is-open");
      }
      return;
    }

    if (e.target.id === "m-contact-mask") {
      e.target.classList.remove("is-open");
    }
  });

  mountShell();
})();
