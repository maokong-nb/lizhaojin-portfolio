# 李兆晋 · Zhaojin Li | AI Systems, Edge Deployment & Agent Engineering Portfolio

> **广东工业大学物联网工程 '27（GPA 93.2/100，专业前 1%）→ 香港中文大学（深圳）通信工程硕士 '29**  
> **IEEE TNSE (SCI 一区) 第一作者** · **AI 解决方案 / 前线部署工程师 (FDE) / AI Agent 开发工程师**

---

## 核心工程交付矩阵（全部含可运行平台、Dockerfile 与自动化回归评测）

| 平台 / 开源仓库 | 核心技术栈与前沿亮点 | 闭环验证与实测指标 |
| :--- | :--- | :--- |
| **[EdgeVision FDE Copilot](https://github.com/maokong-nb/edge-vision-fde-copilot)** | RK3588 / Jetson 端侧轻量化 + **LangGraph 5 节点 HITL OTA** + **端云协同路由** + Runbook RAG + 集群只读 NL2SQL + Docker/K8s | `22ms → 8.5ms` (10路) · `0.41 → 0.81` 红外修复 · `94.5%` 带宽节省 · `3/3` 单测 & `5/5` FDE 评测 |
| **[AML Graph Copilot](https://github.com/maokong-nb/aml-graph-copilot)** | 五类洗钱图结构检测 + 60 天半衰期信任传播 + **LangGraph 5 节点 HITL**（`SqliteSaver` + `interrupt()`）+ **Graph-RAG 合规问答与越界拒答护栏**（`/api/query`）+ 2-Hop 资金链取证 + SAR JSON 导出 + Docker | `14/14` 核心命中 · `6.06×` 风险区分度 · `4/4` 单测 & `5/5` 合规评测通过（严守 100% 模拟数据边界） |
| **[MiniClaw Harness](https://github.com/maokong-nb/mini-openclaw-harness)** | **零框架手写 AgentLoop** · Context 预算裁剪 · 能力声明式权限策略（`ALLOW/ASK/DENY`）· 工作区副本沙箱 Diff 隔离 · AIoT RK3588 故障热修复闭环 · SSE 密钥脱敏 · 治理审计包导出 + Docker | `8/8` WebUI 单测 & `5/5` 安全治理评测通过 · 源码零污染隔离 |
| **[Campaign Studio (LangGraph RSI)](https://github.com/maokong-nb/campaign-studio)** | **5 节点 LangGraph StateGraph** 策略自进化 + `SqliteSaver` 检查点审计日志 + HITL `interrupt()` 审批门 + 消费者落地页（`/live`）+ Playwright 浏览器自动化验收 | 隐藏测试集 `9/12 → 12/12` · `32` 项 pytest 单测（含 `7` 项 subtests）全通过 |
| **[BayTransit Copilot](https://github.com/maokong-nb/bay-transit-agent)** | **MCP 3-Tool Server** + Pareto 多目标前沿求解 + 蒙特卡洛口岸延误仿真 + OpenStreetMap 交互路网 + Agent 延迟/Token 遥测 + 调度方案导出 + Docker | `32` 项单测 & `5/5` 在线评测通过（均耗时 `< 1 ms`） |
| **[Milvus Private RAG KB](https://github.com/maokong-nb/rag-private-knowledge-base)** | Milvus Lite + `bge-small-zh-v1.5` 中文向量检索 + 逐句引用溯源 + 越界拒答护栏 | `30` 题评测 `100%` 检索命中、`28/28` 答案命中、`2/2` 拒答 |

---

## 实机工作台可视化预览

| AML Graph Copilot（图风控 + LangGraph HITL + Graph-RAG） | MiniClaw Harness（零框架 AIoT 运维 + 沙箱 Diff） |
| :---: | :---: |
| ![AML Graph Copilot](assets/aml-copilot-main.png) | ![MiniClaw Harness](assets/harness-ui-main.png) |

| Campaign Studio（LangGraph 5 节点 RSI + SqliteSaver HITL） | BayTransit Copilot（MCP + Pareto + 蒙特卡洛 + OSM 路网） |
| :---: | :---: |
| ![Campaign Studio RSI](assets/campaign-rsi.png) | ![BayTransit Copilot](assets/bay-demo.png) |

---

## 本地运行作品集
```bash
python -m http.server 8766
```
访问 `http://127.0.0.1:8766/`（支持中英双语切换、浅色/深色模式、16:9 交互式截图画廊与一键打印 **FDE / Agent 开发一页简历**）。
