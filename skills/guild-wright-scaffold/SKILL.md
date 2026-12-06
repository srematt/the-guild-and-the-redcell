# ==============================================================================

# 🔨 SKILL: GUILD WRIGHT IMPLEMENTATION & SCAFFOLD

# ------------------------------------------------------------------------------

# Description: Engineering execution playbook for Wright-Alpha and Wright-Beta

# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH

# Created: 2026-12-04

# Platform: Cross-Platform

# Owner: Matthew Evans

# ==============================================================================

---

name: guild-wright-scaffold
description: Implement assigned work packages with Context7/shadcn lookups, standard file banners, and pre-review linter gates.
---

## Trigger

Use whenever executing an implementation or remediation work package assigned by The Master.

## Workflow

1. **Verify Contracts & Docs:**
   - Query **Context7 MCP** for current crate, Go module, React, or Tailwind CSS v4 APIs before writing code.
   - When building UI components, query **shadcn MCP** (`bunx shadcn@latest mcp`) to pull official component primitives rather than hand-rolling boilerplate.
2. **Enforce File & Toolchain Standards:**
   - Start every new or modified file with the 80-character `# ==============================================================================` header banner (`Owner: Matthew Evans`).
   - Use `uv` for Python, `bun` / `bunx` for Node/TypeScript, and idiomatic error handling in Rust (`thiserror`/`anyhow`) and Go (`fmt.Errorf("%w", err)`).
3. **Run Pre-Review Verification Gate:**
   - Run `gitleaks detect --no-git` to guarantee zero secret exposure.
   - Run language checks (`cargo clippy`, `go vet`, `bunx biome check`, or `shellcheck` + `shfmt`) before returning output to The Master.
4. **Emit Complete Files:**
   - Output every modified or created file in full from line 1 to EOF.
