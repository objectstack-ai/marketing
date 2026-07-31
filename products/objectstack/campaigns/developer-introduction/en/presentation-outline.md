# ObjectStack Product Capabilities Presentation — Open-Source Developer Edition

> **Locale:** `en` (matching the website locale code)
>
> **Status:** v2 (2026-07-31) — a 15–20 minute developer introduction. It leads with deliverable business capabilities and is maintained separately from the browser-first ObjectOS story.
>
> **Audience:** Developers, AI engineering teams, DevTools teams, and solution builders who use Claude Code or another coding agent to build business software.
>
> **Core takeaway:** ObjectStack is a free, Apache-2.0 AI-native business backend. With Claude Code, developers deliver a governed business application—not merely CRUD pages—with data, interfaces, automation, permissions, analytics, integrations, and MCP.

## Communication goal and product boundary

By the end of the presentation, developers should be able to name what ObjectStack
can deliver: data models, business interfaces, workflows and approvals, permissions
and audit, dashboards, integrations, and AI tools. They should want to create a first
application with Claude Code in their own repository. These capabilities are not
scattered across a database, admin pages, and an agent wrapper; they become typed,
verifiable, deployable metadata that the team owns.

This material covers ObjectStack only:

- **Free, open source, Apache-2.0.** The protocol, CLI, runtime, and Console are in the open repository. Developers choose their model, keys, and deployment location.
- **Code first, Claude Code first.** The primary authoring route is to express the requirement in a Git repository, then let Claude Code—or Cursor, Copilot, or another coding agent—write typed metadata.
- **The browser is for verification and operation.** Console displays the real application for developers to inspect, review, and run. It is not positioned here as a browser-based AI builder.
- **ObjectOS is out of scope.** ObjectOS’s browser `ask` / `build` experience, conversations, and commercial capabilities belong in a separate end-customer presentation.

## The one-sentence story

> **In your own repository, use Claude Code to turn business requirements into governed metadata; ObjectStack delivers a deployable business application with data, interfaces, automation, permissions, analytics, integrations, and MCP.**

Recommended narrative: **show what a complete business system can do first → unpack data, interfaces, automation, permissions, analytics, and integrations → explain how Claude Code delivers those capabilities safely → show developers how to begin.**

## Recommended slide sequence

| Slide | Title (ready to use) | Audience takeaway | Essential content | Suggested visual |
| --- | --- | --- | --- | --- |
| 1 | **ObjectStack: Deliver complete business applications with Claude Code** | Developers get a free, self-hostable business application runtime—not a CRUD scaffolder. | State “Free · Apache-2.0 · self-host anywhere”; preview that data, interfaces, automation, permissions, analytics, integrations, and MCP come from one set of definitions. | A minimal title composition showing the relationship between a repository, runtime, and AI agent. |
| 2 | **One customer ticketing system spans the full chain of business software** | ObjectStack can operate a real business process from intake through action, analysis, and collaboration. | Use Ticket: public form or API creates it → customer, attachment, and SLA are related → routing and escalation → permissioned work UI → management reporting → external notification → AI-assisted action. Return to this scenario throughout the deck. | One ticket lifecycle, not a wall of feature icons. |
| 3 | **Claude Code turns requirements into reviewable business definitions** | Developers state the business intent; AI writes typed metadata that stays in their Git repository. | `npm create objectstack` provides skills and `AGENTS.md`; objects, fields, relationships, actions, views, flows, and permissions are expressed in Zod/TypeScript and enter ordinary diffs and code review. | Developer → Claude Code → metadata diff. |
| 4 | **The data model delivers relationships, calculations, and quality rules—not just fields** | Model connected business entities such as customers, tickets, and orders rather than isolated tables. | 40+ field types; one-to-many, master-detail, many-to-many, and hierarchical relationships; formulas and rollups; required and format checks, cross-field validation, valid state transitions, and history tracking. | Ticket → Customer → SLA / activity / attachment relationship map, with calculation and validation callouts. |
| 5 | **One data model becomes forms, boards, calendars, Gantt charts, and search** | Developers declare the interface; operators get an experience suited to the work. | Sectioned and wizard forms, conditional fields, inline details; table, board, calendar, Gantt, map, timeline, tree, and chart views; filtering, saved views, and global search. | The same Tickets shown as a table, board, and calendar. |
| 6 | **The platform runs workflows, reminders, and approvals so work does not rely on memory** | Business operations become observable, iterative runtime capability. | Five trigger types: record change, schedule, relative date, manual start, and external system; branching, parallel work, wait, loop, notifications, and external calls; multi-step approval, parallel sign-off, record locking, and SLA escalation. | High-priority Ticket: create → assign → overdue escalation → manager approval → notification. |
| 7 | **Permissions and audit apply to every UI, API, and AI access** | Governance is built into the application rather than reimplemented per endpoint. | Four layers: object operations, data scope, record sharing, and field-level security; hidden fields disappear together from UI, reports, and API responses; audit and Explain answer who did what and why they could see it. | People, API, and MCP converge at one Policy + Audit gate. |
| 8 | **Operators get live dashboards and reusable reports, not another export to assemble** | Analysis shares the same data definition and permission model as the application. | Nearly 20 chart types including KPI, trend, funnel, and pivot; runtime filters and period comparison; detail, summary, matrix, cross-object reports, and scheduled email digests. | Ticket SLA, backlog, and resolution-trend dashboard, emphasizing role-aware filtering. |
| 9 | **The application can connect existing systems—and serve as their business backend** | Adopt it incrementally without a one-time replacement of existing systems. | Generated REST and realtime APIs, import/export, outbound webhooks, inbound triggers, Slack/REST connectors, declarative OpenAPI/MCP connections, and external-database federated queries. | Website, ERP, Slack, and external data sources connected to ObjectStack. |
| 10 | **Every completed application can expose governed tools to the AI you choose** | AI operability rests on business definitions, not a separate temporary wrapper. | Built-in `/api/v1/mcp`; Claude Code, Claude Desktop, Cursor, or any MCP client reads permitted data; business actions run only after explicit opt-in and reuse slide 7’s permission and audit model. | MCP client → ObjectStack → permission check → Ticket action loop. |
| 11 | **Validation gates and portable artifacts let AI-assisted delivery enter production** | AI development speed does not require runtime risk or deployment lock-in. | `os validate` rejects incorrect schemas, expressions, references, and bindings; `os build` produces a portable artifact; deploy locally, with Docker or Kubernetes, or on team-controlled infrastructure; choose the model and credentials. | Validation failure → fix → build artifact → team-controlled infrastructure. |
| 12 | **Begin with one object, one workflow, and one AI action** | A minimum pilot can prove both the development experience and business value. | Create a repository → define Ticket or Order with Claude Code → add one view, one automation, and one permission rule → `os validate` → verify in Console → connect MCP. CTA: `npm create objectstack@latest my-app`. | A five-step start checklist ending in the running application. |

## Demonstration principles

- **Show business capability before explaining the mechanism.** Slide 2 shows a full ticket lifecycle, then each following slide unpacks a deliverable capability. Do not lead with architecture alone.
- **Carry one realistic object through the deck.** Choose Ticket, Order, or Customer. Use that same object in data, forms, boards, automation, reporting, API, and MCP examples.
- **Demonstrate the repository, not a browser AI builder.** Claude Code, the Git diff, validation output, and local Console together prove the development loop. Do not position Studio as ObjectStack’s main browser authoring surface.
- **Show a verifiable loop first.** The emphasis is requirement → metadata → validate → real UI/API/MCP, not an unscripted code-generation stunt.
- **Use MCP to establish business operability only.** Do not claim an embedded online chat or browser builder; the open-source edition is BYO-AI.

## Sources and upkeep

| Topic | Authoritative source |
| --- | --- |
| Open-source scope, Apache-2.0, developer-owned metadata, and self-hosting | [ObjectStack README](https://github.com/objectstack-ai/objectstack#objectstack) |
| Claude Code authoring, validation gates, and the Console verification loop | [Build with Claude Code](https://objectstack.ai/docs/getting-started/build-with-claude-code) |
| Data modeling, relationships, calculations, and data quality | [Manage Business Data](https://objectstack.ai/docs/capabilities/data) and [Forms & Data Quality](https://objectstack.ai/docs/capabilities/forms) |
| Forms, views, search, and business interfaces | [Views — See Data Your Way](https://objectstack.ai/docs/capabilities/views) and [Forms & Data Quality](https://objectstack.ai/docs/capabilities/forms) |
| Triggers, flows, approvals, and SLA | [Automation](https://objectstack.ai/docs/capabilities/automation) and [Approvals](https://objectstack.ai/docs/capabilities/approvals) |
| Permissions, data scope, field security, and audit | [Permissions — Who Sees What](https://objectstack.ai/docs/capabilities/permissions) |
| Dashboards, reports, and metrics | [Analytics & Dashboards](https://objectstack.ai/docs/capabilities/analytics) |
| API, webhooks, connectors, external data, and import/export | [Integrations & Everyday Work](https://objectstack.ai/docs/capabilities/integrations) |
| BYO-AI, MCP, and the ObjectOS boundary | [ObjectStack AI Overview](https://objectstack.ai/docs/ai) |
| Portable artifacts and self-hosted deployment | [Self-Hosted Deployment](https://objectstack.ai/docs/deployment/self-hosting) |

When changing ObjectStack’s public capabilities, CLI workflow, or product boundary,
update the authoritative sources above before synchronizing this outline. The ObjectOS
browser-development story belongs in a separate document and should not be added here
as a compromise.
