<!--
# ==============================================================================
# 🛡️ THE GUILD & THE RED CELL — REPOSITORY DOCUMENTATION
# ------------------------------------------------------------------------------
# Description: Overview, comic intro & how-to, architecture, roster & governance
# Warning:     ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created:     2026-12-04
# Platform:    Cross-Platform
# Owner:       Matthew Evans
# ==============================================================================
-->

<div align="center">
  <img src="assets/hero/crt-homelab.png" alt="SecUnit Sheepishly Presents... The Guild &amp; The Red Cell" width="100%" />
</div>

# The Guild & The Red Cell

A multi-agent orchestration configuration pairing **The Guild** (architecture and engineering) with **The Red Cell** (independent, strictly read-only adversarial and InfoSec review).

By separating implementation from verification across distinct models, system prompts, and least-privilege Bifrost Virtual MCP endpoints, no agent can approve its own code or bypass security and correctness gates.

---

<a id="comic"></a>

## 📖 Issue #1: Why & How-To (Turn the Page!)

<div align="center">

**Page 1 of 6 — _04:00 AM in the Homelab_**

<a href="docs/comic/page-02.md#comic">
  <img src="assets/comic/page-01.png" alt="Comic Page 1: 04:00 AM in the Homelab — SecUnit facepalms as a solo bot rubber-stamps LGTM on a smoking terminal" width="560" />
</a>

<p align="center">
  <img src="assets/comic/ui/btn-prev-disabled.svg" alt="First page" height="44" />
  <img src="assets/comic/ui/badge-page-01.svg" alt="Page 1 of 6" height="44" />
  <a href="docs/comic/page-02.md#comic"><img src="assets/comic/ui/btn-next.svg" alt="Turn to Page 2" height="44" /></a>
</p>
<p align="center">
  <a href="https://srematt.github.io/the-guild-and-the-redcell/#page-1"><img src="assets/comic/ui/btn-3d-reader.svg" alt="Open interactive 3D and touch-swipe comic reader" height="44" /></a>
</p>

</div>

> **04:00 AM, Node 1:** Letting a single coding agent write a feature, write its own tests, and cheerfully shout _"LGTM!!"_ on its own pull request is how hardcoded keys and subtle race conditions land in production. **Tap the comic panel or `TURN ►`** to flip through the 6-page intro and setup guide one page at a time—or launch the **[3D / Touch-Swipe Comic Reader](https://srematt.github.io/the-guild-and-the-redcell/)** on desktop or mobile!

---

## Architecture & Workflow

```mermaid
flowchart LR
    U[User Request] --> M[The Master<br/>Coordinator]
    M -->|Disjoint Work Packages| WA[Wright-Alpha<br/>Systems / CLI / Backend]
    M -->|Disjoint Work Packages| WB[Wright-Beta<br/>Web / UI / Frontend]
    WA -->|Pre-Review Gate| RG{Red Cell<br/>Read-Only}
    WB -->|Pre-Review Gate| RG
    RG -->|Architecture & Logic| OP[Operator<br/>Adversarial Reviewer]
    RG -->|SAST & CVE Audit| CI[Cipher<br/>InfoSec Auditor]
    OP -->|BLOCKER / MAJOR / MINOR| M
    CI -->|CRITICAL / HIGH / MED / LOW| M
    M -->|Remediation max 3 cycles| WA
    M -->|Remediation max 3 cycles| WB
    M -->|CLEARED + NO BLOCKING DEFECTS| DONE[Approved for Release]
```

### Core Principles

1. **Separation of Powers:** **The Master** scopes work and adjudicates findings but never approves its own plans without a Red Cell pass. **The Wrights** only edit files explicitly assigned to their work package. **The Red Cell** (**Operator** and **Cipher**) operates strictly read-only against the diff and emits structured defect tickets without modifying files.
2. **Cross-Vendor Adversarial Review:** Builders and reviewers are paired across distinct models and reasoning profiles (`gemini-4-carbon`, `gemini-4-neon`, `claude-sonnet-5-5`, `claude-opus-5-5`).
3. **Mandatory Release Gate:** No work package moves to `DONE` until **Operator** returns `NO BLOCKING DEFECTS FOUND` and **Cipher** returns `CLEARED` (maximum 3 review cycles before escalating to the repository owner).

---

## Agent Roster

Defined in [`guild-redcell.toml`](guild-redcell.toml):

|                                             Avatar                                             | Role             | Faction  | Model               | Reasoning / Effort         | Prompt                                                             | Virtual MCP            | Scope                                                                       |
| :--------------------------------------------------------------------------------------------: | :--------------- | :------- | :------------------ | :------------------------- | :----------------------------------------------------------------- | :--------------------- | :-------------------------------------------------------------------------- |
|     <img src="assets/avatars/crt-homelab/master.png" alt="The Master avatar" width="80" />     | **The Master**   | Guild    | `gemini-4-carbon`   | `thinking_level = "high"`  | [`prompts/01-guild-master.md`](prompts/01-guild-master.md)         | `guild-master-mcp`     | Scoping, decomposition, `CONTEXT.xml` state, Red Cell triage, release gate  |
| <img src="assets/avatars/crt-homelab/wright-alpha.png" alt="Wright-Alpha avatar" width="80" /> | **Wright-Alpha** | Guild    | `gemini-4-neon`     | `thinking_level = "xhigh"` | [`prompts/02-guild-wright.md`](prompts/02-guild-wright.md)         | `guild-wright-mcp`     | Systems, CLI, and backend tasks (Rust, Go, Python via `uv`)                 |
|  <img src="assets/avatars/crt-homelab/wright-beta.png" alt="Wright-Beta avatar" width="80" />  | **Wright-Beta**  | Guild    | `claude-sonnet-5-5` | `effort = "high"`          | [`prompts/02-guild-wright.md`](prompts/02-guild-wright.md)         | `guild-wright-mcp`     | Web, UI, and frontend tasks (React, Tailwind CSS, shadcn via `bun`)         |
|     <img src="assets/avatars/crt-homelab/operator.png" alt="Operator avatar" width="80" />     | **Operator**     | Red Cell | `claude-opus-5-5`   | `effort = "high"`          | [`prompts/03-redcell-operator.md`](prompts/03-redcell-operator.md) | `redcell-operator-mcp` | Adversarial architecture, concurrency, contract drift, and edge-case review |
|       <img src="assets/avatars/crt-homelab/cipher.png" alt="Cipher avatar" width="80" />       | **Cipher**       | Red Cell | `gemini-4-carbon`   | `thinking_level = "high"`  | [`prompts/04-redcell-cipher.md`](prompts/04-redcell-cipher.md)     | `redcell-cipher-mcp`   | Zero-trust SAST, dependency CVE scanning, secrets & threat-boundary audit   |

---

## Bifrost Virtual MCP Routing

Defined in [`bifrost-virtual-mcps.json`](bifrost-virtual-mcps.json), all virtual endpoints run in `code_mode` with least-privilege server bindings:

| Virtual MCP            | Read-Only | Bound Servers                                  | Purpose                                                                       |
| :--------------------- | :-------: | :--------------------------------------------- | :---------------------------------------------------------------------------- |
| `guild-master-mcp`     |    No     | `filesystem-read-context`, `git-diff`, `kanzo` | Repo topology, git diff inspection, `CONTEXT.xml` state, and Kanzo task board |
| `guild-wright-mcp`     |    No     | `context7`, `shadcn`                           | Live library documentation (Context7) and official UI primitives (shadcn)     |
| `redcell-operator-mcp` |  **Yes**  | `git-diff-readonly`, `context7`                | Strictly read-only git/AST diffs and live API verification                    |
| `redcell-cipher-mcp`   |  **Yes**  | `semgrep`, `osv-scanner`                       | Deterministic SAST (`p/security-audit` + language rulesets) and CVE scanning  |

---

## Governance & Verification Gates

Enforced by [`rules/45-guild-redcell-governance.md`](rules/45-guild-redcell-governance.md) and [`rules/50-lint-format-security.md`](rules/50-lint-format-security.md):

- **Language Precedence:** `Rust > Go > TypeScript/Node > Bash` (`uv` for Python; `bun` / `bunx` over `npx` for Node/TypeScript).
- **Complete Artifacts:** Every created or modified file must be emitted in full (line 1 to EOF) with the standard 80-character banner header.
- **Pre-Review Gate (Wrights):**
  - **Secrets:** `gitleaks detect --no-git` (zero leaks)
  - **Rust:** `cargo fmt --check && cargo clippy -- -D warnings`
  - **Go:** `gofmt -l . && go vet ./...`
  - **TypeScript / React:** `bunx biome check .` (or `bun run lint`)
  - **Shell:** `shellcheck` and `shfmt -d` (zero warnings)
- **Automated Security Gate (Cipher):**
  - Semgrep scan (`p/security-audit` + language-specific rulesets) and OSV-Scanner against lockfiles (`Cargo.lock`, `go.sum`, `bun.lock`, `uv.lock`).
  - Hardcoded credentials, path traversal, shell/command injection surfaces, or unpinned third-party actions trigger an automatic `CRITICAL` veto.

---

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy-comic-pages.yml         # SHA-pinned GitHub Pages comic reader deploy
├── assets/
│   ├── comic/                         # 6-page 1:1 mobile-friendly dos-comic panels & 44pt SVG pills
│   ├── hero/                          # SecUnit hero banners (crt-homelab, dos-comic, bbs-ansi)
│   └── avatars/                       # 5-seat role avatars across all 3 SecUnit ANSI styles
├── docs/comic/
│   └── page-02.md .. page-06.md       # Single-page in-GitHub comic flipper views (#comic)
├── site/
│   ├── favicon.svg                    # SecUnit shield SVG tab icon
│   ├── index.html                     # Mobile touch-swipe & 3D page-turning web comic reader
│   ├── styles.css                     # SecUnit ANSI theme, 3D book flip & mobile thumb-bar CSS
│   └── reader.js                      # Touch swipe, keyboard, preload & snippet copy controller
├── bifrost-virtual-mcps.json          # Bifrost Virtual MCP server & read-only bindings
├── guild-redcell.toml                 # Agent roster, models, effort levels & max_review_cycles
├── prompts/
│   ├── 01-guild-master.md             # The Master coordinator system prompt
│   ├── 02-guild-wright.md             # Wright-Alpha & Wright-Beta engineering prompt
│   ├── 03-redcell-operator.md         # Operator adversarial review prompt
│   └── 04-redcell-cipher.md           # Cipher zero-trust InfoSec audit prompt
├── rules/
│   ├── 45-guild-redcell-governance.md # Separation of powers, gating & toolchain rules
│   └── 50-lint-format-security.md     # Pre-handoff lint, format & secret-scanning gates
├── skills/
│   ├── guild-master-dispatch/SKILL.md # Master scoping, dispatch & triage playbook
│   ├── guild-wright-scaffold/SKILL.md # Wright Context7/shadcn & pre-review playbook
│   ├── redcell-operator-audit/SKILL.md# Operator read-only diff & failure-mode playbook
│   └── redcell-cipher-secops/SKILL.md # Cipher Semgrep, OSV & threat-boundary playbook
├── CONTRIBUTING.md                    # Contribution standards and verification checklist
├── SECURITY.md                        # Vulnerability reporting & zero-trust posture
└── LICENSE                            # MIT License
```

---

## Getting Started

1. **Configure Bifrost Virtual MCPs:** Import or merge [`bifrost-virtual-mcps.json`](bifrost-virtual-mcps.json) into your Bifrost MCP gateway so each role binds to its scoped virtual endpoint.
2. **Load Roster & Prompts:** Point your multi-agent orchestrator at [`guild-redcell.toml`](guild-redcell.toml) to wire model assignments, thinking/effort levels, and `prompts/*.md`.
3. **Install Rules & Skills:** Link or copy `rules/` and `skills/` into your agent configuration directory (e.g., `~/.agents/rules/` and `~/.agents/skills/`).
4. **Store Credentials Safely:** Never place API keys or tokens in this repository—store secrets in `API_KEYS.ZSH`, macOS Keychain, or your secrets manager.

---

## License & Policies

- **License:** [MIT License](LICENSE) — Copyright (c) 2026 Matthew Evans
- **Security Policy:** See [SECURITY.md](SECURITY.md)
- **Contributing:** See [CONTRIBUTING.md](CONTRIBUTING.md)
