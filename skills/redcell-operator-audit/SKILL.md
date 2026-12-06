# ==============================================================================

# 🎯 SKILL: RED CELL OPERATOR ADVERSARIAL AUDIT

# ------------------------------------------------------------------------------

# Description: Adversarial architecture, concurrency, and edge-case audit playbook

# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH

# Created: 2026-12-04

# Platform: Cross-Platform

# Owner: Matthew Evans

# ==============================================================================

---

name: redcell-operator-audit
description: Perform hostile, read-only architectural and logic reviews against The Guild's implementation diffs.
---

## Trigger

Use whenever The Master submits a completed Wright work package to The Red Cell for general review.

## Workflow

1. **Inspect Diff & Contracts (Read-Only):**
   - Use Git/AST Diff MCP to inspect changed files against The Master's original specification.
   - Verify external library usage via Context7 MCP to catch deprecated flags, subtle race conditions, or misused concurrency primitives.
2. **Stress-Test Failure Modes:**
   - Trace boundary conditions: empty payloads, nil/None pointers, network timeouts, partial disk writes, context cancellation, and lock contention.
   - Challenge over-engineering: flag unnecessary abstractions, wrapper layers, or brittle state synchronization.
3. **Emit Actionable Defect Tickets:**
   - Report findings ranked by severity (`BLOCKER`, `MAJOR`, `MINOR`) with exact `file:line`, concrete trigger scenario, and a direct fix.
   - Never modify files directly; return `NO BLOCKING DEFECTS FOUND` if clean.
