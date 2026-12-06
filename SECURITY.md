<!--
# ==============================================================================
# 🔐 SECURITY POLICY — THE GUILD & THE RED CELL
# ------------------------------------------------------------------------------
# Description: Vulnerability reporting, trust boundaries, and secret hygiene
# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created: 2026-12-04
# Platform: Cross-Platform
# Owner: Matthew Evans
# ==============================================================================
-->

# Security Policy

## Supported Versions

Security fixes and configuration updates are applied to the `main` branch.

| Version / Branch      | Supported |
| :-------------------- | :-------: |
| `main`                |    Yes    |
| Older commits / forks |    No     |

---

## Reporting a Vulnerability

If you discover a security issue in this repository—such as a prompt-injection bypass, a privilege-escalation flaw in `bifrost-virtual-mcps.json`, an unsafe rule/skill instruction, or an accidentally committed secret—please **do not open a public GitHub issue**.

Instead, report it privately via one of the following channels:

1. **GitHub Security Advisories:** Open a private vulnerability report under the **Security** tab of `srematt/the-guild-and-the-redcell`.
2. **Email:** Send details to `mat.automated@secunit.io` with:
   - Affected file(s) and line numbers
   - Reproduction steps or exploit vector
   - Impact assessment and suggested remediation (if available)

You can expect an acknowledgment within **72 hours** and a remediation plan or status update as soon as the report is triaged.

---

## Security Architecture & Expectations

This repository enforces a zero-trust, defense-in-depth model for multi-agent workflows:

- **Read-Only Red Cell Isolation:** `redcell-operator-mcp` and `redcell-cipher-mcp` in [`bifrost-virtual-mcps.json`](bifrost-virtual-mcps.json) are configured with `"read_only": true`. Reviewers must never be granted write access to the target workspace.
- **No Hardcoded Secrets:** API keys, tokens, and credentials must never appear in prompts, rules, skills, TOML/JSON configs, or logs. Store secrets exclusively in `API_KEYS.ZSH`, macOS Keychain, or an external secret manager.
- **Mandatory Pre-Merge Scanning:** All changes are expected to pass `gitleaks detect --no-git` before review, and Red Cell **Cipher** runs Semgrep (`p/security-audit`) and OSV-Scanner before issuing a `CLEARED` verdict.
