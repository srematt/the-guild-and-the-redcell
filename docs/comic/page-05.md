<!--
# ==============================================================================
# 📖 COMIC GUIDE — ISSUE #1, PAGE 5 OF 6 (STEP 3: RULES, SKILLS & VAULTED KEYS)
# ------------------------------------------------------------------------------
# Description: Comic page 5 covering rules, skills, and secret-hygiene setup
# Warning:     ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created:     2026-12-06
# Platform:    Cross-Platform
# Owner:       Matthew Evans
# ==============================================================================
-->

<a id="comic"></a>

<div align="center">

### 📖 Issue #1 · Page 5 of 6 — _How-To Step 3: Rules, Skills & Vaulted Keys_

<a href="page-06.md#comic">
  <img src="../../assets/comic/page-05.png" alt="Page 5: Step 3 Vaulted Keys — SecUnit locks credentials in the vault while Cipher finds zero leaks" width="560" />
</a>

<p align="center">
  <a href="page-04.md#comic"><img src="../../assets/comic/ui/btn-prev.svg" alt="Previous page (Page 4)" height="44" /></a>
  <img src="../../assets/comic/ui/badge-page-05.svg" alt="Page 5 of 6" height="44" />
  <a href="page-06.md#comic"><img src="../../assets/comic/ui/btn-next.svg" alt="Turn to Page 6" height="44" /></a>
</p>
<p align="center">
  <a href="../../README.md"><img src="../../assets/comic/ui/btn-readme.svg" alt="Back to main README" height="44" /></a>
  <a href="https://srematt.github.io/the-guild-and-the-redcell/#page-5"><img src="../../assets/comic/ui/btn-3d-compact.svg" alt="Open interactive 3D and swipe comic reader" height="44" /></a>
</p>

</div>

> **Install Playbooks & Keep Secrets Out of Git:** Copy [`rules/`](../../rules) and [`skills/`](../../skills) into `~/.agents/`, and store API keys exclusively in `API_KEYS.ZSH`, macOS Keychain, or your secrets manager—any leaked token triggers an automatic `CRITICAL` veto from **Cipher**.

```bash
# Install governance rules and seat-specific SKILL.md playbooks
mkdir -p ~/.agents/rules ~/.agents/skills
cp rules/*.md ~/.agents/rules/
cp -R skills/* ~/.agents/skills/

# Run the Wright pre-review secret scan before handing off to The Red Cell
gitleaks detect --no-git
```

---

<p align="center">
  <em>Tap the comic panel or <strong>TURN ►</strong> to flip to Page 6 (Finale: Surviving the Gauntlet).</em>
</p>
