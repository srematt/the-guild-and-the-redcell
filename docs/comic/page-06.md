<!--
# ==============================================================================
# 📖 COMIC GUIDE — ISSUE #1, PAGE 6 OF 6 (STEP 4: SURVIVING THE GAUNTLET)
# ------------------------------------------------------------------------------
# Description: Comic page 6 finale showing Red Cell sign-off and release gate
# Warning:     ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
# Created:     2026-12-06
# Platform:    Cross-Platform
# Owner:       Matthew Evans
# ==============================================================================
-->

<a id="comic"></a>

<div align="center">

### 📖 Issue #1 · Page 6 of 6 — _Step 4: Cleared to Ship!_

<a href="../../README.md#comic">
  <img src="../../assets/comic/page-06.png" alt="Page 6: Step 4 Ship It — Operator and Cipher hold up CLEARED while SecUnit relaxes by his CRT" width="560" />
</a>

<p align="center">
  <a href="page-05.md#comic"><img src="../../assets/comic/ui/btn-prev.svg" alt="Previous page (Page 5)" height="44" /></a>
  <img src="../../assets/comic/ui/badge-page-06.svg" alt="Page 6 of 6" height="44" />
  <img src="../../assets/comic/ui/btn-next-disabled.svg" alt="End of Issue 1" height="44" />
</p>
<p align="center">
  <a href="../../README.md"><img src="../../assets/comic/ui/btn-readme.svg" alt="Back to main README" height="44" /></a>
  <a href="https://srematt.github.io/the-guild-and-the-redcell/#page-6"><img src="../../assets/comic/ui/btn-3d-compact.svg" alt="Open interactive 3D and swipe comic reader" height="44" /></a>
</p>

</div>

> **Surviving the 3-Cycle Gauntlet:** Every completed work package runs the Wright pre-review gate (`gofmt`/`clippy`/`biome`/`shellcheck` + `gitleaks`), then faces **Operator** and **Cipher** in parallel. Once **Operator** returns `NO BLOCKING DEFECTS FOUND` and **Cipher** returns `CLEARED`, **The Master** marks the release `APPROVED`—and SecUnit gets to drink his coffee in peace.

```bash
# Typical Wright pre-handoff verification pass before Red Cell review
gitleaks detect --no-git
cargo fmt --check && cargo clippy -- -D warnings   # Rust packages
gofmt -l . && go vet ./...                        # Go packages
bunx biome check .                                # TypeScript / UI packages
```

---

<p align="center">
  <strong>End of Issue #1!</strong> <a href="../../README.md">Return to the full Architecture &amp; Roster Reference ↩</a>
</p>
