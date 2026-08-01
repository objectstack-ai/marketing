# ObjectStack 产品功能介绍 PPT 大纲 — 开源开发者版

> **语言：** `zh-Hans`（与官网语言代码一致）

> **状态：** v5（2026-08-01）— 面向开发者的 15–20 分钟产品介绍；以可交付的业务功能为主体，与浏览器端的 ObjectOS 产品叙事分开维护。演示以客户与商机生命周期贯穿，使核心界面都能来自持续维护的 HotCRM Demo。
>
> **受众：** 用 Claude Code 或其他 coding agent 构建业务软件的开发者、AI 工程团队、DevTools 团队和解决方案开发商。
>
> **核心结论：** ObjectStack 是免费、Apache-2.0 的 AI-native business backend。开发者通过 Claude Code 交付的不是一组 CRUD 页面，而是一套含数据、界面、流程、权限、报表、集成与 MCP 的受治理业务应用。

## 沟通目标与产品边界

到演示结束，开发者应能具体说出 ObjectStack 能交付什么：从数据模型、业务界面和流程审批，到权限审计、仪表板、系统集成与 AI 工具；并愿意在自己的仓库中用 Claude Code 创建第一个应用。它们不再散落在数据库、后台页面和 agent wrapper 中，而是成为自己拥有、可验证、可部署的类型化元数据。

这份材料只介绍 ObjectStack：

- **免费、开源、Apache-2.0。** 协议、CLI、运行时和 Console 都在开放仓库中；开发者自行选择模型、密钥和部署位置。
- **代码优先、Claude Code 优先。** 主要创作路径是在 Git 仓库中描述需求，由 Claude Code（或 Cursor、Copilot 等 coding agent）编写类型化元数据。
- **浏览器用于验证与运营。** Console 展示真实应用，供开发者检查、反馈和运行；它不是本材料的“浏览器内 AI 搭建”卖点。
- **不包含 ObjectOS。** ObjectOS 的浏览器端 `ask` / `build` 体验、会话和商业化能力属于单独的最终客户版 PPT。

## 一句话叙事

> **在自己的仓库中，用 Claude Code 把业务需求写成受治理的元数据；ObjectStack 交付包含数据、界面、流程、权限、报表、集成和 MCP 的可部署业务应用。**

建议的叙事顺序：**先看一个完整业务系统能做什么 → 逐层展开数据、界面、流程、权限、分析与集成 → 解释 Claude Code 如何安全交付这些能力 → 开发者如何开始。**

## 建议页序

| 页码 | 页面标题（可直接作为标题） | 页面要传达的结论 | 核心内容 | 建议画面 |
| --- | --- | --- | --- | --- |
| 1 | **ObjectStack：用 Claude Code 交付完整业务应用** | 开发者得到的是可免费自部署的业务应用运行时，不是一组 CRUD 脚手架。 | 标明“免费 · Apache-2.0 · self-host anywhere”；预告数据、界面、流程、权限、报表、集成与 MCP 都由同一份定义驱动。 | 极简标题页：代码仓库、运行时与 AI agent 的关系。 |
| 2 | **一个客户与商机生命周期，覆盖业务软件的完整链条** | ObjectStack 能让真实营收流程从客户背景到行动、分析和协作持续运行。 | 以 Customer + Opportunity 为例：线索、表单或 API 创建销售信号 → 关联客户、联系人、活动、产品与业务活动 → 资格审查与按阶段协作 → 报价与审批 → 权限化销售工作区 → 销售管道报表 → 外部通知 → AI 辅助执行。后续页面均回到此场景。 | 一条从客户到商机的生命周期，而不是功能图标墙。 |
| 3 | **Claude Code 把需求写成可审查的业务定义** | 开发者描述业务意图，AI 编写类型化元数据，结果保留在自己的 Git 仓库。 | `npm create objectstack` 提供 skills 与 `AGENTS.md`；对象、字段、关系、动作、视图、流程和权限以 Zod/TypeScript 定义，进入正常 diff 与代码审查。 | 开发者 → Claude Code → 元数据 diff 的协作图。 |
| 4 | **数据模型不止字段：关系、计算和质量规则都随应用交付** | 可以建模客户、商机、报价和营销活动等相连的业务实体，而非孤立表格。 | 40+ 字段类型；一对多、主从、多对多与层级关系；公式与汇总；必填、格式、跨字段校验、合法阶段流转和历史追踪。 | HotCRM 战略客户 360 运行界面，配合关系、计算和质量规则的说明。 |
| 5 | **同一份商机数据，适配不同工作方式** | 看板让团队按阶段协作，并可将拖动操作直接转化为业务状态变更。 | 商机管道按阶段组织；筛选、保存视图与批量操作围绕不同角色的工作重点展开。 | HotCRM 销售流水线看板。 |
| 6 | **所有关键字段，都在一个工作区** | 表格是信息密集型业务盘点的主界面，而非看板的附属视图。 | 以账户数据为例，在同一工作区完成筛选、排序、分组、列配置与导出。 | 全尺寸 HotCRM 客户数据表格。 |
| 7 | **让每个计划，占据正确的时间** | 日历把日期导向的营销、拜访和交付计划直接放进团队节奏。 | 以营销活动为例，按月、周或日安排活动并识别冲突与空档。 | 全尺寸 HotCRM 营销活动日历。 |
| 8 | **让并行工作，排成可执行的节奏** | 甘特图让团队同时看见并行任务、时间跨度和排期关系。 | 以项目与活动为例，围绕时间轴编排计划并协调协作节奏。 | 全尺寸 HotCRM 甘特图。 |
| 9 | **流程、提醒和审批由平台执行，不再依赖人工记忆** | 业务流程是可观察、可迭代的运行时能力。 | 记录变化、定时、相对日期、人工发起、外部系统五类触发；分支、并行、等待、循环、通知和外部调用；多级审批、会签、锁定和升级。 | 高价值商机：创建 → 分派 → 停滞商机提醒 → 商务审批 → 通知的短流程。 |
| 10 | **权限和审计覆盖界面、API 与 AI 的每一次访问** | 数据治理被编入应用，而不是由每个接口重复实现。 | 对象操作权限、数据范围、记录共享、字段级安全四层控制；字段隐藏会从 UI、报表和 API 响应中一并移除；审计和 Explain 用于追溯“谁做了什么、为什么能看到”。 | 人、API、MCP 汇入同一个 Policy + Audit 关卡。 |
| 11 | **运营人员获得实时仪表板和可复用报表，而不是导出后再拼表** | 业务分析与权限模型共用同一数据定义。 | KPI、趋势、漏斗、透视表等近 20 类图表；运行时筛选、周期比较；明细、汇总、矩阵、跨对象报表与定时邮件摘要。 | 销售管道、预测和收入趋势仪表板，突出角色过滤。 |
| 12 | **应用能接入已有系统，也能成为其他系统的业务后端** | 可渐进接入，不要求一次性替换现有系统。 | 自动生成 REST 与实时 API、导入导出、出站 Webhook、入站触发、Slack/REST 连接器、OpenAPI/MCP 声明式连接和外部数据库联邦查询。 | 网站、ERP、Slack、外部数据源与 ObjectStack 的连接图。 |
| 13 | **每个完成的应用都能向你选择的 AI 暴露受控工具** | AI 可操作性建立在业务定义上，而非另写一层临时 wrapper。 | 内建 `/api/v1/mcp`；Claude Code、Claude Desktop、Cursor 或任意 MCP client 可读取许可的数据；业务 action 仅显式 opt-in 后执行，并复用第 10 页的权限与审计。 | MCP client → ObjectStack → 权限检查 → 商机 action 的闭环。 |
| 14 | **验证门和可移植产物让 AI 交付能进入生产** | AI 开发速度不会以运行时风险和部署锁定为代价。 | `npm run validate` 拒绝错误 schema、表达式、引用与绑定；`os build` 形成可移植产物；本地、Docker、Kubernetes 或自有基础设施可部署，模型与密钥由团队选择。 | 验证失败 → 修复 → 构建产物 → 自有基础设施。 |
| 15 | **从一个对象、一条流程和一个 AI action 开始** | 最小试点就能验证开发体验与业务价值。 | 创建仓库 → 用 Claude Code 定义 Customer/Opportunity → 添加一个视图、一个自动化和一个权限规则 → `npm run validate` → 在 Console 验证 → 连接 MCP。结尾 CTA：`npm create objectstack@latest my-app`。 | 五步起步清单和最终运行画面。 |

## 演示原则

- **先看业务功能，再解释技术机制。** 第 2 页先展示一条完整的客户到商机链，随后每页拆开一个已经能交付的能力，避免“只有架构、没有产品”的叙事。
- **用一条真实生命周期贯穿。** 以 Customer 和 Opportunity 为主实体，Quote、Campaign 与 Activity 为辅助记录；数据、表单、看板、流程、报表、API 与 MCP 都复用这条业务链。
- **演示仓库，而不是浏览器 AI 搭建器。** Claude Code、Git diff、验证输出与本地 Console 共同证明开发闭环；不要把 Studio 讲成 ObjectStack 的主要浏览器创作入口。
- **先展示可验证的闭环。** 重点是“需求 → 元数据 → validate → 实际 UI/API/MCP”，不是让模型即兴生成代码的炫技。
- **MCP 只证明业务可操作性。** 不宣传 ObjectStack 提供内置在线聊天或浏览器内 Builder；开放版是 BYO-AI。

## 内容依据与维护

| 主题 | 权威来源 |
| --- | --- |
| 开源范围、Apache-2.0、开发者拥有元数据与自部署 | [ObjectStack README](https://github.com/objectstack-ai/objectstack#objectstack) |
| Claude Code 创作、验证门和 Console 验证闭环 | [Build with Claude Code](https://objectstack.ai/docs/getting-started/build-with-claude-code) |
| 数据建模、关系、计算和数据质量 | [Manage Business Data](https://objectstack.ai/docs/capabilities/data) 与 [Forms & Data Quality](https://objectstack.ai/docs/capabilities/forms) |
| 表单、视图、搜索和业务界面 | [Views — See Data Your Way](https://objectstack.ai/docs/capabilities/views) 与 [Forms & Data Quality](https://objectstack.ai/docs/capabilities/forms) |
| 触发器、流程、审批和 SLA | [Automation](https://objectstack.ai/docs/capabilities/automation) 与 [Approvals](https://objectstack.ai/docs/capabilities/approvals) |
| 权限、数据范围、字段安全与审计 | [Permissions — Who Sees What](https://objectstack.ai/docs/capabilities/permissions) |
| 仪表板、报表和指标 | [Analytics & Dashboards](https://objectstack.ai/docs/capabilities/analytics) |
| API、Webhook、连接器、外部数据与导入导出 | [Integrations & Everyday Work](https://objectstack.ai/docs/capabilities/integrations) |
| BYO-AI、MCP 与 ObjectOS 的内置 AI 边界 | [ObjectStack AI Overview](https://objectstack.ai/docs/ai) |
| 可移植产物与自托管部署 | [Self-Hosted Deployment](https://objectstack.ai/docs/deployment/self-hosting) |

更新 ObjectStack 的开放能力、CLI 工作流或产品边界时，先更新上述权威来源，再同步此大纲。ObjectOS 的浏览器开发叙事将另立文档，不在此处补充或折衷。
