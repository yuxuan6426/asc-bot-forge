# asc-bot-forge

**Forge clean, Chinese-localized Web Bots (local / LAN / multi-session online) and standalone Windows Desktop Bots from [`OpenMausBot`](https://github.com/milind-soni/OpenMausBot) (Apache-2.0) — featuring a 1+12 local & Chinese LLM preset matrix, dual-mode ASC 2.0 suite embedding (`link` / `vendor`), declarative third-party API/MCP connector SDK, expandable toolchain UI, and 5-gate zero-leak auditing.**

[简体中文](README.md) | English · [Live Product Site](https://yuxuan6426.github.io/asc-bot-forge/) · [llms.txt](site/llms.txt) · [Operator Guide](domain/guide.md) · [Apache-2.0 License](LICENSE) · [Reference Product: LiangRong Nexus](https://github.com/yuxuan6426/liangrong-nexus)

---

## Why `asc-bot-forge`

Packaging domain ASC skill suites into distributable desktop installers or public online Web bots repeatedly runs into four engineering hurdles:

- **Noisy Upstream UI Chrome**: Default upstream builds expose overseas-only provider flows, English UI leaks, and informal status copy that add friction for non-developer users.
- **Web vs. Desktop Capability Drift**: Upstream desktop automation relies on Electron GUI drivers, causing plain browser Web sessions to lose workspace file access and local tool execution.
- **Repetitive Third-Party Integration**: Every new external API (quantum cloud, financial data, search, ops panels) requires custom credential storage, masked status pills, live connectivity probes, and MCP wrappers.
- **Packaging & Multi-User Security Risks**: Windows installer builds and vendored skill bundles can accidentally include `.env` / `.local` state, while online shared Web deployments require per-tenant workspace isolation.

**`asc-bot-forge`** packages the battle-tested solution into a zero-dependency Node.js 24+ ASC 2.0 suite driven by a single declarative `bot-spec.json`:

![asc-bot-forge Declarative Bot Forging Architecture](assets/fig1-asc-bot-forge-architecture.svg)

---

## Key Capabilities

- **Clean UI & 1+12 Local/Chinese Model Preset Matrix** (`app/src/lib/bot-product.ts`, `app/src/lib/bot-providers.ts`)
  Prunes irrelevant upstream settings and brand leaks, pre-configures 1 local router preset (Ollama / LM Studio / vLLM) plus 12 major Chinese OpenAI-compatible platforms and custom gateways with live `/v1/models` discovery and one-click fleet model sync.
- **Dual-Mode ASC 2.0 Suite Embedding** (`domain/embed-asc.mjs`)
  Declare `ascSuites[]` in `bot-spec.json`: use `mode: "link"` to attach local ASC suites during development, or `mode: "vendor"` to cleanroom-copy suites into `embedded-skills/<suite>/` (stripping `.git`, `.local`, `.env*`, `node_modules` and recording SHA-256 digests) exposed through an allowlisted `run_asc_skill` MCP tool.
- **Declarative Third-Party Connector SDK** (`app/server/bot-connectors.ts`, `BotConnectorsPanel.tsx`)
  Extend bots without hand-editing core UI or backend code: `native-api` connectors auto-render masked credential cards (`tail xxxx`), live connectivity probe buttons, and zero-dependency HTTPS MCP tools; `external-mcp` entries register standalone `stdio` or `http` MCP servers.
- **Unified Confined MCP & Online Multi-Session Sandbox** (`app/server/bot-workspace-mcp.ts`)
  Decouples tool execution from Electron GUI for 100% Web/Desktop parity. In `online-web` or `hybrid` mode (`BOT_ONLINE_SANDBOX=1`), isolates every user under `sessions/<BOT_TENANT_ID>/workspace/` with `realpathSync` confinement, `.env` blocklists, and dynamic output secret scrubbing.

![Dual-Mode Confined MCP and Online Multi-Tenant Sandbox Architecture](assets/fig2-dual-mode-mcp-sandbox.svg)

---

## Flagship Best-Practice Reference: LiangRong Nexus (量融智枢)

**LiangRong Nexus** is the production reference product from which `asc-bot-forge` was distilled — proving end-to-end UI de-cluttering, the 13-platform local/domestic LLM matrix, 100% Web/Desktop parity via confined stdio MCP (9 tools), zero-dependency China Telecom Tianyan Quantum Cloud & Tushare Pro credential/probe connectors, expandable toolchain UI, and zero-leak Windows NSIS packaging:

- **Public Repository (GNU AGPL-3.0)**: https://github.com/yuxuan6426/liangrong-nexus
- **Live Product Site**: https://yuxuan6426.github.io/liangrong-nexus/
- **Standalone Windows Desktop Release (`v2.1.0`, zero-leak audited)**: https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0
- **Engineering Teardown & Case Bundle (Agent Letters)**: [Read Article](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/) · [Case Bundle](https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain)
- **In-Suite Mapping Guide & Reference Spec**: [`best-practice-liangrong-nexus.md`](domain/references/best-practice-liangrong-nexus.md) · [`liangrong-nexus-reference-spec.json`](domain/fixtures/liangrong-nexus-reference-spec.json)

---

## Quick Start

Prerequisites: Node.js `>= 24` and Git. Clone into a permanent workspace root (e.g. `D:\ASC\suites\asc-bot-forge` or `~/asc-bot-forge`):

```powershell
# 1. Clone into a permanent directory (avoid temporary folders)
git clone https://github.com/yuxuan6426/asc-bot-forge.git D:\ASC\suites\asc-bot-forge

# 2. Initialize local runtime and run all 6 built-in acceptance tests (including live stdio MCP subprocess & tenant sandbox tests)
node D:\ASC\suites\asc-bot-forge\asc.mjs pulse
node D:\ASC\suites\asc-bot-forge\asc.mjs audit

# 3. Initialize a starter bot-spec.json
node D:\ASC\suites\asc-bot-forge\domain\init-spec.mjs --out bot-spec.json --slug my-bot --name "NexusBot" --mode hybrid

# 4. Inject overlay modules and embed declared ASC suites into a target OpenMausBot workspace
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec bot-spec.json --target D:\my-bot

# 5. Run the 5-gate release & zero-leak audit
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-bot --spec bot-spec.json
```

### One-Sentence AI Coding Agent Prompt

Paste this prompt into Google Antigravity, Codex, Claude Code, or Cursor to install, verify, and forge a new bot automatically:

```text
Clone https://github.com/yuxuan6426/asc-bot-forge.git into a permanent root at D:\ASC\suites\asc-bot-forge (or ~/asc-bot-forge on macOS/Linux), run node asc.mjs pulse followed by node asc.mjs audit to verify all 6 acceptance tests pass, read domain/guide.md and domain/references/bot-spec-schema.md, generate a bot-spec.json for my project, and run apply-overlay.mjs plus audit-bot.mjs to produce a clean dual-mode Web and Windows Desktop bot.
```

---

## Repository Map

| Path | Role |
| :--- | :--- |
| `SKILL.md` · `GUIDE.md` · `asc.mjs` | Standard ASC 2.0 cell entrypoint, checkpoint runtime, and cross-host binding CLI |
| `domain/lib/` | Spec validator (`spec.mjs`), overlay generator (`render-overlay.mjs`), dual-mode embedder (`embed-asc.mjs`), and 5-gate auditor (`audit-bot.mjs`) |
| `domain/*.mjs` | Standalone CLIs (`init-spec`, `apply-overlay`, `embed-asc`, `audit-bot`) and `adapter.mjs` acceptance suite |
| `domain/references/` · `domain/okf/` | `bot-spec.json` contract, minimal 5-anchor OpenMausBot wiring guide, deployment guide, and OKF 0.3 field notes |
| `assets/` | Swiss Grid pure-vector architecture blueprints (SVG + 2× PNG) |

---

## License & Attribution

- Licensed under the **[Apache License 2.0](LICENSE)** so downstream open-source or commercial bot projects can reuse templates without copyleft friction.
- Built to customize upstream [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) (Apache-2.0); attribution is preserved in [`NOTICE`](NOTICE).
- Reference production product & case study: [`yuxuan6426/liangrong-nexus`](https://github.com/yuxuan6426/liangrong-nexus) · [Agent Letters Case Study](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/).
