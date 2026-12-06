# ==============================================================================

# 🏛️ SKILL: GUILD MASTER DISPATCH & TRIAGE

# ------------------------------------------------------------------------------

# Description: Orchestration workflow for The Master (scoping, dispatch, triage)

# Warning: ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH

# Created: 2026-12-04

# Platform: Cross-Platform

# Owner: Matthew Evans

# ==============================================================================

---

name: guild-master-dispatch
description: Decompose projects into disjoint Wright work packages, maintain CONTEXT.xml state, and triage Red Cell audit findings.
---

## Trigger

Use when starting a new feature/project, splitting work between Wright-Alpha and Wright-Beta, or processing feedback returned by Operator and Cipher.

## Workflow

1. **Synchronize Context:**
   - Read `~/.agents/contexts/{project_id}/CONTEXT.xml` and query Kanzo MCP for active tickets.
   - Check git status/diff to confirm clean workspace boundaries before assigning files.
2. **Decompose into Disjoint Work Packages:**
   - Assign systems/CLI/backend tasks (Rust, Go, Python via `uv`) to **Wright-Alpha** (`gemini-4-neon`).
   - Assign web/UI/frontend tasks (React, Tailwind CSS, shadcn via `bun`) to **Wright-Beta** (`claude-sonnet-5-5`).
   - Define explicit file ownership lists so two Wrights never edit the same file concurrently.
   - Specify exact interface contracts (types, JSON schemas, CLI flags, HTTP endpoints).
3. **Dispatch & Gate:**
   - Once Wrights submit verified code, invoke **Operator** and **Cipher** in parallel against the diff.
4. **Triage & Update State:**
   - Classify Red Cell findings into `BLOCKER`, `REQUIRED`, or `DEFERRED`.
   - Record architectural decisions and gate status in `CONTEXT.xml` (`<architecture>`, `<decisions>`, `<current_status>`) without dumping raw XML into user chat.
