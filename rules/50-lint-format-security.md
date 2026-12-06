# ==============================================================================

# 🛡️ LINT, FORMAT & SECURITY VERIFICATION GATE

# ------------------------------------------------------------------------------

# Description: Pre-handoff static analysis, formatting, and secret-scanning rules

# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH

# Created: 2026-12-04

# Platform: Cross-Platform

# Owner: Matthew Evans

# ==============================================================================

## 1. Mandatory Pre-Review Checks (Wrights)

Before submitting a work package to The Red Cell, the Wright must verify:

- **Secrets:** `gitleaks detect --no-git` passes with zero leaks.
- **Rust:** `cargo fmt --check && cargo clippy -- -D warnings`
- **Go:** `gofmt -l . && go vet ./...`
- **TypeScript / React:** `bunx biome check .` (or `bun run lint`)
- **Shell:** `shellcheck` and `shfmt -d` pass with zero warnings.

## 2. Red Cell Automated Verification (Cipher)

- Cipher must execute a Semgrep scan (`p/security-audit` + language-specific rulesets) via MCP before issuing a `CLEARED` verdict.
- Any hardcoded credential, unvalidated path traversal, `shell=True` / `exec.Command` injection surface, or unpinned third-party action/script is an automatic `CRITICAL` veto.
