<!--
# ==============================================================================
# 🤝 CONTRIBUTING GUIDE — THE GUILD & THE RED CELL
# ------------------------------------------------------------------------------
# Description: Contribution workflow, formatting standards, and verification gates
# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created: 2026-12-04
# Platform: Cross-Platform
# Owner: Matthew Evans
# ==============================================================================
-->

# Contributing to The Guild & The Red Cell

Contributions that improve agent prompts, governance rules, skill playbooks, or Bifrost Virtual MCP routing are welcome.

---

## Governance & Workflow

This repository follows the same **Separation of Powers** it defines:

1. **Keep Changes Scoped:** Submit focused pull requests targeting a single concern (e.g., a rule refinement, a skill update, or an MCP routing improvement).
2. **Preserve Read-Only Boundaries:** Do not weaken `read_only: true` constraints on `redcell-operator-mcp` or `redcell-cipher-mcp`, and do not bypass the Red Cell release gate in [`rules/45-guild-redcell-governance.md`](rules/45-guild-redcell-governance.md).
3. **Complete Artifacts Only:** Provide complete, unabridged file updates—no placeholder stubs or partial diffs inside prompt/skill templates.

---

## File & Formatting Standards

- **Header Banners:** New or modified prompts, rules, skills, and TOML configs should include the standard 80-character `# ==============================================================================` header banner (`Description`, `Warning`, `Created`, `Platform`, `Owner`).
- **Toolchain Precedence:** Any supporting scripts or tooling added to the repo must follow [`rules/45-guild-redcell-governance.md`](rules/45-guild-redcell-governance.md):
  - **Language priority:** `Rust > Go > TypeScript/Node > Bash`
  - **Package managers:** `uv` for Python, `bun` / `bunx` for Node/TypeScript.
- **Zero Secrets:** Never commit API keys, tokens, `.env` files, or internal credentials.

---

## Pre-Submission Verification

Before opening a pull request, verify your changes locally:

1. **Secret Scan:**
   ```sh
   gitleaks detect --no-git
   ```
2. **Config Syntax:** Validate any modified JSON (`bifrost-virtual-mcps.json`) or TOML (`guild-redcell.toml`) files.
3. **Code & Shell Checks (if adding scripts or code):**
   - **Rust:** `cargo fmt --check && cargo clippy -- -D warnings`
   - **Go:** `gofmt -l . && go vet ./...`
   - **TypeScript:** `bunx biome check .`
   - **Shell:** `shellcheck` and `shfmt -d`

---

## Pull Request Process

1. Fork the repository and create a feature branch from `main`.
2. Make your changes and run the verification checks above.
3. Commit with a clear, conventional commit message (GPG-signed commits are encouraged).
4. Open a Pull Request describing **what** changed, **why** it improves Guild/Red Cell orchestration or safety, and **how** it was verified.
