# Concept art approval — Idle Idols

**Reviewer:** project design owner (chat)  
**Date:** 2026-12-08  
**Source set:** `assets/concepts/` (9 candidates) + independent QA in `ART_MANIFEST.json`

## Verdict summary

| ID | Asset | Verdict | Role |
|---|---|---|---|
| A | `mika_ref_sheet.png` | **Approved — canon** | Mika identity lock |
| B | `mika_glow_0.png` | **Approved — canon** | Glow 0 hero |
| C | `mika_glow_1.png` | **Approved — canon** | Glow 1 hero |
| D | `mika_glow_3.png` | **Approved — canon** | Glow 3 hero |
| E | `mika_glow_5.png` | **Approved — canon** | Glow 5 hero |
| F | `ui_stage_frame.png` | **Approved — layout guide** | Shell proportions / chrome tone |
| G | `archetypes_lineup.png` | **Approved — direction** | Soft / Bright / Cool contrast (not Mika sheet) |
| H | `juice_tips.png` | **Approved — VFX mood** | Tip/heart juice language only |
| I | `world_tour.png` | **Approved — event mood** | Prestige banner fantasy only |

**Glow ladder (B→C→D→E):** Approved as a set. Reads clearly at thumbnail scale: hoodie bedroom → debut stagewear → heart-uwu peace → aurora legendary.

## Measured QA (accepted)

| Check | Result | Design consequence |
|---|---|---|
| Side-by-side Glow review | **Passed** at **160px** per portrait | Thumbnail readability is good enough for roster thumbs + breakthrough recaps |
| Closest stage jump | **Glow 1 → Glow 3** | Soft follow-up: when filling Glow 2 later, or on a Glow 3 redo, push silhouette / motif harder (peace + hearts already help; keep them louder than debut frills) |
| Glow 1 ↔ Glow 5 pose | Shared hand-to-cheek | Optional Glow 5 pose variant later — not a blocker |
| UI mockup F | **Passed on attempt 2** | Upgrade panel starts at **55.3%** down the frame (`y≈924 / 1672`) |
| UI attempt 1 | **Rejected** — panel began ~64.4% down | Kept at `pipeline/rejected/ui_stage_frame_attempt_1.png` for proportion reference |

**Shell constant:** `#sheet` / upgrade panel top edge ≈ **`55.3vh`** of the game column (hero stage occupies the upper ~55%). Implement in CSS from this mock, not from attempt 1.

Generation note: assets were produced in **10** native image requests (9 keepers + 1 UI retry). Exact prompts/references live in `ART_MANIFEST.json`. Review gallery: `ART_REVIEW.html`.

---

## Canon notes (Mika A–E)

**Keep forever**

- Short lavender bob, aqua/teal eyes, silver star pin, soft adult face  
- Beauty mark under the eye (from ref sheet) — treat as a lock feature in future gens  
- Glow fantasy thesis works: money/cute escalation is obvious without reading labels  

**Soft follow-ups (do not block approval)**

1. **Glow 1 and Glow 5 share a hand-to-cheek pose.** Costume/lighting still sell the jump, but a future Glow 5 pass with a distinct concert pose (mic, open arms, ribbon flare) would make endgame feel less like “Glow 1 with aura.”  
2. **Caption safe-area** on Glow 0 is tight at the bottom — fine for concepts; when cropping into the game shell, keep ~12–16% clear under the bust for rate/Glow bar.  
3. **Hairpin laterality** — lock as *viewer’s left / her right-from-camera depends on facing*; prefer “star visible on the screen-left side of her bangs” in prompts so gens don’t flip it.

---

## Supporting assets (F–I)

### F — UI stage frame — approved as layout bible
- Upper hero + bottom sheet + fat HYPE / UPGRADE / coins matches GDD mobile shell.  
- **Panel start: 55.3%** down the 9:16 frame (attempt 2). Attempt 1 (64.4%) is rejected and archived.  
- Implement real UI in HTML/CSS; do not ship this PNG as the live HUD.  
- Character in-frame is Mika-adjacent hoodie era — good for early-game mock only.

### G — Archetypes — approved as roster direction
- Soft / Bright / Cool read instantly.  
- **Soft is not Mika** (floral clip, different face). Keep Mika’s star pin exclusive. Use G when designing Rin / Sera, not as a Soft=Mika swap.

### H — Juice tips — approved as VFX only
- Coins + hearts + affection pips are excellent juice reference.  
- **Character is not Mika** (long hair, different face/eyes). Do not put this portrait in-game as Mika.  
- Next pass (optional): same VFX with Mika Glow 3/5 as reference if we want a marketing still.

### I — World Tour — approved as prestige mood
- Airport → stadium montage nails the Tour fantasy.  
- **Lead idol is not Mika.** Banner/event art can stay “agency fantasy” generic, or regenerate with Mika Glow 5 attached before marketing use.

---

## Content / public-repo check

- Adult presentation: pass across set  
- No explicit NSFW: pass  
- Glow 1 sailor-idol reads as **stage costume**, not school setting: pass  
- Bright archetype midriff: glamorous, acceptable for public Pages; keep future Soft/Cool similarly tasteful  

---

## Next art pipeline (only after this approval)

1. From **approved** Glow 0/1/3/5 stills → Prompt J blink plates + Prompt K FX overlays (Tier 0 puppet).  
2. Promote canon heroes into `assets/idols/mika_aoi/stage_{0,1,3,5}/` when building the shell (WebP compress).  
3. Optional regenerations: Glow 5 pose variant; H/I with Mika lock if used as Mika marketing.  
4. Do **not** regenerate A–D unless identity breaks in layering.

---

## Status for `ART_MANIFEST.json`

Set matching assets to:

- A–E: `approved`  
- F: `approved_layout`  
- G: `approved_direction`  
- H–I: `approved_mood`  
