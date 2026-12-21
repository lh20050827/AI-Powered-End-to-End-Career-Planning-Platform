# 🌌 Galaxy AI 智能求职平台

> 基于 **全栈国产化技术栈** 的 AI 驱动智能求职平台 —— 银河麒麟 V11 (LoongArch64) + 国产数据库 KingbaseES (KES) + 大模型 AI 能力。

[![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Vite%20%2B%20TypeScript-61DAFB)](https://react.dev)
[![Backend](https://img.shields.io/badge/Backend-Hono%20%2B%20tRPC-FF3E00)](https://hono.dev)
[![Database](https://img.shields.io/badge/Database-KingbaseES%20(KES)-0F4C81)](https://www.kingbase.com.cn)
[![Platform](https://img.shields.io/badge/Platform-银河麒麟%20V11%20%7C%20LoongArch64-005A9C)](https://www.kylinos.cn)
[![AI](https://img.shields.io/badge/AI-Kimi%20大模型-412991)](https://moonshot.cn)

---

## 📖 项目简介

**Galaxy（星河）AI 智能求职平台** 是一套面向求职者与招聘企业的全链路智能化系统。平台以「国产软硬件生态」为底座，深度融合大模型 AI 能力，覆盖 **简历智能分析 → 技能知识图谱 → 智能岗位推荐 → AI 模拟面试 → 职业路径规划 → 企业 ATS 招聘管理 → 平台运营监控** 的完整闭环。

项目严格遵循竞赛的国产化硬性要求：运行于 **银河麒麟 V11 操作系统 + 龙架构（LoongArch64）CPU + 国产关系型数据库 KingbaseES**，实现从底层硬件到上层应用的自主可控。

---

## ✨ 核心特性

- 🤖 **AI 简历智能分析**：上传 PDF/DOC/DOCX/TXT，自动解析技能、优势、短板与推荐岗位。
- 🕸️ **技能知识图谱可视化**：基于 2335 个技能节点 + 5000 条技能关系，力导向图呈现能力结构。
- 🎯 **智能岗位推荐（多维度匹配）**：综合技能覆盖、意向城市、居住城市等维度精准排序。
- 💬 **AI 模拟面试 + 即时评分**：自动生成技术 / 行为 / 场景 / 系统设计题，对回答给出 0–100 评分与改进建议。
- 🗺️ **职业路径规划**：基于 7 维度给出阶段性成长路线与技能补齐建议。
- 🏢 **企业端 ATS 招聘管理**：候选人筛选、面试安排、流程流转、数据报表一体化。
- 📊 **平台运营监控后台**：服务状态、数据库、用户 / 职位 / 投递 / 简历等全量数据看板。
- 🛡️ **全栈国产化部署**：银河麒麟 + LoongArch64 + KES，配套 Docker / systemd 部署方案。

---

## 🏗️ 系统架构

### 系统总体架构

![系统总体架构图](docs/images/系统总体架构图.svg)

### 智能招聘业务流程

![智能招聘业务流程图](docs/images/智能招聘业务流程图.svg)

---

## 🧩 技能知识图谱

基于真实职业数据集构建的技能关系网络，支持用户技能高亮、邻接子图提取与交互探索。

![技能知识图谱示意图](docs/images/技能知识图谱示意图.svg)

---

## 🚀 技术栈

| 层级 | 技术选型 |
|------|----------|
| 前端 | React 18 + Vite + TypeScript + Tailwind CSS + ECharts |
| 后端 | Hono + tRPC + Drizzle ORM |
| 数据库 | KingbaseES V9（兼容 PostgreSQL 协议） |
| AI 能力 | Kimi 大模型（moonshot-v1-8k） |
| 部署 | Docker / docker-compose / systemd + Nginx 反代 |
| 运行环境 | 银河麒麟 V11 (LoongArch64) |

---

## 🌐 三大入口

平台提供三个独立访问入口（前端 hash 路由）：

| 入口 | 地址 | 说明 |
|------|------|------|
| 个人端（求职者） | `/#/` | 简历分析、岗位推荐、模拟面试、能力图谱、职业路径 |
| 企业端 GALAXY | `/#/admin` | 招聘管理、候选人筛选、面试安排、数据报表 |
| 监控后台 | `/#/monitor` | 平台运行监控、数据库看板、全量数据管理 |

---

## ⚡ 快速开始（开发环境）

```bash
# 1. 克隆仓库
git clone https://github.com/lydianuonuo-deng/Galaxy-AI-Job-Platform.git
cd Galaxy-AI-Job-Platform

# 2. 安装依赖
npm install

# 3. 配置环境变量（参考 .env.example，填入 KES 密码与 Kimi API Key）
cp .env.example .env

# 4. 构建并启动
npm run build
npm run start        # 或 systemctl start ai-job-app
```

> 生产环境部署请参见下方「国产化部署」章节与 [部署文档](docs/软件安装包及部署文档.docx)。

---

## 🖥️ 国产化部署（银河麒麟 V11 + LoongArch64 + KES）

1. **准备环境**：龙架构 CPU + 银河麒麟 V11，安装 Node.js ≥ 20、KingbaseES V9。
2. **初始化数据库**：使用 KES 创建 `job_sdf` 库，导入 `sql/import_job_sdf.sql` 真实数据脚本。
3. **安装依赖与构建**：`npm install && npm run build`。
4. **配置环境变量**：`KES_PASSWORD`、`KIMI_API_KEY` 等写入 `.env`。
5. **启动服务**：`systemctl start kingbase ai-job-app nginx`。
6. **访问**：浏览器打开 `http://<服务器IP>:8081`。

详细步骤见 [软件安装包及部署文档](docs/软件安装包及部署文档.docx)。

---

## 📚 项目文档

| 文档 | 说明 |
|------|------|
| [01-软件功能需求分析文档](docs/01-软件功能需求分析文档.docx) | 需求背景、功能范围、用户角色 |
| [02-软件功能设计文档](docs/02-软件功能设计文档.docx) | 系统架构、模块设计、接口设计 |
| [03-软件产品说明书](docs/03-软件产品说明书.docx) | 产品功能使用说明 |
| [04-软件功能测试报告](docs/04-软件功能测试报告.docx) | 功能 / 兼容性 / 性能测试 |
| [软件安装包及部署文档](docs/软件安装包及部署文档.docx) | 安装、部署、国产化验证 |
| [AI智能匹配与能力图谱系统（PPT）](docs/AI%E6%99%BA%E8%83%BD%E5%8C%B9%E9%85%8D%E4%B8%8E%E8%83%BD%E5%8A%9B%E5%9B%BE%E8%B0%B1%E7%B3%BB%E7%BB%9F.pptx) | 项目演示 PPT |

### 架构与流程图

- [系统总体架构图](docs/images/系统总体架构图.svg)
- [智能招聘业务流程图](docs/images/智能招聘业务流程图.svg)
- [技能知识图谱示意图](docs/images/技能知识图谱示意图.svg)
- [国产化部署架构图](docs/images/国产化部署架构图.svg)
- [AI 分析处理流程图](docs/images/图4-1_AI分析处理流程图.svg)
- [技能图谱核心流程图](docs/images/图4-2_技能图谱核心流程图.svg)
- [核心实体 ER 关系图](docs/images/图5-1_核心实体ER关系图.svg)
- [接口调用关系图](docs/images/图6-1_接口调用关系图.svg)
- [部署架构框图](docs/images/图7-1_部署架构框图.svg)

---

## 📊 数据规模

平台基于 **Job-SDF 真实职业数据集** 构建：

| 数据项 | 规模 |
|--------|------|
| 技能节点（skill_nodes） | 2,335 |
| 技能关系（skill_edges） | 5,000 |
| 企业（companies） | 521 |
| 职位（jobs） | 1,999 |
| 用户 / 简历 / 投递 / 面试 | 演示数据，覆盖全流程阶段 |

---

## 📄 开源协议

本项目以 **MIT License** 开源，详见 [LICENSE](LICENSE) 文件。

---

## 👤 作者

- **Lydia Deng**
- GitHub：[@lydianuonuo-deng](https://github.com/lydianuonuo-deng)

---

> ⭐ 如果本项目对你有帮助，欢迎 Star 与 Fork，也欢迎在 Issue 中提出宝贵建议。
