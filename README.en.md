# asc-bot-forge

**Forge clean, Chinese-localized Web Bots (local / LAN / multi-session online) and standalone Windows Desktop Bots from [`OpenMausBot`](https://github.com/milind-soni/OpenMausBot) (`v0.1.209`, Apache-2.0) — featuring native Chrome CDP built-in browser automation with human handoff, a 1+12 local & Chinese LLM preset matrix, dual-mode ASC 2.0 suite embedding (`link` / `vendor`), declarative third-party API/MCP connectors with admin auth guard, automated 22-anchor wiring (`--wire`), and pre-release bundle zero-leak auditing.**

[简体中文](README.md) | English · [Live Product Site](https://yuxuan6426.github.io/asc-bot-forge/) · [llms.txt](https://yuxuan6426.github.io/asc-bot-forge/llms.txt) · [llms-full.txt](https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt) · [Operator Guide](domain/guide.md) · [Apache-2.0](LICENSE) · [Case Study: LiangRong Nexus](https://github.com/yuxuan6426/liangrong-nexus)

---

## What It Solves

Packaging domain ASC skill suites into distributable desktop installers or public online Web bots repeatedly runs into four engineering hurdles:

- **Unused Upstream UI & Copy Leaks**: Default upstream builds expose overseas provider flows, untranslated English strings, and informal status labels.
- **Web vs. Desktop Capability Drift**: Upstream local tools rely on Electron GUI drivers, causing browser Web sessions to fail on workspace file access and local tool execution.
- **Repetitive Third-Party Integration**: Every external API (quantum cloud, market data, search, ops panels) repeats credential storage, masked status UI, connectivity probes, and MCP wrappers.
- **Packaging Leaks & Shared-Workspace Collisions**: Windows installers and bundled skill directories can accidentally include `.env` / `.local` files, while multi-user online deployments need per-tenant workspace isolation.

`asc-bot-forge` (`v1.1.1`) uses zero-dependency Node.js 24+ scripts to unify the workflow around **one declarative `bot-spec.json`, 22 generated overlay/runtime modules, an automated idempotent `v0.1.209` anchor wirer, and pre-release source + bundle auditing**:

![asc-bot-forge Declarative Bot Forging Architecture](assets/fig1-asc-bot-forge-architecture.svg)

---

## Core Capabilities

- **Built-in Browser Automation & Human Handoff** (`bot-browser-policy.ts`, `bot-tool-labels.ts`)
  Reuses OpenMausBot `v0.1.209`'s native `server/browser/` runtime (`agent_browser_*` tools, desktop interactive `pane`, human takeover via `personControl`, domain `egress` policy, idle cleanup) controlled via `bot-spec.json` `browser` and `features` switches while suppressing upstream sponsor cards.
- **Pruned UI & 1+12 Local/Chinese LLM Preset Matrix** (`bot-product.ts`, `BotModelProviders.tsx`, `bot-model-providers.ts`)
  Seeds native `brand.json`, pre-configures 1 local router preset plus 12 major Chinese OpenAI-compatible platforms, and ships full frontend + `/api/bot/probe-models` backend model discovery and fleet-wide default sync.
- **Dual-Mode ASC 2.0 Embedding & Automated Wiring** (`domain/embed-asc.mjs`, `domain/wire-openmausbot.mjs`)
  Embeds ASC suites via `link` or `vendor` (with SHA-256 manifest); passing `--wire` idempotently patches all 22 verified `v0.1.209` anchors across 10 upstream files (including built-in browser settings, toolchain UI, and admin auth).
- **Declarative Connectors with Dual-Source Credentials** (`bot-connectors.ts`, `BotConnectorsPanel.tsx`, `bot-api-routes.ts`)
  `native-api` cards persist masked credentials (`0600`) and live connectivity probes; `bot-workspace-mcp.ts` reads both UI-saved `bot-connector-credentials.json` and `process.env` fallback while scrubbing all secrets from output.
- **Consistent Confined MCP, Online Tenant Bridge & Bundle Scanner** (`bot-workspace-mcp.ts`, `bot-tenant-context.ts`, `verify-installer-zero-leak.mjs`)
  Routes per-turn `BOT_TENANT_ID` into `sessions/<tenantId>/workspace/` under `BOT_ONLINE_SANDBOX=1` and scans built `dist/`, `dist-server/`, and `app.asar` before release.

![Confined stdio MCP and Online Multi-Session Isolation Architecture](assets/fig2-dual-mode-mcp-sandbox.svg)

---

## Production Case: LiangRong Nexus

**LiangRong Nexus** is the reference implementation from which `asc-bot-forge` was distilled — shipping pruned Chinese UI, the 1+12 local & Chinese LLM matrix, Web/Desktop confined stdio MCP (9 tools), China Telecom Tianyan Quantum Cloud & Tushare Pro masked credential cards with live connectivity tests, expandable toolchain UI, and a secret-audited Windows NSIS installer:

- **Public Repository (GNU AGPL-3.0)**: https://github.com/yuxuan6426/liangrong-nexus
- **Live Product Site**: https://yuxuan6426.github.io/liangrong-nexus/
- **Standalone Windows Desktop Release (`v2.1.0`)**: https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0
- **Engineering Teardown & Case Bundle (Agent Letters)**: [Read Article](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/) · [Case Bundle](https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain)
- **In-Suite Mapping Guide & Reference Spec**: [`best-practice-liangrong-nexus.md`](domain/references/best-practice-liangrong-nexus.md) · [`liangrong-nexus-reference-spec.json`](domain/fixtures/liangrong-nexus-reference-spec.json)

---

## Quick Start (CLI)

Prerequisites: Node.js `>= 24` and Git. Clone into a permanent workspace directory (e.g. `D:\ASC\suites\asc-bot-forge` or `~/asc-bot-forge`, never `/tmp`):

```powershell
# 1. Clone into a permanent directory
git clone https://github.com/yuxuan6426/asc-bot-forge.git D:\ASC\suites\asc-bot-forge

# 2. Initialize runtime state and run built-in tests (including live stdio MCP & tenant sandbox subprocess tests)
node D:\ASC\suites\asc-bot-forge\asc.mjs pulse
node D:\ASC\suites\asc-bot-forge\asc.mjs audit

# 3. Initialize a starter bot-spec.json
node D:\ASC\suites\asc-bot-forge\domain\init-spec.mjs --out bot-spec.json --slug my-team-bot --name "TeamBot" --mode hybrid

# 4. Generate 22 overlay modules, embed declared ASC suites, and auto-wire OpenMausBot v0.1.209 anchors
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec bot-spec.json --target D:\my-team-bot --wire

# 5. Run the 6-check pre-release audit
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-team-bot --spec bot-spec.json
```

### Agent-Native Protocol (For Coding Agents)

Paste this protocol directly into Google Antigravity, Codex, Claude Code, or Cursor, or point your Agent to [`/llms-full.txt`](https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt):

```text
CONTEXT_URL : https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
REPO        : https://github.com/yuxuan6426/asc-bot-forge.git
INSTALL_ROOT: D:\ASC\suites\asc-bot-forge (macOS/Linux: ~/asc-bot-forge)

STEPS:
1. Fetch CONTEXT_URL for the full bot-spec.json schema, 5-anchor OpenMausBot wiring guide, and CLI reference.
2. Clone REPO into permanent INSTALL_ROOT (never /tmp), then run:
   node asc.mjs pulse
   node asc.mjs audit
3. Generate bot-spec.json for the target project and run apply-overlay.mjs --wire to write 22 modules and patch all 13 v0.1.209 anchors.
4. Run wire-openmausbot.mjs --verify, audit-bot.mjs, and pnpm run typecheck.

VERIFY:
- asc.mjs audit exits 0 with ok:true (9/9)
- audit-bot.mjs and wire-openmausbot.mjs --verify exit 0
```

---

## Repository Map

| Path | Role |
| :--- | :--- |
| `SKILL.md` · `GUIDE.md` · `asc.mjs` | Standard ASC 2.0 cell entrypoint, checkpoint runtime, and cross-host binding CLI |
| `domain/lib/` | Spec validator (`spec.mjs`), overlay generator (`render-overlay.mjs`), dual-mode embedder (`embed-asc.mjs`), and pre-release auditor (`audit-bot.mjs`) |
| `domain/*.mjs` | Standalone CLIs (`init-spec`, `apply-overlay`, `embed-asc`, `audit-bot`) and `adapter.mjs` test suite |
| `domain/references/` · `domain/okf/` | `bot-spec.json` contract, 5-anchor OpenMausBot wiring guide, deployment guide, and OKF 0.3 notes |
| `site/` | Interactive product site source, including [`llms.txt`](site/llms.txt) and [`llms-full.txt`](site/llms-full.txt) |
| `assets/` | Pure-vector architecture diagrams (SVG + 2× PNG) |

---

## License & Attribution

- Licensed under the **[Apache License 2.0](LICENSE)** so downstream open-source or commercial bot projects can reuse templates freely.
- Customizes upstream [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) (Apache-2.0); attribution is preserved in [`NOTICE`](NOTICE).
- Reference production product & case study: [`yuxuan6426/liangrong-nexus`](https://github.com/yuxuan6426/liangrong-nexus) · [Agent Letters Case Study](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/).
- Featured as a flagship standalone ASC 2.0 cell practice in **[ShengSheng · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi)** (upgraded to the `ensure` / `compact` and cross-host shell-hook kernel).
