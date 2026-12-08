# Cheap Grok idle-loop placeholders

**Why:** Approved stills look like the real idol. Paper-doll SVG does not (yet). Until Live2D/Spine or a better rig lands, generate short loops from stills.

## Recipe (low effort / cheap)

1. Take an **approved** Glow still (`mika_glow_N.png`).
2. Grok image-to-video: **480p**, **4–6s**, subtle breathe + one blink only.
3. Save as `assets/concepts/mika-glowN-idle.mp4` (~1MB target).
4. Set `idleVideo` on that tier in `data/idols.json`. Keep `art` as the still.
5. Re-generate only when the still changes.

## Prompt stub

```text
Subtle cheap idle loop of this exact anime idol. Keep face and outfit identical. Tiny breathe, one blink, soft sparkle. No redesign, no morph.
```

## Runtime

`stage.js` plays `idleVideo` when present and motion is allowed; falls back to still + optional blink plates. `prefers-reduced-motion` forces stills.

## Not production (yet)

`rig-bakeoff/cursor-entry/` — hierarchical SVG experiment for later comparison, not the live stage.
