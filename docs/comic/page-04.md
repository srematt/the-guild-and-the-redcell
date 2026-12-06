<!--
# ==============================================================================
# 📖 COMIC GUIDE — ISSUE #1, PAGE 4 OF 6 (STEP 2: SUMMONING THE ROSTER)
# ------------------------------------------------------------------------------
# Description: Comic page 4 covering guild-redcell.toml and role system prompts
# Warning:     ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created:     2026-12-06
# Platform:    Cross-Platform
# Owner:       Matthew Evans
# ==============================================================================
-->

<a id="comic"></a>

<div align="center">

### 📖 Issue #1 · Page 4 of 6 — _How-To Step 2: Summoning the Roster_

<a href="page-05.md#comic">
  <img src="../../assets/comic/page-04.png" alt="Page 4: Step 2 The Roster — The Master dispatches Wright-Alpha and Wright-Beta to the forge" width="560" />
</a>

<p align="center">
  <a href="page-03.md#comic"><img src="../../assets/comic/ui/btn-prev.svg" alt="Previous page (Page 3)" height="44" /></a>
  <img src="../../assets/comic/ui/badge-page-04.svg" alt="Page 4 of 6" height="44" />
  <a href="page-05.md#comic"><img src="../../assets/comic/ui/btn-next.svg" alt="Turn to Page 5" height="44" /></a>
</p>
<p align="center">
  <a href="../../README.md"><img src="../../assets/comic/ui/btn-readme.svg" alt="Back to main README" height="44" /></a>
  <a href="https://srematt.github.io/the-guild-and-the-redcell/#page-4"><img src="../../assets/comic/ui/btn-3d-compact.svg" alt="Open interactive 3D and swipe comic reader" height="44" /></a>
</p>

</div>

> **Wire Models, Effort Levels & Prompts:** Copy [`guild-redcell.toml`](../../guild-redcell.toml) and [`prompts/`](../../prompts) into your agent config root. **The Master** decomposes work into non-overlapping file contracts for **Wright-Alpha** (`Rust // Go`) and **Wright-Beta** (`TypeScript // UI`), capped at `max_review_cycles = 3`.

```bash
# Install the roster manifest and role system prompts into ~/.agents/
mkdir -p ~/.agents/prompts
cp guild-redcell.toml bifrost-virtual-mcps.json ~/.agents/
cp prompts/*.md ~/.agents/prompts/
```

---

<p align="center">
  <em>Tap the comic panel or <strong>TURN ►</strong> to flip to Page 5 (How-To Step 3: Rules, Skills &amp; Vaulted Keys).</em>
</p>
