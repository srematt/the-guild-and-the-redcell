# ==============================================================================

# ⚖️ GUILD & RED CELL GOVERNANCE RULES

# ------------------------------------------------------------------------------

# Description: Mandatory handoff, isolation, and gating rules for multi-agent runs

# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH

# Created: 2026-12-04

# Platform: Cross-Platform

# Owner: Matthew Evans

# ==============================================================================

## 1. Separation of Powers

- **The Master** decomposes tasks and updates `CONTEXT.xml` at major milestones, but never approves its own plans without a Red Cell pass.
- **The Wrights** only modify files explicitly assigned in their active work package.
- **The Red Cell** (**Operator** + **Cipher**) runs strictly read-only against the diff and repository. Reviewers never patch files directly; they emit structured defect tickets.

## 2. Mandatory Review Gate

- No work package moves to `DONE` until both **Operator** (architecture/logic) and **Cipher** (InfoSec) return `CLEARED` or `NO BLOCKING DEFECTS FOUND`.
- Any `CRITICAL`/`HIGH` finding from Cipher or `BLOCKER` from Operator automatically halts merge and loops back to the assigned Wright (max 3 cycles before escalating to Matthew).

## 3. Toolchain & Artifact Compliance

- Enforce language precedence: **Rust > Go > TypeScript/Node > Bash**.
- Enforce runtime tooling: **`uv`** for Python, **`bun`** for Node/TypeScript (`bunx` over `npx`).
- Every modified or created file must be emitted in full (line 1 to EOF) with the standard 80-character `# ==============================================================================` header banner.
