# Idle Idols — Cursor rig bake-off entry

Vanilla **hierarchical SVG paper-doll** for Mika Aoi. No build step, no Live2D runtime, no CDN images.

## How to run

**Option A — static server (preferred)** from repo root:

```bash
npx --yes serve idleidols
# then open /rig-bakeoff/cursor-entry/
```

Or any static server pointed at `idleidols/` so `../../assets/concepts/` resolves for the soft background plates.

**Option B — file://**  
Open `index.html` directly. The puppet and animations still work; concept PNG plates may be blocked by some browsers under `file://` (SVG rig does not depend on them).

## Controls

| Action | Result |
|--------|--------|
| Tap / click stage | Instant hype (bounce + ♥/✦ FX + open mouth) |
| **Base** button | Lingerie base doll (no outfit pack) |
| **Rookie** button | Glow 0 oversized hoodie pack |
| **Debut** button | Glow 1 idol stagewear pack |
| Wait ~22–30s | Idle micro-beat (wink or hip accent) |
| OS “reduce motion” | Continuous sway/breathe off; blink/hype muted |

Console helpers: `IdleRig.setOutfit('debut')`, `IdleRig.hype()`, `IdleRig.slots`.

## Slot map

Bones (transform parents):

```
bone-root (sway)
 └─ bone-pelvis
     ├─ slot-leg-L / slot-leg-R
     ├─ slot-lingerie-hips
     └─ bone-torso (breathe)
         ├─ slot-hair-back
         ├─ slot-outfit-hood          ← Rookie
         ├─ slot-arm-L / slot-arm-R
         │    └─ outfit-sleeve-*      ← per outfit, parented to arm
         ├─ slot-body
         ├─ slot-lingerie             ← base doll (hidden under hoodie)
         ├─ slot-outfit-torso-*       ← Rookie / Debut packs
         ├─ slot-outfit-chest         ← Debut bow + star
         ├─ slot-outfit-waist         ← Debut belt
         ├─ slot-outfit-neck          ← Debut choker
         ├─ bone-head
         │    ├─ face / mouth
         │    ├─ slot-eyes (+ .lid blink)
         │    ├─ slot-hair-front
         │    └─ slot-hairpin
         └─ slot-fx
```

Outfit packs use `data-slot-pack="rookie|debut"`. The stage attribute `data-outfit` toggles which pack is `display`ed. **Clothes are SVG children of the bones they must follow** — not absolute-positioned stickers.

## Adding Glow 3 / Glow 5

1. Duplicate a pack group, e.g. copy `data-slot-pack="debut"` blocks → `data-slot-pack="glow3"`.
2. Redraw paths for that tier’s silhouette (keep the same parent bone).
3. Add a button: `data-outfit-btn="glow3"`.
4. Extend CSS:

```css
.stage[data-outfit="glow3"] [data-slot-pack="glow3"] { display: inline; }
```

5. Allow the id in `setOutfit()` in `js/demo.js`.
6. Optional: soft ref plate `<img class="stage-ref …">` + opacity rules like Rookie/Debut.

No need to re-rig blink, breathe, or arms — those live on bones, not outfits.

## What’s intentional (honest limits)

| Strength | Limit |
|----------|--------|
| Real bone hierarchy; outfits follow sway/breathe | Hand-authored SVG, not mesh-deformed cloth |
| Blink / hype / idle beats without art pipeline | Face is stylized vector, not painted anime plates |
| Mobile-first, instant tap, reduced-motion | No physics, no lip-sync, no multi-angle turns |
| Clear path to more glow tiers via slots | Glow 3/5 not drawn in this entry (architecture is ready) |
| Soft concept PNGs as atmosphere only | Full portraits are **not** the rig — inspect the SVG |

## Production path (Live2D / Spine)

This demo is a **Tier-0 design prototype** matching Idle Idols GDD animation guidance:

1. **Keep the slot names** when commissioning art: hair-back, body, lingerie, outfit-torso, sleeves, chest, waist, neck, eyes/lids, hair-front, hairpin, fx.
2. **Live2D Cubism**: draw PSD layers with those names → mesh + deformers on the same hierarchy (head angle, breath param, eye open). Swap outfits as drawable visibility or separate model variants.
3. **Spine**: same bone tree → skin attachments per glow tier; skins = Rookie / Debut / Glow3 / Glow5.
4. Ship WebM or runtime only after the slot contract is stable — swapping art should not rewrite game code.

## Files

```
cursor-entry/
  index.html      # stage + hierarchical SVG puppet + controls
  css/demo.css    # layout, bone keyframes, reduced-motion
  js/demo.js      # blink, idle beat, hype, outfit swap
  README.md
  APPROACH.md
```

Concept plates (read-only refs): `idleidols/assets/concepts/mika_*.png`.
