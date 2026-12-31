<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/fig1-asc-bot-forge-architecture-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/fig1-asc-bot-forge-architecture.svg" />
    <img alt="asc-bot-forge — Forge Branded Chinese Web & Windows Desktop Bots from OpenMausBot and ASC 2.0 Skill Cells" src="assets/fig1-asc-bot-forge-architecture.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/asc-bot-forge/">Live Product Site</a> · <a href="domain/guide.md">Operator Guide</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 v2.2" src="https://img.shields.io/badge/Protocol-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="OpenMausBot v0.1.209" src="https://img.shields.io/badge/Base-OpenMausBot%20v0.1.209-1E3A5F?style=flat-square" />
  <img alt="Node.js 24+ Zero-Dep" src="https://img.shields.io/badge/Node.js-24%2B%20Zero--Dep-0F172A?style=flat-square" />
  <img alt="Apache-2.0 License" src="https://img.shields.io/badge/License-Apache--2.0-334155?style=flat-square" />
</p>

---

> **"Develop on ASC 2.0 skill cells; ship a zero-prerequisite desktop or web bot to end users."**
>
> **Packaging complex engineering or scientific agent skills into a polished app for non-technical users usually burns more time on UI localization, model/API panels, browser handoff, multi-tenant sandboxes, and leak-free Windows installers than on the core domain logic itself.**

**`asc-bot-forge` (`v1.1.2` · upgraded to ASC v2.2 contract kernel)** uses zero-dependency Node.js 24+ standard libraries to turn [`OpenMausBot`](https://github.com/milind-soni/OpenMausBot) (`v0.1.209`, Apache-2.0) + your local ASC 2.0 cells into clean Chinese-localized Web Bots (local / LAN / multi-session online) and standalone Windows installers from **one declarative `bot-spec.json` + 22 Overlay modules + idempotent 22-anchor wiring + 6-gate zero-leak auditing**.

## Why Use It? Five Concrete Benefits

- **1. Upstream UI clutter & untranslated copy → Clean branded product**
  Generates `brand.json` and 22 localized overlay modules from `bot-spec.json`, stripping overseas promos automatically so declarative customization survives upstream rebases cleanly.
- **2. Repeated LLM & third-party API plumbing → Auto-generated settings & health checks**
  Ships a 1+12 local & Chinese LLM matrix plus declarative `native-api` connectors (`0600` credential store + masked UI probes) with UI-first / env-fallback loading and automatic output scrubbing.
- **3. Web vs. Desktop tool drift → One stack for desktop & web**
  Reuses native Chrome CDP browser automation (with human login/CAPTCHA handoff) + unified confined `stdio` MCP and `BOT_TENANT_ID` sandboxing so public multi-user sessions stay strictly isolated.
- **4. Multi-skill path breakage or `.env` leaks in installers → Zero-prereq contract resolution + zero-leak gate**
  `embed-asc.mjs` records SHA-256 + `exports/consumes` in `link`/`vendor` modes, auto-injects `ASC_SUITE_MAP` for bare-PC offline `asc.mjs resolve`, and scans `dist/` and `app.asar` before release.
- **5. Hard to verify or reuse across coding agents → Zero-drift forging across harnesses**
  Itself a standalone ASC 2.0 v2.2 cell supporting `asc.mjs ensure`, `audit`, `contract`, and `compact` with identical deterministic CLI behavior across Antigravity, Codex, and Claude Code.

## AI-Native One-Click Entry (Paste into Any Coding Agent)

Paste the prompt below into **Antigravity / Codex / Claude Code / Cursor** (or pass [`/llms-full.txt`](https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt)):

```text
Use asc-bot-forge (ASC 2.0 v2.2 cell) to forge a branded Web / Windows Desktop Bot based on OpenMausBot v0.1.209.

[Reference Paths]
- Repository: https://github.com/yuxuan6426/asc-bot-forge
- Full Machine Spec: https://yuxuan6426.github.io/asc-bot-forge/llms-full.txt
- Operator Guide: https://github.com/yuxuan6426/asc-bot-forge/blob/main/domain/guide.md
- Reference Case Study: https://github.com/yuxuan6426/asc-bot-forge/blob/main/domain/references/best-practice-liangrong-nexus.md

[Steps]
1. Clone into a permanent directory (Windows: D:\ASC\suites\asc-bot-forge; macOS/Linux: ~/ASC/suites/asc-bot-forge—never /tmp) and run:
   node asc.mjs pulse
   node asc.mjs audit
   node asc.mjs contract
2. Once 10/10 acceptance checks pass, confirm my brand name, ASC suites to embed, browser policy, and connectors, then generate bot-spec.json.
3. Run domain/apply-overlay.mjs --spec bot-spec.json --target <target-dir> --wire to emit all 22 overlay modules and apply all 22 idempotent anchors.
4. Verify with wire-openmausbot.mjs --verify, audit-bot.mjs, and pnpm run typecheck before reporting deliverables.
```

## How It Works (Confined MCP & Multi-Tenant Architecture)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/fig2-dual-mode-mcp-sandbox-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/fig2-dual-mode-mcp-sandbox.svg" />
    <img alt="Confined stdio MCP and online multi-tenant workspace isolation architecture" src="assets/fig2-dual-mode-mcp-sandbox.svg" width="90%" />
  </picture>
</p>

1. **Single Spec, 22 Wired Anchors**: `bot-spec.json` declares branding, model presets, browser egress policy, connectors, and ASC suites; `apply-overlay.mjs --wire` generates 22 modules and patches 22 marked anchors (including `ownerOrAdmin` guards) idempotently.
2. **Dual-Mode ASC Embedding & `ASC_SUITE_MAP` Injection**: `embed-asc.mjs` records SHA-256 digests and `exports / consumes` contracts across `link` and `vendor` modes, while `bot-workspace-mcp.ts` injects `ASC_SUITE_MAP` automatically for offline cross-cell `asc.mjs resolve`.
3. **Zero-Leak Release Gate**: `audit-bot.mjs` and `scripts/verify-installer-zero-leak.mjs` scan compiled outputs and `app.asar` to block credentials or local paths before publishing.

## Real Production Case: LiangRong Nexus

**[LiangRong Nexus](https://github.com/yuxuan6426/liangrong-nexus)** (GNU AGPL-3.0) demonstrates the full workflow end to end—1+12 model matrix, 9 unified confined MCP tools, Tianyan Quantum Cloud & Tushare Pro masked credential cards, and verified Windows installer shipping:

- **Live Product Site**: https://yuxuan6426.github.io/liangrong-nexus/ · **Installer**: [v2.1.0 Release](https://github.com/yuxuan6426/liangrong-nexus/releases/tag/v2.1.0)
- **Engineering Postmortem**: [Agent Letters Article](https://yuxuan6426.github.io/agent-letters/posts/web-desktop-unified-mcp-toolchain/) · [Case Bundle](https://github.com/yuxuan6426/agent-letters/tree/main/cases/web-desktop-unified-mcp-toolchain)
- **In-Repo 1:1 Reference**: [best-practice-liangrong-nexus.md](domain/references/best-practice-liangrong-nexus.md) · [liangrong-nexus-reference-spec.json](domain/fixtures/liangrong-nexus-reference-spec.json)

## 3-Minute Quickstart (Node.js 24+ & Git, Zero External Deps)

```powershell
# 1. Clone to a fixed root and pass all 10 built-in acceptance checks
git clone https://github.com/yuxuan6426/asc-bot-forge.git D:\ASC\suites\asc-bot-forge
node D:\ASC\suites\asc-bot-forge\asc.mjs pulse
node D:\ASC\suites\asc-bot-forge\asc.mjs audit
node D:\ASC\suites\asc-bot-forge\asc.mjs ensure

# 2. Generate bot-spec.json and wire all 22 overlay modules
node D:\ASC\suites\asc-bot-forge\domain\init-spec.mjs --out bot-spec.json --slug my-team-bot --name "Team Desk" --mode hybrid
node D:\ASC\suites\asc-bot-forge\domain\apply-overlay.mjs --spec bot-spec.json --target D:\my-team-bot --wire

# 3. Run pre-release security, wiring & zero-leak audit
node D:\ASC\suites\asc-bot-forge\domain\audit-bot.mjs --target D:\my-team-bot --spec bot-spec.json
```

## Documentation

- **[SKILL.md](SKILL.md)** · **[GUIDE.md](GUIDE.md)** · **[ASC-RUN.md](ASC-RUN.md)** · **[asc.mjs](asc.mjs)** — Standard ASC 2.0 v2.2 cell entry, `ensure` / `compact` / `contract` CLI
- **[domain/guide.md](domain/guide.md)** · **[domain/references/](domain/references/)** — `bot-spec.json` contract, OpenMausBot wiring & release playbook
- **`domain/*.mjs`** · **`domain/lib/`** — `init-spec`, `apply-overlay`, `embed-asc`, `wire-openmausbot`, `audit-bot` CLIs & libs
- **[site/llms.txt](site/llms.txt)** · **[site/llms-full.txt](site/llms-full.txt)** — Machine-readable specs for Coding Agents
- **[assets/](assets/)** — Adaptive light/dark pure-vector architecture figures (`fig1`, `fig2`)

## License & Ecosystem

- **License**: **[Apache License 2.0](LICENSE)** (upstream [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) attribution preserved in [NOTICE](NOTICE)).
- **Ecosystem**: Featured flagship standalone ASC 2.0 cell practice in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** (synced with `ensure` / `compact` / `contract` / `resolve` and cross-host shell-hook kernel).
