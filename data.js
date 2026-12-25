// Structured portfolio dataset for 李兆晋 (Zhaojin Li)
// All metrics, dates, certificate numbers, and fact boundaries are strictly grounded in source materials.

window.PORTFOLIO_DATA = {
  meta: {
    nameZh: "李兆晋",
    nameEn: "Zhaojin Li",
    monogram: "Z.",
    roleZh: "AI 应用开发 · AI 解决方案 · FDE",
    roleEn: "AI Systems · Edge Deployment · FDE",
    phone: "13650898812",
    email: "1651577224@qq.com",
    academicEmail: "lizhaojin@mails.gdut.edu.cn",
    locationZh: "深圳（优先）/ 广州 · 粤港澳大湾区",
    locationEn: "Shenzhen / Guangzhou · Greater Bay Area",
    portrait: "assets/portrait.jpg",
    certImage: "assets/cert-lanqiaobei.jpg"
  },

  i18n: {
    zh: {
      navWork: "精选交付",
      navAtlas: "科研与合作",
      navHonors: "论文与荣誉",
      navAbout: "关于我",
      langBtn: "EN",
      resumeBtn: "一页简历",
      heroEyebrow: "OPEN TO INTERNSHIP · AI / FDE / AGENT DEV · 深圳 / 广州",
      heroCardName: "李兆晋 · Zhaojin Li",
      heroCardPrimary: "香港中文大学（深圳）2028 届硕士 · SCI 一区一作",
      heroCardSecondary: "广东工业大学 2027 届本科（绩点前 1% · 全校学业之星）",
      heroTitlePre: "让智能体在真实约束下",
      heroTitleEm: "可信、高效落地。",
      heroLede: "求职意向：AI 应用与 Agent 研发工程师 / FDE。广东工业大学物联网工程绩点专业前 1%（GPA 93.2/100，全校学业之星），已获香港中文大学（深圳）2028 届通信工程硕士申请制提前录取，以第一作者发表 IEEE TNSE（SCI 一区，IF=7.9）。活跃贡献于字节跳动 OpenViking（44k Stars）与 LoopX（6.9k Stars）开源生态，具备两段 AI Agent 相关实习经历——中信证券华南（量化研究与 AI Agent：LangGraph HITL / Graph-RAG / 只读 NL2SQL）与上海极点狐（AI 开发与端云 Agent 治理：RK3588 / Jetson 量化剪枝 + LangGraph 治理台）。可立即到岗，连续稳定实习 8 个月以上。",
      heroCtaPrimary: "浏览精选工程 →",
      heroCtaSecondary: "查看一页简历 ↗",
      heroSchoolLine: "2027.09 – 2028.06 · 香港中文大学（深圳）2028 届通信工程硕士（已录取）",
      heroSpiritLine: "可立即到岗 · 连续稳定实习 8 个月以上 · 曾获国家一级短跑运动员 · ENTJ",
      fig1Tag: "FIG. 01 · PROFILE & SNAPSHOT",
      fig1Caption: "工程指标先行 · 端边量化部署 · 有限信任图推理",
      pillars: [
        { idx: "01", title: "先立指标，再做优化", sub: "DAoB 动态时延 · 分场景 mAP · 端到端时延预算" },
        { idx: "02", title: "端边协同与工程闭环", sub: "RK3588 / Jetson 量化剪枝 · RTSP 硬解调度 · Web 服务化" },
        { idx: "03", title: "有限信任下的系统设计", sub: "FESLM 突变检测 · 图结构反洗钱 · 多链 SPV 履约边界" }
      ],
      tlLegendLeft: "广东工业大学（本科绩点前 1%） 2023.09 – 2027.06",
      tlLegendRight: "香港中文大学（深圳）（硕士） 2027.09 – 2028.06",
      tlHint: "带下划虚线的节点支持悬停预览与点击跳转",
      sec01Eyebrow: "01 / SELECTED WORK",
      sec01Title: "从指标定义到端侧交付。",
      sec01Sub: "涵盖边缘视觉实习、IEEE TNSE 一作科研与券商图风控原型的完整工程链路。",
      sec02Eyebrow: "02 / RESEARCH & COOPERATION ATLAS",
      sec02Title: "大创课题与竞赛系统实践。",
      sec02Sub: "国家级大创主持设计与计算机设计大赛全栈实践，明确区分已完成设计与待验证工程边界。",
      sec03Eyebrow: "03 / PUBLICATIONS & HONORS",
      sec03Title: "学术论文、竞赛奖项与个人资质。",
      sec03Sub: "本科期间累计发表/录用论文及 9 项省级以上竞赛奖项，全部条目附准确编号与口径。",
      sec04Eyebrow: "04 / ABOUT & ROADMAP",
      sec04Title: "从科研与边缘部署，走向真实业务落地。",
      sec04Sub: "把实验里的“先确定衡量标准、再做对照验证”迁移到企业 AI 交付与 Agent 开发。",
      designChoiceLabel: "THE DESIGN CHOICE",
      readCaseStudy: "查看完整技术复盘 ↗",
      openSandboxTitle: "循证排障：夜间 INT8 mAP 从 0.83 骤降至 0.41 的定位实录",
      openSandboxDesc: "平均指标常常掩盖真实失效。点击下方 4 步排查路径，查看我在 RK3588 部署现场如何通过对照实验与逐层切分，把夜间故障从样本假设定位到红外伪 RGB 输入分布偏移。",
      footerEyebrow: "LET'S STAY IN TOUCH",
      footerHeadline: "好问题，是工程落地的起点。",
      footerBackTop: "回到顶部 ↑",
      footerNote: "作品集内所有项目指标、获奖编号与事实边界均严格依据个人实测记录与原始材料整理，不夸大或虚构未验证结果。",
      filterAll: "全部",
      filterAcademic: "学术与学业",
      filterCompetition: "竞赛荣誉",
      filterLeadership: "团队与资质"
    },
    en: {
      navWork: "Work",
      navAtlas: "Research Atlas",
      navHonors: "Papers & Honors",
      navAbout: "About",
      langBtn: "中文",
      resumeBtn: "Résumé",
      heroEyebrow: "OPEN TO INTERNSHIP · AI / FDE / AGENT DEV · SHENZHEN / GUANGZHOU",
      heroCardName: "Zhaojin Li · 李兆晋",
      heroCardPrimary: "M.S. '28 @ CUHK-Shenzhen · IEEE TNSE (SCI Q1) 1st Author",
      heroCardSecondary: "B.Eng. '27 @ GDUT (GPA Top 1% · Academic Star)",
      heroTitlePre: "Building reliable AI systems",
      heroTitleEm: "under real constraints.",
      heroLede: "Target Roles: AI Agent / Systems Engineer / FDE. GPA Top 1% IoT Eng. '27 at GDUT (GPA 93.2/100, Academic Star), incoming M.S. '28 at CUHK-Shenzhen, and 1st-author in IEEE TNSE (SCI Q1, IF=7.9). Active open-source contributor to ByteDance's OpenViking (44k Stars) and LoopX (6.9k Stars), with two AI Agent internships at CITIC Securities South China (Quant & AI Agent: LangGraph HITL, Graph-RAG, read-only NL2SQL) and Shanghai Jidianhu (AI Dev & Edge-Cloud Agent Console: RK3588/Jetson quantization + LangGraph governance). Available immediately for an 8+ month internship.",
      heroCtaPrimary: "Explore selected work →",
      heroCtaSecondary: "View 1-page résumé ↗",
      heroSchoolLine: "2027.09 – 2028.06 · M.S. '28 @ CUHK-Shenzhen (Admitted)",
      heroSpiritLine: "Available immediately (8+ mo) · Former National 1st-Class Sprinter · ENTJ",
      fig1Tag: "FIG. 01 · PROFILE & SNAPSHOT",
      fig1Caption: "Metric-first engineering · Edge quantization · Trust-aware graph routing",
      pillars: [
        { idx: "01", title: "Metrics before modeling", sub: "DAoB dynamic latency · Per-scene mAP · End-to-end SLA" },
        { idx: "02", title: "Edge-to-cloud execution", sub: "RK3588 / Jetson pruning · RTSP hardware decode · Full-stack serving" },
        { idx: "03", title: "Trust-aware system design", sub: "FESLM volatility detection · Graph AML · Multi-chain SPV contracts" }
      ],
      tlLegendLeft: "Guangdong Univ. of Tech. (GPA Top 1%) 2023.09 – 2027.06",
      tlLegendRight: "CUHK-Shenzhen (M.S.) 2027.09 – 2028.06",
      tlHint: "Dashed nodes support hover preview & click-to-jump",
      sec01Eyebrow: "01 / SELECTED WORK",
      sec01Title: "From metric formulation to edge delivery.",
      sec01Sub: "Production edge CV compression, first-author IEEE TNSE research, and securities AML graph prototyping.",
      sec02Eyebrow: "02 / RESEARCH & COOPERATION ATLAS",
      sec02Title: "National Innovation Projects & Competition Systems.",
      sec02Sub: "Student lead on Greater Bay Area cross-border AI research & full-stack competition systems, with explicit scope boundaries.",
      sec03Eyebrow: "03 / PUBLICATIONS & HONORS",
      sec03Title: "Publications, Competition Awards & Credentials.",
      sec03Sub: "Peer-reviewed journal/conference publications and 9 provincial+ competition honors with verified certificate IDs.",
      sec04Eyebrow: "04 / ABOUT & ROADMAP",
      sec04Title: "Bridging systems research and forward-deployed engineering.",
      sec04Sub: "Applying rigorous baseline calibration and metric-first thinking to enterprise AI delivery and agent applications.",
      designChoiceLabel: "THE DESIGN CHOICE",
      readCaseStudy: "Read full case study ↗",
      openSandboxTitle: "Investigative Trace: Debugging Nighttime INT8 mAP Collapse (0.83 → 0.41)",
      openSandboxDesc: "Aggregate averages hide field failures. Step through the 4 diagnostic experiments that traced an RK3588 nighttime failure to IR pseudo-RGB distribution shift in the first 3 backbone layers.",
      footerEyebrow: "LET'S STAY IN TOUCH",
      footerHeadline: "A good metric is a good start.",
      footerBackTop: "Back to top ↑",
      footerNote: "All metrics, certificate IDs, and scope boundaries strictly reflect documented experimental logs and project artifacts.",
      filterAll: "All",
      filterAcademic: "Academic",
      filterCompetition: "Competitions",
      filterLeadership: "Leadership & Certs"
    }
  },

  timelineNodes: [
    {
      date: "2023.09",
      titleZh: "入读广东工业大学",
      titleEn: "Enrolled at GDUT",
      subZh: "物联网工程 · GPA 93.2（绩点前 1%）",
      subEn: "IoT Eng. · GPA 93.2 (GPA Top 1%)",
      pos: 4,
      side: "top",
      inst: "gdut",
      big: true,
      target: "about",
      popTitleZh: "学业与专业基础",
      popTitleEn: "Academic Foundation",
      popDescZh: "GPA 93.2/100（4.32/5.00），绩点专业前 1%，获全校学业之星及香港中文大学（深圳）通信工程硕士申请制提前录取。",
      popDescEn: "GPA 93.2/100 (GPA Top 1%), Academic Star, admitted to CUHK-Shenzhen M.S. in Communication Engineering."
    },
    {
      date: "2024.12 – 2025.08",
      titleZh: "数模省一 & 统计建模省二",
      titleEn: "CUMCM 1st & Stat Modeling 2nd",
      subZh: "遗传算法 / ARIMA-LSTM 预测",
      subEn: "GA Optimization / ARIMA-LSTM",
      pos: 14,
      side: "bottom",
      inst: "gdut",
      big: false,
      target: "honors",
      popTitleZh: "数学建模省一 & 统计建模省二",
      popTitleEn: "Provincial Modeling Honors",
      popDescZh: "2024 高教社杯数学建模广东赛区一等奖（遗传算法鲁棒规划）；2025 统计建模广东赛区二等奖（ARIMA-LSTM 降雨与洪涝风险评估）。",
      popDescEn: "2024 CUMCM Guangdong 1st Prize & 2025 National Statistical Modeling Contest Guangdong 2nd Prize."
    },
    {
      date: "2025.07 – 至今",
      titleZh: "科创团队本科生负责人",
      titleEn: "Undergrad Research Team Lead",
      subZh: "统筹广东工业大学科创团队研发与竞赛",
      subEn: "Leading GDUT undergrad innovation team",
      pos: 25,
      side: "top",
      inst: "gdut",
      big: false,
      target: "about",
      popTitleZh: "学生创新创业团队管理",
      popTitleEn: "Team & Project Leadership",
      popDescZh: "统筹 AI 与区块链方向研发分工、国家级大创推进与多项高水平学科竞赛申报。",
      popDescEn: "Coordinating R&D tasks, national innovation grants, and competition submissions across AI & blockchain tracks."
    },
    {
      date: "2025.10",
      titleZh: "全国 3D 大赛 · 省一等奖",
      titleEn: "3D Design · 1st Prize",
      subZh: "龙鼎奖 · 失能老人康养机器人",
      subEn: "Care Robot for Disabled Elderly",
      pos: 36,
      side: "bottom",
      inst: "gdut",
      big: false,
      target: "honors",
      popTitleZh: "第 18 届全国三维数字化创新设计大赛",
      popTitleEn: "18th National 3D Digital Innovation Contest",
      popDescZh: "广东赛区一等奖（元宇宙·3D/XR·AI 方向），作品《失能老人康养机器人》。",
      popDescEn: "Guangdong Division 1st Prize in Metaverse / 3D / XR / AI track."
    },
    {
      date: "2026.01 – 2026.03",
      titleZh: "上海极点狐 · AI 应用开发",
      titleEn: "Jidianhu · AI App Engineer",
      subZh: "端云协同 + RK3588/Jetson 部署",
      subEn: "Edge-Cloud + 8.5ms Jetson",
      pos: 46,
      side: "top",
      inst: "gdut",
      big: true,
      target: "work-edge",
      popTitleZh: "工地安全检测边缘轻量化与双平台部署",
      popTitleEn: "Edge Model Compression & Dual-Platform Deployment",
      popDescZh: "定位红外夜视伪 RGB 偏移将夜间 mAP 从 0.41 恢复至 0.81；Jetson 端 30% 剪枝+混合精度实现 8.5ms / 10 路并发。",
      popDescEn: "Recovered nighttime INT8 mAP from 0.41 to 0.81 via IR calibration + FP16 first-3 layers; 8.5ms / 10 streams on Jetson."
    },
    {
      date: "2026.05 – 2026.06",
      titleZh: "蓝桥杯 & 米兰设计周",
      titleEn: "Design & Engineering Awards",
      subZh: "视觉设计与工程创新省二等奖",
      subEn: "Lanqiao Cup & Milan Design Week",
      pos: 56,
      side: "bottom",
      inst: "gdut",
      big: false,
      target: "honors",
      popTitleZh: "多学科竞赛省赛二等奖",
      popTitleEn: "Provincial Competition Awards",
      popDescZh: "第十七届蓝桥杯省二等奖（阳明心学录视觉海报）、2026 米兰设计周省二等奖（智慧叉车工程设计）。",
      popDescEn: "2nd Prizes in 17th Lanqiao Cup (Visual Design) & 2026 Milan Design Week (Smart Forklift)."
    },
    {
      date: "2026.06 – 2026.07",
      titleZh: "中信证券华南 · 量化实习",
      titleEn: "CITIC Sec. · Quant Intern",
      subZh: "图方法可疑交易识别原型",
      subEn: "Graph AML & Trust Propagation",
      pos: 66,
      side: "top",
      inst: "gdut",
      big: true,
      target: "work-aml",
      popTitleZh: "营业部可疑交易识别研究原型",
      popTitleEn: "Suspicious Transaction Graph Prototype",
      popDescZh: "69 账户 117 有向边建模，五类洗钱结构检测 + 60 天半衰期信任传播，14/14 核心命中，6.1× 风险区分度。",
      popDescEn: "Directed flow graph (69 nodes, 117 edges), 5 structural detectors, 60-day decay propagation, 6.1x risk separation."
    },
    {
      date: "2026.07",
      titleZh: "ISCC 2026 国赛三等奖",
      titleEn: "ISCC 2026 Nat'l 3rd",
      subZh: "全国信息安全与对抗总决赛",
      subEn: "InfoSec & Adversarial Contest",
      pos: 74,
      side: "bottom",
      inst: "gdut",
      big: false,
      target: "honors",
      popTitleZh: "第 23 届 ISCC 总决赛国家级三等奖",
      popTitleEn: "23rd ISCC National Finals 3rd Prize",
      popDescZh: "中国兵工学会 & 北京理工大学主办，全国总决赛三等奖（证书编号 NO.ISCC-USC-XSTZ-NF-2026-3-32J）。",
      popDescEn: "National 3rd Prize in Information Security and Adversarial Technology Competition."
    },
    {
      date: "2025.06 – 2026.07",
      titleZh: "IEEE TNSE 第一作者",
      titleEn: "IEEE TNSE 1st Author",
      subZh: "SCI 一区 · 显存 -84.8% / 时延 -36%",
      subEn: "SCI Q1 · -84.8% Mem / -36% Latency",
      pos: 81,
      side: "top",
      inst: "gdut",
      big: true,
      target: "work-tnse",
      popTitleZh: "IEEE TNSE Vol. 13 (2026) 第一作者",
      popTitleEn: "IEEE TNSE Vol. 13 (2026) First Author",
      popDescZh: "提出 DAoB 动态时延、FESLM 四元主观逻辑与 GAT-ES2 量化图注意力强化学习路径优化，18 种配置全部最优。",
      popDescEn: "Proposed DAoB, FESLM, and GAT-ES2 for IoA block propagation. Lowest DAoB across all 18 configs, >95% attack detection."
    },
    {
      date: "2026.10 – 至今",
      titleZh: "字节开源双项目贡献",
      titleEn: "OpenViking & LoopX PRs",
      subZh: "44k★ & 6.9k★ · 含已 Merged 主干 PR",
      subEn: "44k★ & 6.9k★ · Merged into main",
      pos: 89,
      side: "bottom",
      inst: "gdut",
      big: true,
      target: "work-openviking",
      popTitleZh: "字节跳动 OpenViking & LoopX 开源贡献",
      popTitleEn: "ByteDance OpenViking & LoopX Open-Source PRs",
      popDescZh: "LoopX（6.9k★）PR #12013 已正式 Merged 合入主干（0e28d0d）并跟进 v5 迁移 PR #12275，另有 M0-M3 评测基准与 DSH 等待契约；OpenViking（44k★）提交异步并发退避、DeepSeek 协议修复与脱敏 Trace。",
      popDescEn: "LoopX (6.9k★) PR #12013 officially Merged into main (0e28d0d) + v5 follow-up PR #12275, M0-M3 eval & TS wait ownership; OpenViking (44k★) concurrency, DeepSeek protocol & OTLP redaction."
    },
    {
      date: "2027.09 – 2028.06",
      titleZh: "入读香港中文大学（深圳）· 硕士",
      titleEn: "CUHK-Shenzhen M.S.",
      subZh: "通信工程 · 深耕 AI 工程落地",
      subEn: "Communication Eng. · AI Systems",
      pos: 96,
      side: "top",
      inst: "cuhk",
      big: true,
      target: "about",
      popTitleZh: "香港中文大学（深圳）硕士阶段规划",
      popTitleEn: "Graduate Stage at CUHK-Shenzhen",
      popDescZh: "2027 年 9 月入学，依托大湾区产业与实习生态，主攻 AI 应用开发、FDE 与端云智能系统交付。",
      popDescEn: "Enrolling Sept 2027; combining communication/network systems training with Shenzhen AI engineering internships."
    }
  ],

  selectedWork: [
    {
      id: "work-tnse",
      tagZh: "IEEE TNSE 2026 (SCI 一区) · 第一作者 · VOL. 13, PP. 11853–11868",
      tagEn: "IEEE TNSE 2026 (SCI Q1) · FIRST AUTHOR · VOL. 13, PP. 11853–11868",
      titleZh: "智能体互联网的可信区块传播优化（DAoB · FESLM · GAT-ES2）",
      titleEn: "Reliable Block Propagation Optimization in Blockchain-Enabled Internet of Agents",
      summaryZh: "针对智能体互联网（IoA）中区块大小随 Agent 交易动态变化、策略性作恶难以被传统平均声誉及时识别、以及标准 GAT 显存随节点平方爆炸三大痛点，构建从动态指标、四元主观逻辑信任到量化图注意力强化学习的闭环框架。",
      summaryEn: "Proposed a closed-loop optimization framework for public blockchain-enabled IoA: Dynamic Age of Block (DAoB) metric, Four-Element Subjective Logic Model (FESLM) with O(1) volatility tracking, and Enhanced SageAttention2-GNN (GAT-ES2) for sequential RL routing.",
      choiceZh: "先用 DAoB 修对优化目标、FESLM 接入图节点约束，最后将 SageAttention2 从并行推理改造为支持 visited-node mask 的序列决策模型；选择 INT8 Q/K + FP32 logits 而非 INT4，保住路径质量与 RL 收敛。",
      choiceEn: "Formulate DAoB first so the objective reflects metadata inflation, decouple behavioral volatility ν in FESLM to block on-off/whitewashing relays, then adapt SageAttention2 with visited-node masks, INT8 Q/K, and FP32 logits for stable sequential RL.",
      kpis: [
        { val: "−84.8%", labelZh: "显存占用（200 节点 128 维：6936 → 1056 MiB）", labelEn: "GPU Memory Reduction (6936 → 1056 MiB)" },
        { val: "−36% / >95%", labelZh: "低带宽时延降幅（vs Gossip）/ 三类攻击检测率", labelEn: "Avg. Latency Drop (vs Gossip) / Attack Detection" }
      ],
      diagramType: "tnse",
      shots: [
        "assets/tnse-fig-arch.jpg",
        "assets/tnse-fig-gates2.jpg",
        "assets/tnse-fig-perf.jpg",
        "assets/tnse-fig-reputation.jpg",
        "assets/tnse-fig-routes.jpg"
      ],
      shotCaptionsZh: [
        "Fig. 1 · IoA 区块传播与 FESLM 信任闭环系统架构",
        "Fig. 2 · GAT-ES2 量化图注意力序列强化学习 8 步流水线",
        "Fig. 6 · FESLM 在三类攻击下的检测率三维对比 (>95%)",
        "Fig. 5 · 能力夸大 / On-off / 洗白攻击下的声誉收敛曲线",
        "Fig. 7 · N=65 / 101 / 150 / 200 节点区块传播最优路径拓扑"
      ],
      shotCaptionsEn: [
        "Fig. 1 · IoA Block Propagation & FESLM Closed-Loop Architecture",
        "Fig. 2 · GAT-ES2 Quantized Sparse Attention 8-Step RL Pipeline",
        "Fig. 6 · FESLM Attack Detection Rate Comparison (>95%)",
        "Fig. 5 · Agent Reputation Curves under 3 Attack Models",
        "Fig. 7 · Optimal Propagation Routes for N=65/101/150/200"
      ],
      caseStudy: {
        oneLinerZh: "为了让区块链智能体互联网在动态交易负载下兼顾区块传播速度、矿工信任与模型部署成本，我设计并实现了 DAoB 动态时延指标、FESLM 信任模型和 GAT-ES2 路径优化方法，论文以第一作者被 IEEE TNSE 录用发表（DOI: 10.1109/TNSE.2026.3731984）。",
        oneLinerEn: "Designed DAoB, FESLM, and GAT-ES2 to jointly optimize block propagation latency, miner trustworthiness, and GPU memory efficiency in IoA. Published as first author in IEEE TNSE, Vol. 13, 2026.",
        backgroundZh: "IoA 中跨组织 Agent 通过 A2A 协议协作并将声誉与交互上链。传播越慢，欺诈发生到全网识别的窗口越长。现有研究将传播与信任割裂：AoB 假定固定块大小，忽略了携带能力声明的 Agent 交易（体积为普通交易的 γ=6 倍）；传统主观逻辑依赖长期累计，容易被先做好事再作恶（On-off）或重置数字资产卡身份（Whitewashing）稀释。",
        backgroundEn: "In A2A-driven IoA, slow block propagation widens the fraud window. Prior work assumes fixed block sizes (ignoring γ=6× metadata-heavy agent transactions) and uses cumulative trust models vulnerable to capability exaggeration, on-off attacks, and identity whitewashing.",
        challengeZh: "1）如何量化动态负载下的传播新鲜度与反欺诈实时硬约束；2）如何在 O(1) 单笔更新开销下立即捕捉近期行为突变与洗白；3）标准 GAT 显存呈 O(N²) 增长，而 SageAttention2 原生面向并行前向推理，不支持自回归逐跳解码的 visited-node mask，直接用于 RL 易数值溢出或梯度爆炸。",
        challengeEn: "1) Modeling heterogeneous payload delays; 2) Detecting sudden behavioral shifts without historical dilution; 3) Standard GAT scales O(N²) in memory, whereas SageAttention2 lacks arbitrary/visited-node masking and overflows when logits are divided by softmax temperatures in RL.",
        storylineZh: [
          "DAoB 动态时延建模：B_block(ρ) = B_header + n_total·S_normal·[1+(γ−1)ρ]，结合香农信道容量、中断重传 1/(1−P_out) 与 M/M/1 排队推导端到端 Θ_i(ρ) 及欺诈窗口 W_fraud(ρ)，确立 T_adapt < W_fraud(ρ) 硬约束。",
          "FESLM 四元信任模型：构建四元意见 (τ, φ, μ, ν)，定义能力欺骗因子 δ = |κ^Claim − κ^True|/κ^Claim，使用 Welford 在线算法以 O(1) 复杂度维护滑窗标准差 σ_δ，并融合 DAC 修改频率 f^Modify 与均欺骗度惩罚，合成声誉 R = (τ+χμ)(1−ν)(1−μ) 过滤矿工子图 G_valid。",
          "GAT-ES2 序列强化学习架构：3 层编码器用 INT8 Q/K + FP16/FP8 PV 替换全矩阵注意力，每层显存由 O(N²) 降至 O(N'd)；自回归指针解码器扩展 kernel 接收 visited-node mask，全程保留 FP32 logits（tanh clipping + NaN/Inf 防护 + 全屏蔽 fallback），配合 Stage/Resample/Adaptive 三路动态温度调度与 Rollout baseline 策略梯度稳定收敛。"
        ],
        storylineEn: [
          "DAoB: Models block inflation Φ(ρ)=1+(γ−1)ρ into Shannon transmission, retransmission, and M/M/1 queueing delay, turning fraud window W_fraud(ρ) into a hard adaptation-time constraint.",
          "FESLM: Decouples behavioral volatility ν from belief space (τ, φ, μ) via Welford's O(1) sliding-window std dev of capability deception δ plus DAC identity-modification frequency, filtering untrusted miners from G_valid.",
          "GAT-ES2: Replaces O(N²) encoder attention with O(N'd) tiled INT8 Q/K SageAttention2 kernels; equips the pointer decoder with visited-node masks, FP32 logits + tanh clipping + NaN/Inf/all-masked fallbacks, and a 3-signal dynamic temperature scheduler with rollout baseline RL."
        ],
        tables: [
          {
            captionZh: "表 1：RTX 3080Ti (12288 MiB) 上 18 种配置 DAoB(s) 与显存核心对比（节选论文 Table IV & Fig. 3）",
            captionEn: "Table 1: Selected Benchmark Results on RTX 3080Ti (Paper Table IV & Fig. 3)",
            headers: ["指标维度 / Dimension", "GAT-ES2 (Ours)", "对比基线 / Baselines", "结论 / Gain"],
            rows: [
              ["200 节点 128 维显存", "1056 MiB", "GAT: 6936 / GAT-F2: 3864 / GAT-F1: OOM", "显存降低 84.8% (vs GAT)"],
              ["200 节点 W=100kHz DAoB", "422.7 s", "Gossip: 651.3s / GAT-S2: 457.1s / Greedy: 432.1s", "较 Gossip -35.1%, 较未适配 GAT-S2 少 34.4s"],
              ["101 节点 W=100kHz DAoB", "221.4 s", "Gossip: 373.4s / GAT: 梯度爆炸 / GAT-F2: 276.9s", "较 Gossip -40.7%, 大规模稳定收敛"],
              ["65 节点 W=100kHz DAoB", "146.7 s", "Gossip: 214.4s / GAT: 204.0s / Greedy: 156.7s", "较 Gossip -31.6%, 18 种配置均最低"],
              ["三类攻击检测率 & 延迟", ">95% | On-off <2 tx", "Traditional Logic / TSL / BRS / EigenTrust", "洗白重置后约 1 笔交易重新识别"]
            ]
          }
        ],
        boundaryZh: "事实边界：本研究为基于 PyTorch 2.0.1 + DGL 1.0.2 的随机几何图仿真研究（65/101/150/200 节点）；相对同条件 Greedy 的优势约为 2.2%，表明简单启发式在小规模弱约束下已较有效，本方案核心优势在于大规模、强信任约束及防梯度爆炸场景。"
        ,
        boundaryEn: "Scope & Fact Boundary: Evaluated in simulation (PyTorch 2.0.1, DGL 1.0.2, random geometric graphs up to 200 nodes). Outperforms Greedy by ~2.2% under identical valid subgraphs while eliminating quadratic memory bottlenecks and gradient explosion."
      }
    },
    {
      id: "work-openviking",
      tagZh: "开源贡献者 · 字节跳动 VOLCENGINE/OPENVIKING · 2026.10 – 至今",
      tagEn: "OPEN-SOURCE CONTRIBUTOR · BYTEDANCE VOLCENGINE/OPENVIKING · OCT 2026 – PRESENT",
      badges: [
        { kind: "org", textZh: "字节跳动火山引擎开源", textEn: "ByteDance Volcengine" },
        { kind: "star", textZh: "★ 44k Stars · 3.8k Forks", textEn: "★ 44k Stars · 3.8k Forks" },
        { kind: "pr", textZh: "3 项核心 PR", textEn: "3 Core PRs" }
      ],
      titleZh: "volcengine/OpenViking（字节跳动 · 44k★）：Agent 上下文数据库核心贡献",
      titleEn: "volcengine/OpenViking (ByteDance · 44k★): Agent Context Database PRs",
      summaryZh: "针对字节跳动开源 44k Stars AI Agent 上下文数据库提交 3 项核心 PR（均为 Open 审核中）：覆盖 11 路异步队列并发调度与 CPU 治理（空载轮询降 10 倍）、DeepSeek 思考模式多轮工具调用协议修复（15/15 通过）以及 OTLP 与 Langfuse 双端无内容脱敏 Trace（3/3 单测 + ruff 零告警）。",
      summaryEn: "Contributed 3 core Open PRs to ByteDance's 44k-star Agent context database: event-driven wakeup & bounded idle backoff for 11 async queues (10x less idle polling), DeepSeek reasoning_content preservation across multi-agent tool rounds (15/15 tests), and content-free OTLP/Langfuse redaction traces (3/3 tests + ruff clean).",
      choiceZh: "坚持最小侵入与向后兼容：用中间件跨线程唤醒消除 55 Hz 空转轮询同时保留跨进程兜底；脱敏模式采用字段白名单而非黑名单。",
      choiceEn: "Minimal intrusion & backward compatibility: non-invasive queue wakeup middleware keeps cross-process fallback intact, and OTLP redaction uses strict allow-listing.",
      kpis: [
        { val: "★ 44k", labelZh: "字节跳动开源背书 · 3.8k Forks", labelEn: "ByteDance OSS · 3.8k Forks" },
        { val: "10× ↓", labelZh: "PR #9676 轮询直降（#9660 15/15 · #9690 3/3）", labelEn: "PR #9676 Polling Drop (15/15 · 3/3)" }
      ],
      diagramType: "agent",
      videoUrl: "assets/openviking-demo.mp4",
      videoPoster: "assets/openviking-demo-poster.webp",
      videoFormatZh: "MP4 高清",
      videoFormatEn: "MP4 HD",
      videoLabelZh: "播放官方工作区实机演示（动态录屏）",
      videoLabelEn: "Play Official Studio Walkthrough",
      videoSubZh: "volcengine/OpenViking · ★ 44k Stars · 站内高清弹窗播放",
      videoSubEn: "volcengine/OpenViking · ★ 44k Stars · Inline HD viewer",
      repoUrl: "https://github.com/volcengine/OpenViking",
      shots: [
        "assets/openviking-studio.png",
        "assets/openviking-dolphinbench.svg",
        "assets/openviking-studio-dark.png"
      ],
      shotCaptionsZh: [
        "OpenViking Studio 官方可视化文件系统（viking:// 统一管理知识、记忆与技能）",
        "OpenViking 官方 DolphinBench 评测对比（475/600 = 79.2%，中位耗时 33.6s）",
        "OpenViking Studio 深色模式界面（支持多端上下文浏览与编辑）"
      ],
      shotCaptionsEn: [
        "OpenViking Studio Filesystem (viking:// unifying knowledge, memory & skills)",
        "Official DolphinBench Benchmark (475/600 = 79.2%, median 33.6s)",
        "OpenViking Studio Dark Mode Interface"
      ],
      caseStudy: {
        oneLinerZh: "为字节跳动开源 Agent 上下文数据库 OpenViking（44k Stars）贡献异步队列并发调度、思考模型协议修复与多租户安全 Trace 三项核心 PR。",
        oneLinerEn: "Core Open PRs for OpenViking (44k Stars): async queue concurrency, DeepSeek tool-call protocol fix, and content-free OTLP/Langfuse tracing.",
        backgroundZh: "OpenViking 将 Agent 的知识 RAG、记忆与技能统一组织在 viking:// 虚拟文件系统中（Python/TypeScript/Rust，AGPL-3.0）。我在日常源码剖析中定位了空载 CPU 占用过高、兼容网关丢失思维链字段和多租户 Trace 泄露语料隐私三个真实痛点。",
        backgroundEn: "OpenViking unifies Agent knowledge RAG, memory, and skills in a virtual filesystem. Contributed targeted fixes for idle CPU burn, gateway reasoning_content loss, and multi-tenant trace privacy.",
        challengeZh: "1）11 路后台队列以 0.2s 间隔持续 55 Hz 轮询，消耗 ARM64 32%–48% 单核 CPU；2）DeepSeek 思考模式在多轮工具调用中因字段丢失引发 HTTP 400；3）默认导出全量 Trace 会泄露 Prompt 与语料。",
        challengeEn: "1) 55 Hz polling burned 32–48% ARM64 CPU; 2) Missing reasoning_content caused HTTP 400 in multi-turn tool rounds; 3) Full trace export leaked tenant prompts.",
        storylineZh: [
          "PR #9676：设计无侵入中间件拦截入队事件，统一线程事件与异步事件循环跨线程唤醒，配合 0.2s–2.0s 有界指数退避，空载轮询直降 10 倍，并发回归 5/5 全通。",
          "PR #9660：打通提供商路由归类、响应扩展字段解析与多智能体工具轮上下文透传，在非思考模型零改动下根治 HTTP 400，15/15 回归通过。",
          "PR #9690：在 OTLP 服务端与 Langfuse 客户端双端新增默认向后兼容的无内容脱敏模式，保留耗时、状态码、Token 用量与成功状态，3/3 单测且静态检查零告警。"
        ],
        storylineEn: [
          "PR #9676: Event-driven wakeup middleware + 0.2s–2.0s bounded idle backoff (10x idle polling reduction, 5/5 tests).",
          "PR #9660: End-to-end reasoning_content propagation across routing, parsing & subagent tool rounds (15/15 tests).",
          "PR #9690: Allow-listed content-free trace mode for OTLP & Langfuse (3/3 tests + ruff clean)."
        ]
      }
    },
    {
      id: "work-loopx",
      tagZh: "开源贡献者 · 字节跳动员工维护 LOOPX-PROJECT/LOOPX · 2026.10 – 至今",
      tagEn: "OPEN-SOURCE CONTRIBUTOR · LOOPX-PROJECT/LOOPX · OCT 2026 – PRESENT",
      badges: [
        { kind: "org", textZh: "字节跳动员工维护", textEn: "ByteDance Engineer Maintained" },
        { kind: "star", textZh: "★ 6.9k Stars · 658 Forks", textEn: "★ 6.9k Stars · 658 Forks" },
        { kind: "pr", textZh: "PR #12013 已 Merged 合入主干 · 4 项 PR", textEn: "PR #12013 Merged · 4 PRs" }
      ],
      titleZh: "loopx-project/loopx（字节跳动员工维护 · 6.9k★）：Agent Harness 控制面核心贡献",
      titleEn: "loopx-project/loopx (6.9k★): 24/7 Agent Harness Control Plane PRs",
      summaryZh: "按仓库 RFC 与协议规范独立贡献 4 项架构级 PR：其中 turn_memory_provider_v1 仅召回语义记忆扩展 PR #12013 已由核心维护者正式 Merged 合入 main 主干（0e28d0d，+1,014 行），并与 Supermemory 官方团队协作跟进提交 v5 命名空间路由迁移 PR #12275（10/10 pytest）；另含 M0–M3 离线评测基准 PR #12011（13/13 pytest）及 TypeScript 版 DSH 后台任务等待所有权契约 PR #12014（10/10 vitest）。",
      summaryEn: "Contributed 4 architecture-level PRs: Phase 1 recall-only semantic memory adapter PR #12013 officially Merged into main (0e28d0d, +1,014 lines), plus Supermemory v5 namespace migration follow-up PR #12275 coordinated with @huangruiteng & Supermemory's team (10/10 pytest), offline M0–M3 eval harness PR #12011 (13/13 pytest), and TypeScript DSH wait ownership PR #12014 (10/10 vitest).",
      choiceZh: "所有边界严守 fail-closed 与单测锁死：A4 评测真实编译执行干净分支回放代码、多语言 token 使用 UTF-8 字节上界、v5 命名空间路由严格抑制 isLatest=False 遗忘记忆。",
      choiceEn: "Fail-closed boundaries backed by regression tests: A4 executes replayed candidate code, CJK token budgeting uses UTF-8 byte upper bounds, and v5 namespace search suppresses isLatest=False memories.",
      kpis: [
        { val: "Merged ✓", labelZh: "PR #12013 已合入主干 (0e28d0d) · ★ 6.9k", labelEn: "PR #12013 Merged to main · ★ 6.9k" },
        { val: "36/36 全通", labelZh: "#12275 10/10 · #12011 14/14 · #12014 12/12", labelEn: "Pytest & Vitest Suites All Green" }
      ],
      diagramType: "agent",
      videoUrl: "assets/loopx-dsh-demo.mp4",
      videoPoster: "assets/loopx-dsh-poster.webp",
      videoFormatZh: "MP4 高清",
      videoFormatEn: "MP4 HD",
      videoLabelZh: "播放 LoopX × DSH 后台任务控制面演示视频",
      videoLabelEn: "Play LoopX × DSH Control Plane Demo",
      videoSubZh: "loopx-project/loopx · ★ 6.9k Stars · 站内原生播放",
      videoSubEn: "loopx-project/loopx · ★ 6.9k Stars · Inline HTML5 player",
      secondaryVideoUrl: "assets/loopx-dashboard-demo.mp4",
      secondaryVideoPoster: "assets/loopx-dashboard-poster.webp",
      secondaryVideoFormatZh: "MP4 看板",
      secondaryVideoFormatEn: "MP4 UI",
      secondaryVideoLabelZh: "播放 LoopX 官方控制台看板演示",
      secondaryVideoLabelEn: "Play LoopX Dashboard Walkthrough",
      secondaryVideoSubZh: "Goal / Todo / 租约状态迁移全流程录屏",
      secondaryVideoSubEn: "Full Goal / Todo / Lease state transition recording",
      repoUrl: "https://github.com/loopx-project/loopx",
      shots: [
        "assets/loopx-workbench.webp",
        "assets/loopx-harness-arch.svg",
        "assets/loopx-control-plane.svg"
      ],
      shotCaptionsZh: [
        "LoopX 2.0 官方长程研究工作台（Workbench 实机预览）",
        "LoopX 官方架构图：与具体 Harness 解耦的 24/7 控制面",
        "LoopX 官方受控状态迁移看板（Goal / Todo / 租约 / 审批门控）"
      ],
      shotCaptionsEn: [
        "LoopX 2.0 Official Research Workbench Hero",
        "Official Architecture: Harness-Neutral 24/7 Agent Control Plane",
        "Official Governed State-Transition Control Plane Board"
      ],
      caseStudy: {
        oneLinerZh: "为 24/7 常驻 Agent 控制面 LoopX（6.9k Stars）贡献 4 项架构 PR，其中语义记忆扩展 PR #12013 已正式 Merged 合入 main 主干（0e28d0d），并与上游 Supermemory 团队协作提交 v5 迁移 PR #12275。",
        oneLinerEn: "4 architecture PRs for LoopX (6.9k Stars), including PR #12013 officially Merged into main (0e28d0d) and Supermemory v5 follow-up PR #12275.",
        backgroundZh: "LoopX 是与具体运行时解耦的开源 Agent 控制面（Python / TypeScript，Apache-2.0），支持 Codex、Claude Code 与 DeepSeek Harness。围绕跨目标记忆隔离、评测可信度与长耗时后台任务空转烧配额三大问题提交 PR 并跟进多轮 Review 与上游生态协同。",
        backgroundEn: "LoopX is a harness-agnostic 24/7 Agent control plane. Contributed 4 PRs targeting scope-isolated memory recall (Merged), v5 API migration, eval integrity, and background-job wait ownership.",
        challengeZh: "1）受限宿主子进程无全局 API Key 环境变量、中文 token 不能用字符除以三低估，且需跟进上游 Supermemory v5 单命名空间路由升级；2）A4 交接需真实执行回放代码且缺失账单不可压低均值；3）跨会话取消/失败通知不得误释放原会话等待。",
        challengeEn: "1) Restricted subprocesses lack API key env vars, len/3 undercounts CJK tokens, and Supermemory v3 sunsets in favor of v5 namespaces; 2) A4 must execute replayed code; 3) Cross-session failure events must not clear the owning session's wait.",
        storylineZh: [
          "PR #12013（已 Merged 合入主干 0e28d0d，+1,014 行）& 跟进 PR #12275：严格对齐 5 字段 turn_memory_provider_v1（≤5 条 / ≤4096 字节），UTF-8 字节上界防多语言超预算，私有目录凭据与安全降级；随后与核心维护者 @huangruiteng 及 Supermemory 官方团队 @heymuskann 协作升级至 v5 POST /ns/{namespace}/search 路由与 isLatest=False 遗忘抑制，10/10 pytest 通过。",
          "PR #12011（最新 0581f6a）：零依赖 M0–M3 评测套件，A4 真实编译执行回放代码并校验原样/空补丁对照，拒绝脏工作区 ID 复用防补丁泄漏，按 (finding_id, commit_id) 对齐 RSI 采纳计数，14/14 pytest 通过。",
          "PR #12014（最新 dcdff26）：TypeScript 实现四元组等待注册表并带单调 generation 代际校验接入 LoopXContinuationDriver，防同会话复用 jobId 时旧通知误唤醒，Linux/Windows 双端打包与 Vitest 12/12 通过。"
        ],
        storylineEn: [
          "PR #12013 (Merged into main at 0e28d0d, +1,014 lines) & PR #12275: 5-field turn_memory_provider_v1 adapter with UTF-8 byte bound & private auth, upgraded with Supermemory's team to v5 POST /ns/{namespace}/search & isLatest=False suppression (10/10 pytest).",
          "PR #12011 (3c5cd52): Zero-dep M0–M3 harness with real A4 replay, strict duplicate/budget/RSI matching (13/13 pytest).",
          "PR #12014 (7b29b06): TypeScript 4-tuple wait registry wired into LoopXContinuationDriver with session-scoped settleJob and pause-time settlement (10/10 vitest)."
        ]
      }
    },
    {
      id: "work-edge",
      tagZh: "AI 应用开发工程师 · 上海极点狐网络科技 · 2026.01 – 2026.03",
      tagEn: "AIoT & FDE INTERNSHIP · JIDIANHU TECH · JAN – MAR 2026",
      titleZh: "EdgeVision FDE Copilot：端侧模型轻量化与 LangGraph 端云协同治理台",
      titleEn: "EdgeVision FDE Copilot: Edge Quantization & LangGraph Edge-Cloud FDE Console",
      summaryZh: "围绕 RK3588 / Jetson Orin Nano 多路工地安全检测落地，完成 30% L1 剪枝（22ms→8.5ms / 10路）、红外夜视偏移修复（0.41→0.81），并进一步升级为 EdgeVision FDE Copilot：集成 LangGraph 5 节点 HITL OTA 灰度审批、端云协同路由（94.5% 本地带宽节省）、部署手册 RAG 与集群只读 NL2SQL。",
      summaryEn: "Compressed and deployed YOLO detectors to RK3588 & Jetson Orin Nano (22ms→8.5ms, 10 streams; IR night mAP 0.41→0.81), and built EdgeVision FDE Copilot: 5-node LangGraph HITL OTA gate, edge-cloud cost/privacy routing (94.5% bandwidth saved), Runbook RAG & Fleet NL2SQL.",
      choiceZh: "先用 500 张分场景校准集与逐层回退定位红外伪 RGB 偏移（前三层 FP16 恢复至 0.81），再用 LangGraph SqliteSaver + HITL 门控保障 OTA 灰度下发零回归，实现端侧极致推理与云端协同兜底。",
      choiceEn: "Isolate IR pseudo-RGB shift to the first 3 backbone layers (FP16 restores night mAP to 0.81), then wrap fleet rollout in a LangGraph SqliteSaver + HITL OTA gate with 94.5% local edge-cloud bandwidth savings.",
      kpis: [
        { val: "22ms → 8.5ms", labelZh: "Jetson Orin Nano 10路并发（94.5% 带宽节省）", labelEn: "Jetson 10-Stream Latency (94.5% BW Saved)" },
        { val: "0.41 → 0.81", labelZh: "RK3588 夜间 INT8 修复 + LangGraph HITL OTA", labelEn: "Nighttime mAP Recovery + LangGraph HITL OTA" }
      ],
      diagramType: "edge",
      demoUrl: "demos/edge-vision/",
      repoUrl: "https://github.com/maokong-nb/edge-vision-fde-copilot",
      shots: [
        "assets/edge-fde-main.png",
        "assets/edge-fde-hitl.png"
      ],
      shotCaptionsZh: [
        "EdgeVision FDE Copilot 商业工作台：剪枝/红外实时仿真 + 集群遥测 + LangGraph OTA + NL2SQL",
        "LangGraph 5 节点诊断在 hitl_ota_gate 挂起：4 步消融证据 + 端云路由权衡"
      ],
      shotCaptionsEn: [
        "EdgeVision FDE Copilot Console: Pruning/IR Sim + Fleet Telemetry + LangGraph OTA + NL2SQL",
        "5-Node LangGraph Diagnosis Paused at hitl_ota_gate with 4-Step Ablation & Edge-Cloud Routing"
      ],
      caseStudy: {
        oneLinerZh: "为了让公司已训练的工地安全帽与反光衣检测模型在边缘盒子上兼顾精度和多路实时性，我完成了场景化校准、量化／剪枝／蒸馏对比和 RK3588、Jetson Orin Nano 双平台部署，最终使 RK3588 端以 28ms 单帧推理支撑 4 路 1080p 检测（CPU < 60%），Jetson 端最终组合方案由 22ms 降至 8.5ms、支撑 10 路并发。",
        oneLinerEn: "Compressed and deployed pre-trained construction safety YOLO detectors to RK3588 (28ms, 4×1080p streams, CPU < 60%) and Jetson Orin Nano (22ms → 8.5ms, 10 concurrent streams), recovering nighttime INT8 mAP from 0.41 to 0.81.",
        backgroundZh: "工地需要持续检查安全帽与反光衣佩戴，但多路 1080p 视频流上传云端受限于带宽与告警时延，因此推理需下沉至现场边缘盒子。公司已积累约 8,000 张标注图片并训练好基础 .pt 模型，我的核心职责集中于训练后轻量化、双端引擎转换（.pt → ONNX → .rknn / TensorRT）、分场景评估及多路视频调度。",
        backgroundEn: "Uploading multi-channel 1080p site feeds to the cloud incurs prohibitive bandwidth and alert latency. Starting from ~8,000 company-labeled images and base .pt weights, my internship focused on post-training compression, RKNN/TensorRT conversion, per-scene evaluation, and multi-stream RTSP scheduling.",
        challengeZh: "1）异构硬件约束不同：RK3588 依赖 INT8 NPU，Jetson Orin Nano 需兼顾 TensorRT 混合精度与计算量削减；2）平均 mAP 掩盖现场失效：白天正常不代表红外夜视、逆光、小目标可用；3）推理加速 ≠ 系统加速：多路视频若逐帧排队会因旧帧积压产生告警延迟。",
        challengeEn: "1) Divergent hardware bottlenecks between RK3588 (INT8 NPU) and Jetson (TensorRT FP16/INT8 + FLOPs reduction); 2) Aggregate mAP hiding severe nighttime/backlight degradation; 3) Queue buildup in 25fps multi-stream ingestion turning into alert lag.",
        storylineZh: [
          "双平台转换：RK3588 使用 RKNN-Toolkit2（权重 per-channel、激活 per-tensor INT8），Jetson 使用 TensorRT 保留逐层混合精度空间。",
          "场景化校准：独立抽取 500 张无标注工地帧（日间晴天~200、夜间~120、逆光~80、雨天/阴天~60、远距离小目标~40），刻意提升敏感场景占比。",
          "红外夜视排障：夜间 mAP 由 0.83 跌至 0.41 → 增夜图至 40% 仅回升至 0.43 → 测 FP32 为 0.82 → 逐层切 FP16 定位到 backbone 前三层 → 发现低照度下红外伪 RGB 偏移，单列 30% 红外校准集 + 前三层保留 FP16，夜间 mAP 恢复至 0.81。",
          "结构化剪枝与蒸馏对照：按 L1 范数扫描 10%–50% 剪枝（微调 20 epoch，lr 0.01→0.001 cosine），30% 剪枝为甜点（mAP 0.855，延迟 -22%）；完成 YOLOv8m→v8s 蒸馏 baseline（0.84→0.87），因不改计算量仅作精度对照。",
          "多路 RTSP 调度：每路独立线程拉流 + FFmpeg 硬解码 + 仅保留最新帧的覆盖队列，按 3–5 fps 抽帧推理，RK3588 4 路并发 CPU < 60%。"
        ],
        storylineEn: [
          "Dual-engine conversion: RKNN-Toolkit2 (per-channel weight, per-tensor activation INT8) on RK3588; TensorRT with layer-wise mixed precision on Jetson.",
          "500-frame unlabeled calibration set stratified across sunny (~200), night (~120), backlight (~80), rain/overcast (~60), and small distant targets (~40).",
          "IR night-vision root-cause isolation: INT8 mAP dropped 0.83 → 0.41; doubling generic night frames only reached 0.43; FP32 was 0.82; layer-wise FP16 rollback isolated first 3 backbone layers reacting to IR pseudo-RGB shift -> 30% IR calibration + FP16 first-3 layers restored mAP to 0.81.",
          "L1 structured pruning scan (10%–50%, 20-epoch fine-tune): 30% selected as sweet spot (0.855 mAP, -22% latency). YOLOv8m→v8s distillation tested (0.84→0.87) as baseline reference.",
          "Per-stream RTSP thread + FFmpeg hardware decode + latest-frame overwrite queue (3–5 fps sampling), keeping 4-stream RK3588 CPU under 60%."
        ],
        tables: [
          {
            captionZh: "表 1：L1 通道结构化剪枝扫描（微调 20 epoch）",
            captionEn: "Table 1: L1 Channel Pruning Sweep (20-Epoch Fine-Tuning)",
            headers: ["剪枝比例 / Ratio", "微调后 mAP", "延迟降低 / Speedup", "工程判断 / Decision"],
            rows: [
              ["10%", "0.865", "-8%", "加速有限 / Minor gain"],
              ["20%", "0.860", "-15%", "仍有压缩空间 / Room left"],
              ["30% (选定甜点)", "0.855", "-22%", "精度-速度最佳平衡 / Sweet spot"],
              ["40%", "0.840", "-30%", "开始损伤有效通道 / Accuracy drop"],
              ["50%", "0.810", "-38%", "精度代价过大 / Too aggressive"]
            ]
          },
          {
            captionZh: "表 2：量化专项对照（与最终“30%剪枝+混合精度” 8.5ms / 10 路口径区分）",
            captionEn: "Table 2: Standalone Quantization Ablation (Separate from Final Pruned+Mixed Combo)",
            headers: ["专项方案 / Config", "单帧延迟 / Latency", "mAP", "并发记录 / Streams"],
            rows: [
              ["FP32 原始", "11.3 ms", "0.890", "8 路"],
              ["纯 INT8", "4.2 ms", "0.810", "16 路"],
              ["混合精度 (敏感层 FP16)", "4.8 ms", "0.852", "14 路"]
            ]
          }
        ],
        boundaryZh: "事实边界：约 8,000 张标注数据与基础 .pt 模型由公司提供，本人未参与数据标注、基础模型从零训练或 Web 后台/商务交付；表中 4.2/4.8ms 为量化专项对照，最终 Jetson 组合方案统一口径为 22ms → 8.5ms、10 路并发。"
        ,
        boundaryEn: "Scope & Fact Boundary: Base ~8,000 labeled images, test set, and .pt weights were provided by the company. Standalone quantization ablation (4.2/4.8ms) is reported separately from the final combined Jetson solution (22ms → 8.5ms, 10 concurrent streams)."
      }
    },
    {
      id: "work-aml",
      tagZh: "量化研究实习 · 中信证券华南 · 2026.06.01 – 2026.07.03",
      tagEn: "QUANT RESEARCH INTERN · CITIC SECURITIES SOUTH CHINA · JUN – JUL 2026",
      titleZh: "AML Graph Copilot：营业部可疑交易图识别与 LangGraph 合规复核工作台",
      titleEn: "AML Graph Copilot: Graph Risk Propagation & LangGraph HITL SAR Workbench",
      summaryZh: "严守实习生数据合规边界（100% 模拟流水），将营业部图风控原型升级为可交互 FastAPI + SVG 图谱穿透与 LangGraph 5 节点 HITL 合规调查平台：支持五类洗钱结构检测、60 天半衰期信任传播动态调参、Graph-RAG 合规问答与越界拒答护栏，以及可疑报告（SAR）人工复核（4/4 单测 & 5/5 合规评测通过）。",
      summaryEn: "Upgraded the synthetic-data AML prototype into an interactive FastAPI + SVG graph explorer and 5-node LangGraph HITL compliance workbench: 5-pattern structural detection, 60-day time-decayed trust propagation sliders, Graph-RAG compliance Q&A with out-of-scope refusal, and human-in-the-loop SAR drafting (4/4 unit tests & 5/5 evals passing).",
      choiceZh: "实习阶段严守零真实客户数据边界，采用“可解释五类结构种子 + 时间衰减信任传播 + LangGraph HITL 合规官审批门”架构，既解决黑盒 GNN 缺少合规解释的痛点，又让 N003 等正常误报样本在节点 4 由人工排除。",
      choiceEn: "Strictly using synthetic data, pair explainable 5-pattern graph seeds and time-decayed propagation with a LangGraph HITL gate so false positives like N003 are dismissed by compliance officers rather than auto-flagged.",
      kpis: [
        { val: "14 / 14", labelZh: "预设核心账户结构命中（5/5 合规评测通过）", labelEn: "Core Pattern Hit (5/5 Compliance Eval)" },
        { val: "6.06×", labelZh: "可疑 vs 正常账户风险区分度（LangGraph HITL）", labelEn: "Mean Risk Separation (LangGraph HITL)" }
      ],
      diagramType: "aml",
      demoUrl: "demos/aml-graph/",
      repoUrl: "https://github.com/maokong-nb/aml-graph-copilot",
      shots: [
        "assets/aml-copilot-main.png",
        "assets/aml-copilot-hitl.png",
        "assets/aml-risk-graph.jpg"
      ],
      shotCaptionsZh: [
        "AML Graph Copilot 商业级交互工作台：69 节点图谱穿透 + SAR 报告 + 5/5 合规评测",
        "LangGraph 5 节点调查链路在节点 4（HITL）中断，自动匹配反洗钱法规条文供合规官复核",
        "核心账户资金流风险传播图（69 节点 · 117 有向边 · 五类结构标注）"
      ],
      shotCaptionsEn: [
        "AML Graph Copilot Workbench: 69-Node Graph Explorer + SAR Draft + 5/5 Eval",
        "5-Node LangGraph Investigation Paused at HITL Gate with AML Clause Retrieval",
        "Core Account Risk Propagation Graph (69 Nodes · 117 Directed Edges)"
      ],
      caseStudy: {
        oneLinerZh: "为了解决单账户规则难以识别多账户协同的问题，我搭建了一个“有向资金图＋五类结构检测＋信任传播评分”的可运行原型，将 69 个模拟账户的 125 笔交易聚合为 117 条有向边，实现关联风险排序与逐账户解释，14 个预设核心账户均命中相应结构。",
        oneLinerEn: "Built a reproducible Python/NetworkX prototype aggregating 125 simulated transactions across 69 accounts into 117 directed edges, detecting 5 collaborative laundering structures and propagating time-decayed trust scores.",
        backgroundZh: "单笔金额与频率规则难以捕获资金归集、扇出、闭合环路等跨账户拓扑特征。实习任务聚焦于营业部资金流网络异常账户检测与关联评分。我选择构建固定随机种子（seed=42）的可复现研究原型，验证图语义表示、结构筛查与人工复核解释链路。",
        backgroundEn: "Single-account rules miss cross-account coordination such as funneling, fan-out, and circular loops. Built a deterministic (seed=42) proof-of-concept pipeline for graph construction, pattern detection, and analyst-facing explanations.",
        challengeZh: "1）避免重复流水放大度数：按账户对聚合边，累计金额/次数并保留最近日期；2）防止传播“连坐”正常账户：需平衡种子风险传播与白名单锚点抑制；3）严守验证口径：植入样本与规则同构，不可将原型命中外推为真实生产准确率。",
        challengeEn: "1) Aggregating repeated transfers per account pair so degrees count distinct counterparties; 2) Bounding neighbor propagation via seed floor and anchor damping to limit false guilt-by-association; 3) Avoiding overclaiming synthetic hits as production accuracy.",
        storylineZh: [
          "流水到有向图：125 笔流水按账户对聚合为 69 节点、117 条有向边，统一计算入/出度及流入/流出总额。",
          "五类结构检测：资金漏斗、资金扇出、环形回路（2–6 节点环, 均额≥50,000）、中转节点（流入≥P60, 流出/流入 0.7–1.4）、紧密团伙（4–12 节点, 密度>0.35, 内度>2, 内部边>外部边）。多类命中取 max 作为种子分。",
          "时间加权信任传播：边权 = 金额 × 0.5^(间隔天数/60)（60 天半衰期），行归一化后按 risk = 0.4·seed + 0.6·P·risk 迭代 15 轮，结合 0.7·seed 保底、锚点 ×0.7 抑制与全图最大归一化。",
          "正反例解释校验：G0 同时命中环路与紧密团伙得 1.000；G2 命中三类结构得 0.904；同时显式标出正常账户 N003 因结构相似被识别为中转节点（0.276），证明解释文本供人工复核而非自动定性。"
        ],
        storylineEn: [
          "Directed aggregation: 125 transactions → 69 nodes, 117 edges preserving total amount, count, and recency.",
          "Five structural detectors: Funnel, Fan-out, Cycle (2–6 nodes, avg ≥ 50,000), Pass-through (≥60th pct inflow, 0.7–1.4 out/in ratio), Dense Community (4–12 nodes, density > 0.35, internal > external edges); max aggregation prevents double counting.",
          "Time-weighted propagation: Edge weight = amount × 0.5^(days/60); 15 iterations of risk = 0.4·seed + 0.6·P·risk with 0.7·seed floor, 0.7 anchor damping, and max-score normalization.",
          "Auditability: Flagged G0 (1.000) and G2 (0.904) alongside false-positive normal account N003 (0.276 pass-through), delivering human-readable evidence rather than automated verdicts."
        ],
        tables: [
          {
            captionZh: "表 1：五类结构检测器实现口径（原型设定）",
            captionEn: "Table 1: Five Structural Detector Criteria (Prototype Thresholds)",
            headers: ["结构类型 / Pattern", "核心判定逻辑 / Criteria", "对应资金行为 / Behavior"],
            rows: [
              ["资金漏斗 (Funnel)", "入度≥3，入度≥出度×2，流入＞流出×1.5", "多源资金向少数账户归集"],
              ["资金扇出 (Fan-out)", "出度≥5，出度≥入度×2，流出＞流入×1.5", "单一来源向多个账户拆分"],
              ["环形回路 (Cycle)", "2–6 节点有向环，环上均额≥50,000", "资金沿闭合链路循环"],
              ["中转节点 (Pass-through)", "入/出度均≥2，流入≥第60百分位，流出/流入 0.7–1.4", "资金进入后大部分继续转出"],
              ["紧密团伙 (Community)", "4–12 节点，密度＞0.35，平均内部度＞2，内边＞外边", "小范围账户高频互联"]
            ]
          }
        ],
        boundaryZh: "事实边界：全程使用模拟数据，未接触或导出任何真实客户交易；交付为研究概念验证原型与 CSV/7 张分析图，评分代表本批相对排序而非洗钱概率，亦非训练型 GNN 或生产合规系统。"
        ,
        boundaryEn: "Scope & Fact Boundary: 100% simulated data (no real client records accessed). Relative normalized scores are for prototype ranking and human review, not probabilistic verdicts or production compliance."
      }
    }
  ],

  researchAtlas: [
    {
      id: "atlas-intermodal",
      num: "01",
      domainZh: "国家级大创 · 已工程化部署（BayTransit Copilot）",
      domainEn: "NATIONAL INNOVATION · DEPLOYED AGENT SYSTEM",
      titleZh: "BayTransit Copilot：大湾区跨境联程决策与仿真系统",
      titleEn: "BayTransit Copilot: GBA Cross-Border Intermodal Agent & Simulation",
      questionZh: "如何将大创“偏好权重 vs 硬约束分离”建模落地为支持多轮 MCP 对话、交互式地图路网、Pareto 前沿求解与口岸扰动蒙特卡洛仿真的可运行系统？",
      questionEn: "How to deploy preference-vs-constraint intermodal modeling as an interactive MCP Agent with live Leaflet routing, Pareto frontier charts, and Monte Carlo disruption simulation?",
      statusZh: "已部署 FastAPI + MCP 全栈系统 · 31 项单测 & 5/5 在线评测通过",
      statusEn: "Deployed FastAPI + MCP System · 31 Unit Tests & 5/5 Online Eval Passed",
      chips: ["MCP Server", "FastAPI", "Pareto Solver", "Monte Carlo", "Leaflet Map"],
      demoUrl: "demos/bay-transit/",
      repoUrl: "https://github.com/maokong-nb/bay-transit-agent",
      shots: [
        "assets/bay-demo.png",
        "assets/bay-demo-map.png",
        "assets/dachuang-intermodal-arch.jpg",
        "assets/dachuang-intermodal-math.jpg"
      ],
      shotCaptionsZh: [
        "BayTransit Copilot 实机界面：OpenStreetMap 交互路网 + Pareto 散点 + 蒙特卡洛抗扰动曲线 + Agent Trace",
        "跨海联程网络拓扑与 Monte Carlo 延误仿真热力分布",
        "LLM & Stable Diffusion DRL 跨境联程路径优化系统架构",
        "多目标交通联程优化数学建模（偏好权重与合页约束分离）"
      ],
      shotCaptionsEn: [
        "BayTransit Copilot Live UI: OpenStreetMap Routing + Pareto Scatter + Monte Carlo Stress Curve + Agent Trace",
        "Cross-bay intermodal topology & Monte Carlo delay simulation map",
        "LLM & Stable Diffusion DRL Cross-Border Intermodal Architecture",
        "Multi-Objective RL Mathematical Modeling (Weights vs. Hinge Constraints)"
      ],
      caseStudy: {
        oneLinerZh: "面向粤港澳大湾区跨境多模式出行，设计了由 LLM 意图与权重解析、GNN 交通图建模（客流预测 + 运行规则）、Stable Diffusion 多样化候选生成与 PPO 序列决策组成的联程路径优化框架。",
        oneLinerEn: "Designed a Greater Bay Area cross-border intermodal routing architecture combining LLM preference parsing, GNN traffic modeling, diffusion-based candidate diversification, and PPO policy optimization.",
        backgroundZh: "粤港澳跨境出行常需组合公交、地铁、网约车、高铁与轮船，但班次、票价与路况分散。静态最短路既无法表达用户个性化偏好，也难响应高峰客流与接驳变化。",
        backgroundEn: "Cross-border travel across Guangdong–Hong Kong–Macao spans buses, metros, ferries, and rail with fragmented schedules and shifting congestion.",
        challengeZh: "1）不能让 LLM 直接幻觉输出不可校验的最终路线；2）偏好（更重时间或费用）与硬约束（预算上限 B、最大延误 Δ_max）混杂；3）单步贪心易致后续长时等待，且 Diffusion 候选需要映射为合法图连接。",
        challengeEn: "1) Preventing unverified LLM route hallucinations; 2) Separating soft preferences from hard budget/delay limits; 3) Mapping diffusion-generated candidates onto valid transit graph edges.",
        storylineZh: [
          "意图与约束分离：LLM 输出动态权重 w_1,t, w_2,t, w_3,t 进入加权成本 J(w_t; P_t) = w1·Time + w2·Cost + w3·Trans，预算与延误则进入合页惩罚 P_t = α_t[Cost_cum - B]_+ + β_t[Delay_cum - Δ_max]_+。",
          "图环境与奖励函数：GNN 编码站点与接驳关系，融合客流预测与运行规则模型；单步奖励 r_t = -J - P_t + λ_c·score_LLM(s_t, a_t, outcome_t)。",
          "探索与优化：Stable Diffusion 用于扩展多样化候选路径，PPO 使用 Clipped Objective 最大化长期折扣回报。"
        ],
        storylineEn: [
          "Preference vs. Constraint Split: LLM generates dynamic weights w1, w2, w3 for J(w_t; P_t) while budget B and max delay Δ_max enter hinge penalties P_t.",
          "Graph Environment & Reward: GNN fuses transit topology, passenger-flow forecasts, and operating rules; reward r_t = -J - P_t + λ_c·score_LLM.",
          "Candidate Exploration & PPO: Diffusion diversifies route proposals while clipped PPO optimizes long-horizon discounted return."
        ],
        tables: [],
        boundaryZh: "事实边界：本人作为大创学生负责人完成研究二技术点、两页核心设计方案及多目标强化学习数学建模；目前处于方案与建模阶段，尚未接入企业实测数据或开展大规模收敛/实时开销验证，已主动标注候选图映射与合法性校验缺口。"
        ,
        boundaryEn: "Scope & Fact Boundary: Completed framework design and mathematical formulation; no live enterprise data, trained checkpoints, or latency benchmarks are claimed at this stage."
      }
    },
    {
      id: "atlas-harness",
      num: "02",
      domainZh: "GitHub 开源项目 · MINI-OPENCLAW-HARNESS",
      domainEn: "GITHUB PROJECT · ZERO-FRAMEWORK AGENT HARNESS",
      titleZh: "MiniClaw：零框架 Agent 运行时与权限治理工作台",
      titleEn: "MiniClaw: Zero-Framework Agent Harness & Governance Studio",
      questionZh: "如何在不依赖第三方 Agent SDK 的情况下，手写完整 Agent Loop、能力声明式权限审批、沙箱工作区隔离、SSE 脱敏审计与可恢复检查点？",
      questionEn: "How to build a zero-framework Agent Harness with capability-based ALLOW/ASK/DENY policies, workspace-copy sandboxing, SSE tracing, and resumable checkpoints?",
      statusZh: "已部署 FastAPI + SSE 交互工作台 · 离线单测 & 5/5 治理评测通过",
      statusEn: "Deployed FastAPI + SSE Studio · 7/7 WebUI Tests & 5/5 Safety Evals",
      chips: ["Agent Loop", "Capability Policy", "Sandbox Diff", "SSE Trace", "Evals"],
      demoUrl: "demos/miniclaw/",
      repoUrl: "https://github.com/maokong-nb/mini-openclaw-harness",
      shots: [
        "assets/harness-ui-main.png",
        "assets/harness-ui-approval.png",
        "assets/harness-ui-eval.png"
      ],
      shotCaptionsZh: [
        "MiniClaw Harness 商业级工作台：实时工具调用流 + 沙箱 Diff 隔离审查",
        "能力声明式安全审批弹窗：写工作区/副作用风险标签与人工 Approve/Deny",
        "工具能力与权限策略矩阵（FS / PROC / PURE）及 Context Token 预算监控"
      ],
      shotCaptionsEn: [
        "MiniClaw Harness Studio: Live Tool Stream + Sandbox Diff Inspection",
        "Capability-Based Approval Modal with Risk Badges & Approve/Deny",
        "Tool Capability Policy Matrix (FS / PROC / PURE) & Context Token Budget"
      ],
      caseStudy: {
        oneLinerZh: "不依赖任何第三方 Agent 框架或厂商 SDK，从零手写 AgentLoop 状态机、ContextBuilder 预算裁剪、能力声明式权限策略（ALLOW/ASK/DENY）、工作区副本沙箱隔离、Redactor 密钥脱敏与 FastAPI + SSE 交互治理台。",
        oneLinerEn: "Built a zero-framework Agent Harness from scratch: explicit AgentLoop state machine, deterministic context budgeting, capability-based permissions (ALLOW/ASK/DENY), workspace-copy sandbox with explicit /apply, secret redaction, and FastAPI + SSE governance UI.",
        backgroundZh: "主流 Agent 框架往往封装过深且默认权限过大，企业交付场景中直接修改真实代码库或静默执行高危命令存在极高安全风险，且难以审计每一步上下文注入与工具调用。",
        backgroundEn: "Heavy Agent frameworks obscure execution state and grant overly broad tool permissions, creating unacceptable risk when modifying production workspaces.",
        challengeZh: "1）如何用能力声明（filesystem/network/subprocess/risk_level）而非工具名硬编码权限边界；2）如何让 Agent 只操作沙箱副本并在 /apply 前保持源码零改动；3）如何在后台定时任务中自动收紧未预授权动作并保证断线重连可恢复。",
        challengeEn: "1) Enforcing policy via tool capabilities rather than tool names; 2) Isolating edits in a sandbox copy until explicit approval; 3) Tightening background permissions and supporting checkpoint recovery.",
        storylineZh: [
          "显式状态机与沙箱隔离：AgentLoop + WorkspaceSession 将改动隔离在沙箱副本，WebUI 实时展示 unified diff，批准写回前源码零改动。",
          "能力声明式权限与审批流：工具声明 filesystem/network/subprocess/risk_level，策略引擎判定 ALLOW/ASK/DENY，高风险或写入动作通过 SSE 弹出交互式审批弹窗。",
          "全链路可观测与评测：集成 Redactor 密钥自动脱敏、审计时间线、/api/harness 工具能力矩阵与 /api/eval 5 项安全治理评测。"
        ],
        storylineEn: [
          "State Machine & Sandbox Isolation: AgentLoop + WorkspaceSession isolate all edits in a workspace copy with live unified diff preview before /apply.",
          "Capability Policy & Approval Flow: Tools declare capabilities (filesystem/network/subprocess/risk_level); policy resolves ALLOW/ASK/DENY with interactive SSE approval modals.",
          "Observability & Evals: Secret redaction, structured audit timeline, /api/harness capability matrix, and 5-check governance eval suite."
        ],
        tables: [],
        boundaryZh: "事实边界：仓库核心 Agent Loop、权限引擎、沙箱、WebUI 及离线评测均已实现并可通过 python -m pytest tests/webui/test_webui.py（7/7 通过）与本地 Web 工作台离线验证。",
        boundaryEn: "Scope & Fact Boundary: Core AgentLoop, permission policy, sandbox, WebUI, and offline governance evals are implemented and verified (7/7 WebUI tests passing)."
      }
    },
    {
      id: "atlas-rsi",
      num: "03",
      domainZh: "GitHub 开源项目 · CAMPAIGN-STUDIO (RSI + LANGGRAPH)",
      domainEn: "GITHUB PROJECT · LANGGRAPH RSI STUDIO",
      titleZh: "Campaign Studio：LangGraph 策略自进化与 HITL 治理平台",
      titleEn: "Campaign Studio: LangGraph RSI Evolution & HITL Governance",
      questionZh: "如何将原本 200 行的隐式策略进化闭环重构为 5 节点 LangGraph 显式状态图，并挂接 SqliteSaver 断点恢复与人工审批门（HITL）？",
      questionEn: "How to refactor an implicit self-improvement loop into a 5-node LangGraph StateGraph with SqliteSaver checkpointing and HITL interrupt gates?",
      statusZh: "32 项单测通过（含 5 项 LangGraph HITL/断点测试）· 已部署 /rsi",
      statusEn: "32 Unit Tests Passed (incl. 5 LangGraph HITL Tests) · Deployed at /rsi",
      chips: ["LangGraph", "SqliteSaver", "HITL Interrupt", "RSI", "FastAPI"],
      demoUrl: "demos/campaign-studio/",
      repoUrl: "https://github.com/maokong-nb/campaign-studio",
      shots: [
        "assets/campaign-rsi.png",
        "assets/campaign-rsi-hitl.png",
        "assets/campaign-editor.png",
        "assets/campaign-mobile.png"
      ],
      shotCaptionsZh: [
        "LangGraph 5 节点 RSI 治理工作台（A/B 分叉对比 + 权重学习 + 隐藏集验收）",
        "HITL interrupt() 人工审批断点挂起态（SqliteSaver 检查点持久化）",
        "Campaign Studio 实时营销活动配置生成与预览控制台",
        "移动端核销落地页与浏览器自动化验收视图"
      ],
      shotCaptionsEn: [
        "LangGraph 5-Node RSI Governance Studio (A/B Fork + Weights + Held-Out Eval)",
        "HITL interrupt() Approval Gate Paused with SqliteSaver Checkpointer",
        "Campaign Studio Live Config Generation & Preview Console",
        "Mobile Redemption Storefront & Browser Verification View"
      ],
      caseStudy: {
        oneLinerZh: "将 Campaign Studio 的隐式策略进化（RSI）闭环重构为基于 LangGraph 的 5 节点显式状态图（回放失败轨迹 → Laplace 权重学习 → A/B 分叉试验 → HITL interrupt() 人工审批 → 隐藏集验收），挂接 SqliteSaver 持久化检查点。",
        oneLinerEn: "Refactored Campaign Studio's recursive self-improvement (RSI) loop into a 5-node LangGraph StateGraph (replay_failures → learn_weights → ab_fork_trials → hitl_approval_gate → promote_and_verify) with SqliteSaver checkpointing and HITL interrupt/resume.",
        backgroundZh: "企业级营销与运营 Agent 在自动迭代规则权重时，直接无监督上线存在不可控回归风险；隐式单函数脚本也无法在人工审核前挂起并恢复上下文。",
        backgroundEn: "Unsupervised self-improvement of production agent rules risks silent regressions; monolithic scripts cannot pause for human review and resume deterministically.",
        challengeZh: "1）在保持 27 项原有测试及隐藏集评测口径逐字节一致的前提下完成状态图重构；2）实现人工批准晋升与拒绝回退的确定性断点恢复。",
        challengeEn: "1) Maintaining byte-for-byte parity with all 27 legacy tests; 2) Persisting interrupted state in SqliteSaver for deterministic approve/reject resumption.",
        storylineZh: [
          "5 节点 LangGraph 状态图（server/langgraph_evolve.py）：显式编排 replay_failures → learn_weights → ab_fork_trials → hitl_approval_gate → promote_and_verify。",
          "HITL 审批断点与持久化：使用 SqliteSaver + interrupt() 在晋升节点前挂起；/api/agent/evolve/propose 返回候选权重与 A/B 试验收益，/api/agent/evolve/decide 通过 Command(resume=...) 恢复执行。",
          "全栈可观测工作台（/rsi）：实时点亮 5 节点图状态，可视化对比 Baseline / Old Ranker / LangGraph RSI 在隐藏测试集上的通过率提升（9/12 → 12/12）。"
        ],
        storylineEn: [
          "5-Node LangGraph StateGraph (server/langgraph_evolve.py): Explicit replay_failures → learn_weights → ab_fork_trials → hitl_approval_gate → promote_and_verify.",
          "HITL Interrupt & SqliteSaver: Pauses before promotion via interrupt(); /propose surfaces learned weights & A/B fork trials while /decide resumes via Command(resume=...).",
          "Interactive Governance Studio (/rsi): Live 5-node state visualization, hidden-set comparison charts, and live prompt-to-config testing."
        ],
        tables: [],
        boundaryZh: "事实边界：已通过 pytest（32 passed, 7 subtests passed），包含非 HITL 模式与原 evolve_strategy 逐字节一致校验、SqliteSaver 断点恢复及拒绝晋升回退测试。",
        boundaryEn: "Scope & Fact Boundary: 32 passed, 7 subtests passed via pytest, verifying byte-for-byte parity, SqliteSaver resume, and reject rollback."
      }
    },
    {
      id: "atlas-rag",
      num: "04",
      domainZh: "GitHub 开源实战 · RAG PRIVATE KNOWLEDGE BASE",
      domainEn: "GITHUB PROJECT · MILVUS + BGE RAG SYSTEM",
      titleZh: "企业级私有知识库问答与可信溯源系统",
      titleEn: "Private Knowledge Base RAG with Citation & Refusal Guardrails",
      questionZh: "如何用 Milvus Lite + bge-small-zh-v1.5 搭建低延迟、可逐句溯源引用且能严格拒答越界问题的私有知识库？",
      questionEn: "How to build a low-latency Milvus Lite + bge-small-zh-v1.5 RAG pipeline with strict citation grounding and out-of-scope refusal?",
      statusZh: "30 题评测集 100% 检索命中 · 28/28 答案命中 · 2/2 拒答",
      statusEn: "30-Q Eval: 100% Retrieval · 28/28 Answer · 2/2 Refusal",
      chips: ["Milvus Lite", "bge-small-zh-v1.5", "RAG Eval", "Citation"],
      demoUrl: "demos/rag-kb/",
      repoUrl: "https://github.com/maokong-nb/rag-private-knowledge-base",
      hasRagVisual: false,
      shots: [
        "assets/rag-kb-main.png",
        "assets/rag-kb-refusal.png"
      ],
      shotCaptionsZh: [
        "VaultRAG Enterprise 商业工作台：Obsidian 文档树 + 可点击 [1][2] 引用溯源 + Milvus Top-K 切片",
        "相似度阈值与越界拒答护栏（Guardrail Refusal）：低于阈值自动拒答，零幻觉输出"
      ],
      shotCaptionsEn: [
        "VaultRAG Enterprise Workbench: Document Tree + Clickable Citations + Milvus Top-K Chunks",
        "Guardrail Refusal State: Automatic Out-of-Scope Rejection below Cosine Threshold"
      ],
      caseStudy: {
        oneLinerZh: "针对工地安全规范等私有文档检索问答需求，基于 Milvus Lite 与 bge-small-zh-v1.5 完成文档切分、向量入库、引用溯源与 30 题自动化评测，实现 100% 检索命中与 ¥0.0712 超低评测成本。",
        oneLinerEn: "Implemented an end-to-end private RAG pipeline using Milvus Lite and bge-small-zh-v1.5 over 5 construction-safety docs, verified on a 30-question benchmark (100% retrieval, 28/28 answers, 2/2 refusals, 2.79s avg latency).",
        backgroundZh: "企业安全制度与操作规程更新频繁，通用大模型既缺少私有知识，也容易在无依据时产生幻觉回答。",
        backgroundEn: "Enterprise safety manuals are private and sensitive to hallucination; answers must cite exact source chunks or explicitly refuse.",
        challengeZh: "1）兼顾中文语义检索精度与本地轻量部署；2）确保每条回答可追溯至原始切片，并在超出知识库边界时拒绝编造。",
        challengeEn: "1) Accurate Chinese dense retrieval with lightweight local storage; 2) Strict citation compliance and reliable out-of-scope refusal.",
        storylineZh: [
          "文档切片与向量入库：围绕 5 份工地安全规范文档构建切分与 bge-small-zh-v1.5 向量化入库流水线，落盘 Milvus Lite。",
          "引用溯源与拒答护栏：强制返回命中切片来源，针对越界提问触发拒答策略，杜绝无依据幻觉。",
          "30 题自动化评测：28 道知识库内问答检索命中率 100%、答案命中率 100% (28/28)，2 道越界题拒答准确率 100% (2/2)，引用规范 100%，平均延迟 2.79s，总成本 ¥0.0712。"
        ],
        storylineEn: [
          "Chunking & Indexing: Embedded 5 construction safety documents via bge-small-zh-v1.5 into Milvus Lite.",
          "Citation & Refusal Guardrails: Enforced source chunk attribution and explicit refusal on out-of-scope queries.",
          "30-Question Automated Eval: 100% retrieval hit rate, 28/28 answer hit rate, 2/2 out-of-scope refusal, 100% citation compliance, 2.79s avg latency, ¥0.0712 total cost."
        ],
        tables: [],
        boundaryZh: "事实边界：评测数据来自项目仓库自带 5 份工地安全文档与 30 题评测集实测结果（平均延迟 2.79s、总成本 ¥0.0712）。",
        boundaryEn: "Scope & Fact Boundary: Metrics reflect the repository's 5 safety documents and 30-question eval suite."
      }
    }
  ],

  investigativeSteps: [
    {
      id: "step1",
      labelZh: "假设 01 · 增加夜间样本占比",
      labelEn: "EXP 01 · Double Night Samples",
      actionZh: "将校准集中普通夜间图像占比从 20% 提升至 40% 重新校准 RKNN INT8",
      actionEn: "Increase regular night images in calibration set from 20% to 40%",
      mapVal: "0.43",
      delta: "+0.02",
      statusZh: "假设被证伪",
      statusEn: "Hypothesis Rejected",
      traceZh: "[TRACE] 校准样本数 500 保持不变，普通夜间帧翻倍后夜间 mAP 仅从 0.41 微升至 0.43（仍远低于白天）。结论：问题不在普通低照度样本数量不足。"
      ,
      traceEn: "[TRACE] Re-calibrated INT8 scale with 40% standard night frames. Night mAP moved 0.41 → 0.43. Conclusion: sample quantity is NOT the root cause."
    },
    {
      id: "step2",
      labelZh: "假设 02 · 验证基础模型 FP32 上限",
      labelEn: "EXP 02 · Check FP32 Baseline",
      actionZh: "在同一批失效夜间测试视频上直接运行未量化的 FP32 原始模型",
      actionEn: "Run unquantized FP32 baseline on the exact failing nighttime video",
      mapVal: "0.82",
      delta: "Baseline",
      statusZh: "排除基础模型能力问题",
      statusEn: "Model Capability Verified",
      traceZh: "[TRACE] FP32 在同一批夜间视频上取得 0.82 mAP，证明原始 YOLOv5s 模型本身完全具备夜间识别能力，精度崩溃 100% 由 INT8 量化引入。"
      ,
      traceEn: "[TRACE] FP32 achieves 0.82 mAP on the exact failing clips. Base detector works; collapse is strictly introduced during INT8 quantization."
    },
    {
      id: "step3",
      labelZh: "假设 03 · 逐层切回 FP16 定位敏感点",
      labelEn: "EXP 03 · Layer-Wise FP16 Rollback",
      actionZh: "打破“Detect 头最敏感”惯性思维，按模块逐层将算子切回 FP16",
      actionEn: "Rollback layers to FP16 sequentially instead of assuming Detect-head sensitivity",
      mapVal: "0.76",
      delta: "+0.35",
      statusZh: "锁定 Backbone 前三层",
      statusEn: "Isolated to First 3 Layers",
      traceZh: "[TRACE] 仅恢复 Detect 头与 SPPF 为 FP16 时夜间收益有限；而将 Backbone 前三层卷积切回 FP16 后，夜间 mAP 跃升，说明异常发生在输入特征提取首端。"
      ,
      traceEn: "[TRACE] Rolling back Detect/SPPF had minor effect; restoring FP16 on the first 3 backbone conv layers caused the big jump—pinpointing the input boundary."
    },
    {
      id: "step4",
      labelZh: "根因 04 · 核对摄像头红外模式 + 混合精度修复",
      labelEn: "ROOT CAUSE 04 · IR Pseudo-RGB + Calibration",
      actionZh: "核查摄像头低照度硬件行为：单列 30% 红外夜视校准图 + 前三层保留 FP16",
      actionEn: "Account for IR night-vision mode: 30% IR calibration frames + FP16 first 3 layers",
      mapVal: "0.81",
      delta: "已修复 (近 FP32)",
      statusZh: "根因闭环验证",
      statusEn: "Root Cause Resolved",
      traceZh: "[TRACE] 核对现场设备发现：低照度时摄像头自动切换为红外夜视（输出三通道近似灰度伪 RGB，像素集中暗区），导致前三层激活分布与常规日/夜图截然不同。加入 30% 红外校准帧 + 前三层 FP16 后，夜间 mAP 恢复至 0.81。"
      ,
      traceEn: "[TRACE] Hardware audit confirmed cameras switch to IR night vision (3-ch pseudo-RGB grayscale concentrated in low intensities). Adding 30% IR frames + FP16 on layers 1–3 restored night mAP to 0.81."
    }
  ],

  publications: [
    {
      badgeZh: "SCI 一区 · IF=7.9 · 第一作者 · 已见刊",
      badgeEn: "SCI Q1 · IF=7.9 · 1st Author · Published",
      isTopTier: true,
      title: "Enhanced SageAttention2-Based GNNs for Reliable Block Propagation Optimization in Blockchain-Enabled Internet of Agents",
      authors: "<strong>Zhaojin Li</strong> (第一作者), Jinbo Wen, Jiana Liao, Xin Jin (通讯作者), Xiaqing Miao, Gaofeng Pan, Weifeng Zhong, Shengli Xie, Dong In Kim",
      venue: "IEEE Transactions on Network Science and Engineering (IEEE TNSE) · Vol. 13, pp. 11853–11868 · SCI 一区 (IF=7.9)",
      statusZh: "2026-08 录用 · 2026-10 见刊 · SCI 一区 IF=7.9 · 第一作者",
      statusEn: "Accepted Aug 2026 · Published Oct 2026 · SCI Q1 (IF=7.9) · 1st Author",
      doi: "10.1109/TNSE.2026.3731984",
      doiUrl: "https://doi.org/10.1109/TNSE.2026.3731984",
      summaryZh: "提出 DAoB 动态块新鲜度指标、FESLM 四元主观逻辑信任模型与支持 visited-node mask 及 FP32 数值防护的 GAT-ES2 序列强化学习路径优化框架。相比标准 GAT 最高降低 <b>84.8%</b> 显存占用，低带宽下较 Gossip 平均降低 <b>36%</b> 传播时延，三类恶意攻击检测率均超过 <b>95%</b>。",
      summaryEn: "Introduced DAoB, FESLM, and GAT-ES2 for public blockchain-enabled IoA. Reduced GPU memory by up to <b>84.8%</b> vs. standard GAT, cut DAoB latency by <b>36%</b> vs. gossip at 100 kHz, and achieved <b>>95%</b> attack detection rate across three threat models.",
      metrics: [
        { k: "200 节点显存 (128维)", v: "6936 → 1056 MiB (−84.8%)" },
        { k: "100 kHz 传播时延 (vs Gossip)", v: "平均 −36% (65/101/200节点: −31.6% / −40.7% / −35.1%)" },
        { k: "On-off / Whitewashing 延迟", v: "中位 < 2 笔交易 / 身份重置后 ~1 笔交易" }
      ],
      shots: [],
      shotCaptionsZh: [],
      shotCaptionsEn: []
    },
    {
      badgeZh: "EI / Scopus · IEEE-AIEA 2026 · 第一/通信作者",
      badgeEn: "EI / Scopus · IEEE-AIEA 2026 · 1st & Corr. Author",
      isTopTier: false,
      title: "A Reliable Trust Evaluation Scheme for Trustworthy Block Propagation in Blockchain-empowered Internet of Agents",
      authors: "<strong>Zhaojin Li</strong> (第一作者 / 通信作者), Haonan Tan",
      venue: "2026 7th International Conference on Artificial Intelligence and Electromechanical Automation (IEEE-AIEA 2026) · pp. 1018–1023 · IEEE ISBN: 979-8-3195-1971-9 · EI / Scopus",
      statusZh: "2026-06-23 录用（编号 226061511525377772）· IEEE Xplore 见刊",
      statusEn: "Accepted Jun 2026 (ID: 226061511525377772) · Published in IEEE Xplore",
      doi: "10.1109/AIEA70743.2026.11632621",
      doiUrl: "https://doi.org/10.1109/AIEA70743.2026.11632621",
      summaryZh: "针对 IoA 异构负载与策略性作恶难题，提出 <b>DBA</b> 动态块新鲜度与 <b>QSL</b> 四元主观逻辑信任模型（在 (b,d,u) 基础上引入滑窗行为波动度 v 与身份修改频次 f_id）。相比固定块基线，DBA 修正了 ρ=0.2 低带宽下高达 <b>615%</b> 的传播时延低估；QSL 在三类战略攻击下实现 <b>>95%</b> 检测率、中位 <b>&lt; 2 笔交易</b> 检测延迟与 <b>O(k)</b> 常量单笔复杂度。",
      summaryEn: "Proposed Dynamic Block Age (DBA) and Quadruple Subjective Logic (QSL) with sliding-window behavioral volatility for blockchain-empowered IoA. Corrects up to <b>615%</b> delay underestimation under dynamic workloads and achieves <b>>95%</b> attack detection rate, <b>&lt;2 tx</b> median detection latency, and constant <b>O(k)</b> per-transaction complexity.",
      metrics: [
        { k: "攻击检测率 & 延迟", v: "> 95% · 中位 < 2 tx (vs 基线 5–6 tx)" },
        { k: "单笔计算复杂度", v: "O(k) 常量时间 (~3.2 μs / tx)" },
        { k: "DBA 动态时延修正", v: "修正 ρ=0.2 下 615% (100kHz) / 297% 低估" }
      ],
      shots: [],
      shotCaptionsZh: [],
      shotCaptionsEn: []
    },
    {
      badgeZh: "国际会议 CPS · IBCEE 2025 · 独立作者",
      badgeEn: "CPS Proceedings · IBCEE 2025 · Sole Author",
      isTopTier: false,
      title: "Advanced Integration of Electromechanical Systems: Enhancing Robot Power Management through Simulation and Control Techniques",
      authors: "<strong>Zhaojin Li</strong> (独立作者)",
      venue: "IBCEE 2025 · Advances in Engineering Technology Research, Vol. 13, pp. 1223–1228 · ISSN: 2790-1688 · CPS 出版",
      statusZh: "2025-03-24 录用（Paper ID: IBCEE 2538）· 已正式见刊",
      statusEn: "Accepted Mar 24, 2025 (Paper ID: IBCEE 2538) · Published",
      doi: "",
      doiUrl: "",
      summaryZh: "围绕复杂工况下机器人机电一体化与电源管理协同优化难题，构建 MATLAB/Simulink、Adams 与 ANSYS 多物理场联合仿真方法，并在动力学负载实时变化下对比传统 PID、自适应控制与模型预测控制（MPC）。实验验证自适应与 MPC 控制可实现系统能效提升 <b>>20%</b>、电池续航延长 <b>15%</b>。",
      summaryEn: "Investigated electromechanical co-simulation (MATLAB/Simulink, Adams, ANSYS) and modern control strategies (Adaptive Control & MPC) for robotic power management. Experimental validation demonstrates <b>>20%</b> energy efficiency improvement and <b>15%</b> battery life extension compared with traditional PID control.",
      metrics: [
        { k: "机器人能效提升", v: "> 20% (Adaptive & MPC vs PID)" },
        { k: "系统续航延长", v: "+15% 电池运行寿命" },
        { k: "多物理场联合仿真", v: "Simulink + Adams + ANSYS 协同" }
      ],
      shots: [],
      shotCaptionsZh: [],
      shotCaptionsEn: []
    }
  ],

  honors: [
    {
      id: "h-tnse",
      category: "academic",
      badgeZh: "SCI 一区 · 含论文证明",
      badgeEn: "SCI Q1 · 3 Proofs",
      date: "2026.08",
      titleZh: "IEEE TNSE 期刊第一作者论文录用发表",
      titleEn: "IEEE TNSE First-Author Paper Published",
      detailZh: "Vol. 13, pp. 11853–11868 · DOI: 10.1109/TNSE.2026.3731984；另有 IEEE-AIEA 2026（EI 一作）与 IBCEE 2025（独作）国际会议论文录用发表。",
      detailEn: "Vol. 13, pp. 11853–11868 · DOI: 10.1109/TNSE.2026.3731984; plus IEEE-AIEA 2026 (1st author, EI) & IBCEE 2025 (sole author).",
      hasGallery: true,
      galleryImages: [
        "assets/tnse-xplore-proof.jpg",
        "assets/aiea-acceptance.jpg",
        "assets/ibcee-acceptance.jpg"
      ],
      galleryCaptionsZh: [
        "IEEE TNSE（SCI 一区）IEEE Xplore 已见刊官网页面证明",
        "第七届 IEEE-AIEA 2026 官方红章论文录用通知书（EI / Scopus）",
        "IBCEE 2025 国际会议官方论文录用通知书（CPS 出版）"
      ]
    },
    {
      id: "h-gpa",
      category: "academic",
      badgeZh: "绩点专业前 1% · 含成绩单与录取",
      badgeEn: "GPA Top 1% · Transcript & Offer",
      date: "2023 – 2027",
      titleZh: "广工 GPA 93.2/100 (4.32/5.00) · 香港中文大学（深圳）硕士录取",
      titleEn: "GDUT GPA 93.2/100 (Top 1%) · CUHK-SZ & SYSU M.S. Offers",
      detailZh: "GPA 93.2/100（绩点专业前 1%），获香港中文大学（深圳）通信工程硕士申请制提前录取（2027.09 入学）。",
      detailEn: "GPA 93.2/100 (Top 1% in IoT Engineering); admitted early to CUHK-Shenzhen M.S. in Communication Engineering (Sept 2027).",
      hasGallery: true,
      galleryImages: [
        "assets/cuhksz-admission.jpg",
        "assets/gdut-transcript.jpg"
      ],
      galleryCaptionsZh: [
        "香港中文大学（深圳）2027 秋季通信工程硕士正式录取通知书",
        "广东工业大学官方中文学业成绩表（平均绩点 4.32/5.00，考核均分 93.15）"
      ]
    },
    {
      id: "h-studystar",
      category: "academic",
      badgeZh: "校级学业最高荣誉 · 含现场图",
      badgeEn: "GDUT Top Academic Honor · Photos",
      date: "2026",
      titleZh: "广东工业大学第十二届「星耀工大·筑梦成长」学业之星",
      titleEn: "GDUT 12th 'Academic Star' (Top Undergraduate Honor)",
      detailZh: "全校级学业标兵评选荣誉，凭借绩点专业前 1%（GPA 4.32/5.00）及 SCI 一区一作（IF=7.9）等成果入选。",
      detailEn: "Awarded GDUT Academic Star for Top 1% rank (GPA 4.32/5.00) and 1st-author SCI Q1 paper in IEEE TNSE (IF=7.9).",
      hasGallery: true,
      galleryImages: [
        "assets/gdut-study-star-1.jpg",
        "assets/gdut-study-star-2.jpg"
      ],
      galleryCaptionsZh: [
        "广东工业大学第十二届「星耀工大·筑梦成长」学业之星现场留影",
        "「学业之星」现场答辩汇报（绩点 V 型回升 4.32 与科研成长路径）"
      ]
    },
    {
      id: "h-iscc",
      category: "competition",
      badgeZh: "国家级三等奖 · 含证书",
      badgeEn: "National 3rd Prize · Cert",
      date: "2026.07",
      titleZh: "第 23 届全国大学生信息安全与对抗技术竞赛（ISCC2026 总决赛）",
      titleEn: "23rd ISCC National Finals (Information Security & Adversarial Tech)",
      detailZh: "获奖成员：李兆晋 · 指导教师：王方洁 · 编号：NO.ISCC-USC-XSTZ-NF-2026-3-32J。",
      detailEn: "Recipient: Zhaojin Li · Advisor: Fangjie Wang · Cert: NO.ISCC-USC-XSTZ-NF-2026-3-32J.",
      hasGallery: true,
      galleryImages: ["assets/cert-iscc.jpg"],
      galleryCaptionsZh: ["ISCC 2026 全国总决赛三等奖获奖证书"]
    },
    {
      id: "h-3d",
      category: "competition",
      badgeZh: "广东赛区一等奖 · 含证书",
      badgeEn: "Provincial 1st Prize · Cert",
      date: "2025.10",
      titleZh: "第 18 届全国三维数字化创新设计大赛（龙鼎奖）",
      titleEn: "18th National 3D Digital Innovation Design Contest (Longding Award)",
      detailZh: "作品《失能老人康养机器人》（元宇宙·3D/XR·AI 方向）· 团队成员：刘贝贝、李兆晋等 · 编号：20257835092801。",
      detailEn: "Work: Care Robot for Disabled Elderly (Metaverse/3D/XR/AI) · Cert: 20257835092801.",
      hasGallery: true,
      galleryImages: ["assets/cert-3d.jpg"],
      galleryCaptionsZh: ["第18届全国三维数字化创新设计大赛广东赛区一等奖证书"]
    },
    {
      id: "h-lanqiao",
      category: "competition",
      badgeZh: "广东赛区二等奖 · 含作品与证书",
      badgeEn: "Provincial 2nd Prize · Works & Cert",
      date: "2026.05",
      titleZh: "第十七届蓝桥杯大赛视觉艺术设计赛",
      titleEn: "17th Lanqiao Cup — Visual Art Design Track",
      detailZh: "作品《阳明心学录》（静态海报-非命题）· 团队：李兆晋、何雪丽、李冠泽 · 编号：1739019755。",
      detailEn: "Work: Yangming Mind Philosophy Scroll · Team: Zhaojin Li, Xueli He, Guanze Li · Cert: 1739019755.",
      hasGallery: true,
      galleryImages: [
        "assets/lanqiao-work-overview.jpg",
        "assets/lanqiao-poster-zhixing.jpg",
        "assets/lanqiao-poster-shengtai.jpg",
        "assets/cert-lanqiaobei.jpg"
      ],
      galleryCaptionsZh: [
        "蓝桥杯获奖作品《阳明心学录》总展板（设计说明 + 四大核心海报 + 衍生应用）",
        "获奖海报一：《阳明心学 · 知行合一》黑白水墨与丝网磨砂质感视觉设计",
        "获奖海报二：《阳明心学 · 生态智慧》视觉设计",
        "第十七届蓝桥杯大赛视觉艺术设计赛广东赛区二等奖证书"
      ]
    },
    {
      id: "h-milan",
      category: "competition",
      badgeZh: "广东赛区二等奖 · 含设计图",
      badgeEn: "Provincial 2nd Prize · Design Boards",
      date: "2026.06",
      titleZh: "2026 米兰设计周·中国高校设计学科师生优秀作品展",
      titleEn: "2026 Milan Design Week — China Collegiate Design Exhibition",
      detailZh: "作品《稳定式自旋转智慧叉车》· 作者：李兆晋、何雪丽、李冠泽 · 编号：202600FM44010S020ML880457。",
      detailEn: "Work: Stabilized Self-Rotating Smart Forklift · Cert: 202600FM44010S020ML880457.",
      hasGallery: true,
      galleryImages: ["assets/milan-forklift-1.jpg", "assets/milan-forklift-2.jpg", "assets/milan-forklift-3.jpg", "assets/cert-milan.jpg"],
      galleryCaptionsZh: ["设计说明版：整体结构与 WMS 集成", "可视化大屏展示方案", "前期调研·市场分析与设计创新点", "2026 米兰设计周广东赛区二等奖获奖证书"]
    },
    {
      id: "h-cumcm",
      category: "competition",
      badgeZh: "广东赛区一等奖 · 含证书与图表",
      badgeEn: "Provincial 1st Prize · Cert & Charts",
      date: "2024.12",
      titleZh: "2024 年全国大学生数学建模竞赛（高教社杯）广东赛区一等奖",
      titleEn: "2024 CUMCM Mathematical Modeling Contest (Guangdong 1st Prize)",
      detailZh: "C 题《农作物的种植策略》· 遗传算法与蒙特卡洛鲁棒规划 · 获奖者：张翊、杨梓华、李兆晋 · 证书编号：2404011197。",
      detailEn: "Problem C: Crop Planting Strategy via Genetic Algorithm & Robust Optimization · Cert: 2404011197.",
      hasGallery: true,
      galleryImages: [
        "assets/cert-cumcm.jpg",
        "assets/cumcm-fig11-sensitivity.png",
        "assets/cumcm-fig13-14-ga.png",
        "assets/cumcm-fig23-24-spearman.png"
      ],
      galleryCaptionsZh: [
        "2024 年全国大学生数学建模竞赛广东赛区一等奖官方证书（编号 2404011197）",
        "数模论文核心图表 · 土地面积与季节约束下利润敏感性分析（Max Profit 165.36 万）",
        "数模论文核心图表 · 滞销浪费与半价出售双情景遗传算法（GA）收敛曲线",
        "数模论文核心图表 · 农作物产量/成本/销量/价格斯皮尔曼（Spearman）相关性与 P 值热力图"
      ]
    },
    {
      id: "h-tjjm",
      category: "competition",
      badgeZh: "广东赛区二等奖 · 含证书与图表",
      badgeEn: "Provincial 2nd Prize · Cert & Charts",
      date: "2025.08",
      titleZh: "2025 年（第十一届）全国大学生统计建模大赛广东赛区二等奖",
      titleEn: "2025 11th National Statistical Modeling Contest (Guangdong 2nd Prize)",
      detailZh: "作品《大数据驱动下 ARIMA-LSTM 组合模型的降雨量预测及洪涝灾害动态风险评估与防控研究》· 队员：郑宇强、余哲辉、李兆晋 · 证书编号：20252901B0149（MAPE=8.15, RMSE=181.34）。",
      detailEn: "ARIMA-LSTM Rainfall & Flood Dynamic Risk Assessment · Team: Yuqiang Zheng, Zehui Yu, Zhaojin Li · Cert: 20252901B0149.",
      hasGallery: true,
      galleryImages: [
        "assets/cert-tjjm.jpg",
        "assets/tjjm-fig-china-precip.jpg",
        "assets/tjjm-fig-decades.png",
        "assets/tjjm-fig-vulnerability.png"
      ],
      galleryCaptionsZh: [
        "2025 年（第十一届）全国大学生统计建模大赛广东赛区二等奖证书（编号 20252901B0149）",
        "统计建模报告图表 · 1961–1990 年全国降水量空间分布演化图谱",
        "统计建模报告图表 · 十二个十年尺度降水时空演化二维热力矩阵",
        "统计建模报告图表 · 2025–2035 年中国暴雨灾害脆弱性动态预测分布图"
      ]
    },
    {
      id: "h-dachuang",
      category: "leadership",
      badgeZh: "国家级大创 & 数学建模",
      badgeEn: "National Grant & Modeling",
      date: "2025 – 2026",
      titleZh: "国家级大创学生负责人 · 计设 LeafGuard · 数学建模",
      titleEn: "National Innovation Lead · LeafGuard · Math Modeling",
      detailZh: "主持粤港澳大湾区跨境数据协同与联程路径优化两大研究点；累计获省级及以上竞赛奖项 9 项。",
      detailEn: "Student lead on Greater Bay Area AI/Blockchain innovation projects; 9 cumulative provincial+ competition awards.",
      hasGallery: true,
      galleryImages: ["assets/dachuang-crosschain-arch.jpg", "assets/dachuang-intermodal-arch.jpg", "assets/leafguard-ui-result.jpg", "assets/math24c-crop-curve.jpg"],
      galleryCaptionsZh: ["国家级大创研究一：三域四链跨境协同架构", "国家级大创研究二：LLM + DRL 跨境联程优化架构", "计算机设计大赛 LeafGuard 系统实机诊断界面", "数学建模竞赛：多年度农作物种植面积优化曲线"]
    },
    {
      id: "h-metaxlab",
      category: "leadership",
      badgeZh: "团队负责人证明 · 含备案表",
      badgeEn: "Team Lead Proof · Certified",
      date: "2025.07 – 至今",
      titleZh: "广东工业大学科创团队本科生负责人 · 国家一级短跑运动员 · 雅思 6.5",
      titleEn: "GDUT Undergrad Team Lead · Former National 1st-Class Sprinter · IELTS 6.5",
      detailZh: "任广东工业大学科创团队本科生负责人，统筹 AI 与区块链科研分工及竞赛申报（附学院红章备案表）；曾获国家一级短跑运动员称号，具备高强度目标拆解与执行习惯。",
      detailEn: "Undergrad Lead of GDUT innovation team (official stamped filing attached); Former National 1st-Class Sprinter; IELTS 6.5.",
      hasGallery: true,
      galleryImages: ["assets/metexlab-proof-p1.jpg", "assets/metexlab-proof-p2.jpg"],
      galleryCaptionsZh: [
        "广东工业大学自动化学院 MeteXlab 团队信息备案表（队长/负责人：李兆晋 · 16 人团队，学号/电话/邮箱已脱敏）",
        "团队科研与竞赛成果汇总及自动化学院「同意备案」红章批复（2025-10-23）"
      ]
    }
  ],

  experienceList: [
    {
      period: "2027.09 – 2028.06",
      orgZh: "香港中文大学（深圳）",
      orgEn: "The Chinese University of Hong Kong, Shenzhen",
      roleZh: "通信工程硕士（已获录取）· 聚焦 AI 系统、网络与大湾区工程实习",
      roleEn: "M.S. in Communication Engineering (Admitted) · AI Systems & Greater Bay Area Internships"
    },
    {
      period: "2026.10 – 至今",
      orgZh: "OpenViking (44k★) & LoopX (6.9k★)",
      orgEn: "OpenViking (44k★) & LoopX (6.9k★)",
      roleZh: "开源贡献者（LoopX PR #12013 已 Merged 合入主干）· 语义记忆 v5 扩展、M0-M3 评测基准、DSH 等待契约、异步队列并发调度、思考模型协议与脱敏 Trace",
      roleEn: "Open-Source Contributor (LoopX PR #12013 Merged into main) · Supermemory v5 Adapter, M0-M3 Eval, DSH Wait Ownership, Async Concurrency, DeepSeek Protocol & OTLP Redaction"
    },
    {
      period: "2026.06 – 2026.07",
      orgZh: "中信证券华南股份有限公司",
      orgEn: "CITIC Securities South China",
      roleZh: "量化研究与 AI Agent 实习生（广州番禺福华路营业部）· 图风控与 LangGraph HITL 合规工作台",
      roleEn: "Quant Research & AI Agent Intern · Graph AML & LangGraph HITL Workbench"
    },
    {
      period: "2026.01 – 2026.03",
      orgZh: "上海极点狐网络科技有限公司",
      orgEn: "Shanghai Jidianhu Network Tech",
      roleZh: "AI 开发工程师实习生 · 端侧量化剪枝、RK3588 / Jetson 部署与 LangGraph 端云 Agent 治理台",
      roleEn: "AI Dev Intern · Edge Quantization, RK3588/Jetson & LangGraph Edge-Cloud Agent Console"
    },
    {
      period: "2025.07 – 至今",
      orgZh: "广东工业大学科创团队",
      orgEn: "GDUT Student Innovation Team",
      roleZh: "本科生负责人（自动化学院备案）· 统筹 AI 与区块链项目研发及竞赛申报",
      roleEn: "Undergrad Lead (School-Certified) · Coordinating AI & Blockchain R&D"
    },
    {
      period: "2023.09 – 2027.06",
      orgZh: "广东工业大学",
      orgEn: "Guangdong University of Technology",
      roleZh: "物联网工程本科 · GPA 93.2/100（4.32/5.00，绩点专业前 1%）",
      roleEn: "B.Eng. in IoT Engineering · GPA 93.2/100 (4.32/5.00, Top 1%)"
    }
  ],

  skills: [
    { groupZh: "Agent 与 Harness 工程", groupEn: "Agent & Harness Engineering", items: ["LangGraph (StateGraph / HITL / SqliteSaver)", "MCP Server / Client & Skills", "RAG (Milvus / BGE / 引用溯源与拒答)", "只读 NL2SQL & Graph-RAG", "Agent Eval / RSI 证据链", "OpenTelemetry OTLP & Langfuse"] },
    { groupZh: "端边轻量化与部署", groupEn: "Edge & Cloud Deployment", items: ["PyTorch / YOLOv8", "RKNN-Toolkit2 (INT8)", "TensorRT (FP16 / INT8 混合精度)", "L1 通道剪枝 / 知识蒸馏", "RTSP + FFmpeg 硬解码", "FastAPI / Docker / SSE"] },
    { groupZh: "语言、测试与图计算", groupEn: "Languages, Testing & Graph", items: ["Python / TypeScript / Asyncio", "Pytest / Vitest / DCO CI", "React / Vue", "SQLite3 / PostgreSQL / MySQL", "NetworkX / DGL / GNN", "Linux / Git / Cursor / Claude Code"] },
    { groupZh: "科研与商业交付素质", groupEn: "Research & FDE Delivery", items: ["端到端 PoC 到上线交付", "实验对照与消融设计", "IEEE TNSE (SCI 一区) 写作", "雅思 6.5", "团队统筹 (ENTJ)", "曾获国家一级短跑运动员"] }
  ],

  roadmapItems: [
    { time: "11月", nameZh: "MCP 多服务智能助手", nameEn: "MCP Multi-Service Assistant", descZh: "工具注册调用、会话记忆、多服务串联", repoUrl: "https://github.com/maokong-nb/mcp-multi-service-assistant" },
    { time: "12月初", nameZh: "Milvus RAG 私有知识库", nameEn: "Milvus Private RAG KB", descZh: "文档切分、Embedding、引用溯源与 30 题评测", repoUrl: "https://github.com/maokong-nb/rag-private-knowledge-base" },
    { time: "12月中", nameZh: "LangChain 多工具助手", nameEn: "LangChain Tool Agent", descZh: "API 调用、工具选择、失败重试与成功率记录", repoUrl: "https://github.com/maokong-nb/LangChain" },
    { time: "12月下旬", nameZh: "Mini-OpenClaw Harness & Campaign Studio", nameEn: "Mini-OpenClaw & Campaign Studio", descZh: "零框架 Agent Harness 与场序编排实验", repoUrl: "https://github.com/maokong-nb/mini-openclaw-harness" },
    { time: "1月初", nameZh: "Edge Device Ops Copilot", nameEn: "Edge Device Ops Copilot", descZh: "衔接边缘视觉实习：设备运维 Copilot 与告警工单", repoUrl: "https://github.com/maokong-nb/edge-device-ops-copilot" }
  ]
};
