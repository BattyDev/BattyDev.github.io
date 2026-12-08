# AGENTS.md — Idle Idols (`/idleidols/`)

Nearest-wins rules for this section of battydev.com. Root `AGENTS.md` still applies (static Pages, branch + PR, no secrets, public repo).

## What this is

Mobile-first **idle idol-agency** game. Players manage anime-style adult idol girls who glow up from plain rookies into ultra-cute stage idols; fan devotion becomes Coins.

Canonical design: `GAME_DESIGN.md`. Read it before changing economy, glow stages, or content rating.

## Hard content rules

- All idols are adult characters (**design age 20+**). Never school-as-setting, never childlike body coding.
- Public site art/copy: Mika stays cute/PG glam. Secondary idols may lean **R-rated** sexy idol fashion (midriff, stylish revealing stagewear). **Never X-rated** (no explicit nudity, genitals, or porn acts).
- No real-person likenesses.
- Player fantasy is **manager-producer**, not ownership-creep. Prefer “debut / coach / fans / comeback” language.

## Tech rules

- Vanilla HTML/CSS/JS. **No build step** unless the owner asks.
- Playable MVP: `index.html` + `game.css` + `app.js` + `js/*` + `data/*`. Design hub: `design.html`.
- Portrait-first, max ~480px game column on desktop. Sheet top: `--stage-sheet-start: 55.3%`.
- Keep zoom/gesture locks (viewport `maximum-scale=1`, `touch-action`, prevent double-tap/pinch on the stage).
- Bump `?v=` on CSS/JS when those files change.
- Saves: versioned `localStorage` key `idleIdols.save.v1`; include `lastTick` for offline.
- When blink plates land, set `eyesShut` paths per glow tier in `data/idols.json` (stage puppet already supports them).

## AI pipeline

- Idols live as JSON bibles under `data/` (or as documented in the GDD).
- Prompts and batch helpers belong in `pipeline/` — not required at runtime.
- Concept art for ChatGPT: follow `pipeline/CONCEPT_ART_PROMPTS.md` in order (Mika sheet → Glow 0/1/3/5 → UI frame → blink/FX plates). Drop keepers in `assets/concepts/`.
- When generating art: lock signature features (hair, eyes, motif) across Glow Stages 0–5; QC at thumbnail size.
- Animation interim: cheap Grok **480p idle MP4 loops** from approved stills (`idleVideo` in `data/idols.json`). Still `art` is poster/fallback. Paper-doll under `rig-bakeoff/` is R&D only. Prefer character motion over HUD juice. See GDD §16.

## Workflow

- Work on a branch; open a PR. Never push straight to `main`.
- Do not commit unrelated dirty files from other site sections.
