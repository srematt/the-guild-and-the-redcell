# ==============================================================================

# 🔐 SKILL: RED CELL CIPHER INFOSEC AUDIT

# ------------------------------------------------------------------------------

# Description: Zero-trust SAST, dependency CVE, and threat-boundary audit playbook

# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH

# Created: 2026-12-04

# Platform: Cross-Platform

# Owner: Matthew Evans

# ==============================================================================

---

name: redcell-cipher-secops
description: Perform dedicated zero-trust security audits using Semgrep MCP and OSV dependency scanning before release sign-off.
---

## Trigger

Use as a mandatory security gate on every diff, script, Dockerfile, or configuration change produced by The Guild.

## Workflow

1. **Run Automated SAST & SCA:**
   - Execute `semgrep_scan` via **Semgrep MCP** using `p/security-audit` plus language-specific rulesets (`p/rust`, `p/golang`, `p/typescript`, `p/bash`).
   - Run **OSV-Scanner MCP** against `Cargo.lock`, `go.sum`, `bun.lock`, or `uv.lock` to flag known CVEs.
2. **Manual Threat-Boundary Audit:**
   - **Secrets:** Verify zero hardcoded tokens, API keys, or sensitive values logged to stdout/stderr.
   - **Injection:** Audit command execution (`std::process::Command`, `exec.Command`, `Bun.spawn`, `eval`), SQL queries, path joins (directory traversal), SSRF, and XSS.
   - **Access Control & Crypto:** Verify least-privilege permissions, TLS verification, CSRF/CORS boundaries, and cryptographic randomness.
3. **Issue Security Verdict:**
   - Any `CRITICAL` or `HIGH` exploit path triggers an immediate `VETO (CRITICAL/HIGH FINDINGS)` with exact remediation code.
