<!--
# ==============================================================================
# 📖 COMIC GUIDE — ISSUE #1, PAGE 3 OF 6 (STEP 1: VIRTUAL MCP FORCE FIELDS)
# ------------------------------------------------------------------------------
# Description: Comic page 3 covering Bifrost Virtual MCP least-privilege setup
# Warning:     ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created:     2026-12-06
# Platform:    Cross-Platform
# Owner:       Matthew Evans
# ==============================================================================
-->

<a id="comic"></a>

<div align="center">

### 📖 Issue #1 · Page 3 of 6 — _How-To Step 1: Virtual MCP Force Fields_

<a href="page-04.md#comic">
  <img src="../../assets/comic/page-03.png" alt="Page 3: Step 1 Virtual MCPs — Operator and Cipher foiled by a glowing READ-ONLY barrier" width="560" />
</a>

<p align="center">
  <a href="page-02.md#comic"><img src="../../assets/comic/ui/btn-prev.svg" alt="Previous page (Page 2)" height="44" /></a>
  <img src="../../assets/comic/ui/badge-page-03.svg" alt="Page 3 of 6" height="44" />
  <a href="page-04.md#comic"><img src="../../assets/comic/ui/btn-next.svg" alt="Turn to Page 4" height="44" /></a>
</p>
<p align="center">
  <a href="../../README.md"><img src="../../assets/comic/ui/btn-readme.svg" alt="Back to main README" height="44" /></a>
  <a href="https://srematt.github.io/the-guild-and-the-redcell/#page-3"><img src="../../assets/comic/ui/btn-3d-compact.svg" alt="Open interactive 3D and swipe comic reader" height="44" /></a>
</p>

</div>

> **Enforce Separation in Infrastructure, Not Just Prompts:** Import [`bifrost-virtual-mcps.json`](../../bifrost-virtual-mcps.json) into your Bifrost MCP gateway so **Operator** and **Cipher** are hardware-locked to `read_only: true` endpoints—they can inspect diffs and run Semgrep/OSV scans, but can never silently rewrite your code.

```bash
# Clone the repo and inspect the 4 least-privilege Virtual MCP bindings
git clone https://github.com/srematt/the-guild-and-the-redcell.git
cd the-guild-and-the-redcell

# Verify read_only enforcement on Red Cell endpoints before importing into Bifrost
jq '.virtual_mcps | to_entries | map({name: .key, read_only: (.value.read_only // false), servers: .value.servers})' bifrost-virtual-mcps.json
```

---

<p align="center">
  <em>Tap the comic panel or <strong>TURN ►</strong> to flip to Page 4 (How-To Step 2: Summoning the Roster).</em>
</p>
