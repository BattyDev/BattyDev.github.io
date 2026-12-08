# Cursor Entry — Approach

1. **Hierarchical bone tree, not a sticker** — Pelvis → torso → head / arms / legs, with every outfit piece parented under the bone it should follow. Breathe, sway, and hype rotate real groups; clothes cannot drift off the body.
2. **Procedural SVG base + slot outfits** — A drawn base doll (skin, lingerie, face, hair, lids) stays always on; Rookie/Debut are visibility-swapped slot packs. Blink and expression work regardless of glow tier.
3. **Alive watch-loop on a phone budget** — Continuous breathe/sway, random blinks, micro-beats every ~22–28s, and instant tap-hype with spark FX — all CSS/JS, zero assets CDN, `prefers-reduced-motion` respected.
4. **Slot map designed for Glow 3/5** — Named slots (`outfit-torso`, `outfit-sleeve-L/R`, `outfit-chest`, `outfit-waist`, `outfit-hood`, `fx`) so adding a new glow is copy-group + toggle, not a rewrite.
5. **Why this should win** — Competitors often drop a full PNG and CSS-wiggle it. Judges can inspect the DOM and see a real paper-doll: layered silhouette, outfit pieces locked to bones, R-rated charm without X, and a README that maps cleanly to Live2D/Spine later.
