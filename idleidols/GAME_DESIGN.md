# Idle Idols — Game Design Document

**Working title:** Idle Idols  
**URL:** https://battydev.com/idleidols/  
**Genre:** Idle / incremental idol-agency manager  
**Platform:** Mobile-first web (GitHub Pages, vanilla HTML/CSS/JS)  
**Player fantasy:** You run a tiny agency. Your girls start ordinary. Fans slowly fall for them as they glow up into polished, ultra-cute stage idols — and that devotion becomes your income engine.

**Content stance (public repo):** Stylish, glamorous, cute-to-uwu idol progression. Stage fashion, soft expressions, heart-eyes fan devotion. No explicit NSFW art or copy on battydev.com. “Hot” means stage presence, styling, and fan obsession — not adult content.

---

## 1. Elevator pitch

An idle game where **visual glow-up is the dopamine**, and **fan spending is the math**.

You scout shy rookies, put them on stream, buy tiny upgrades, and watch them evolve through **Glow Stages** (basic → cute → polished → uwu → legendary). Each stage multiplies how hard fans tip, buy merch, and join clubs. The game is built for phone thumbs: one portrait column, big buttons, no accidental zoom, deep offline progress, and a prestige loop that makes seasons feel like comeback tours.

---

## 2. Design pillars

1. **Watch them change.** Every meaningful upgrade should eventually show on the idol (hair, outfit, makeup, pose, sparkle FX). Numbers without a glow-up feel empty.
2. **Slow money, loud milestones.** Income should feel sticky and patient. Breakthroughs (Glow Stage jumps, first concert, first 10k fans) should feel huge.
3. **Fans are the economy.** You do not “mine gold.” You grow devotion, then monetize it through tips, merch, clubs, and tours.
4. **One-hand mobile.** Playable with a thumb on a bus. No pinch-zoom traps, no tiny hit targets, no desktop-only UI.
5. **AI does the bulk work.** Character sheets, stage variants, dialogue, events, and balance tables are pipeline products — not hand-authored one-offs forever.
6. **Respectful fantasy.** Cute / glamorous / obsessive-fan comedy. Never creepy real-person cosplay, never underage presentation. All idols are clearly adult characters (design age 20+).

---

## 3. Core loops

### 3.1 Second-to-second (active session)

1. Open agency → see featured idol streaming.
2. Tap **Hype** (or hold for auto-cheer) → temporary tip multiplier + floating hearts.
3. Spend Coins on the next obvious upgrade (outfit piece, cam quality, coaching).
4. Watch income rate tick up; chase the next Glow Stage progress bar.
5. Optional: switch idols, check shop, claim a ready timer.

**Active play should never be required for progress**, only for acceleration and delight.

### 3.2 Minute-to-minute (session goal)

- Push one idol to the next Glow Stage, **or**
- Clear a Soft Wall by unlocking a new income channel (Merch Desk, Fan Club, Concert Hall), **or**
- Complete a timed Stream Challenge for a chunk reward.

### 3.3 Day-to-day (retention)

- Offline earnings accumulate (capped).
- Daily Login Streak → small permanent or long buff.
- Daily Scout Ticket (free pull / recruit chance).
- One rotating **Trend Challenge** (genre hashtag of the day).
- Claim overnight stream results with a short “highlights” beat.

### 3.4 Week-to-month (long addiction)

- Fill roster synergies (Cute / Cool / Soft / Bright archetypes).
- Agency Facility tree unlocks new passive channels.
- Season Tour prestige → permanent multipliers + new art tier unlocks.
- Collection completion (photocards, outfits, titles).

---

## 4. Player goals by horizon

| Horizon | Player wants | Game delivers |
|---|---|---|
| 2 minutes | See cute feedback | Hearts, tip pops, rate ticks |
| 15 minutes | First glow-up | Stage 0→1 art swap + income jump |
| 1 hour | Agency feels real | 2–3 idols, merch unlocked |
| 1 day | Plan overnight | Offline cap, morning claim ritual |
| 1 week | Build identity | Archetype team, favorite main girl |
| 1 month | Prestige hunger | Tour reset with stronger start |
| Forever | Collection + fashion | Endless outfits, seasons, events |

---

## 5. Currencies

Keep currency count low. Too many wallets kills mobile idle games.

| Currency | Icon idea | Earned from | Spent on | Soft/Hard |
|---|---|---|---|---|
| **Coins** | coin | Tips, merch, concerts, offline | Almost all upgrades | Soft |
| **Fans** | person+heart | Streams, events, referrals | Unlocks / prestige thresholds (not spent; a score) | Soft score |
| **Hearts** | heart | Affection actions, gifts, streaks | Glow Stage breakthroughs, special outfits | Soft gated |
| **Spark** | star | Prestige Tours, achievements | Permanent meta upgrades | Soft meta |
| **Gems** (optional later) | gem | Dailies / rare drops / optional IAP | Cosmetics, scout tickets — **never** raw income multipliers | Premium cosmetic |

**Rule:** Gems never buy a permanent Coins/sec multiplier. If monetized later, sell convenience and fashion only.

### 5.1 Why Fans are not spent

Fans are a **status + unlock meter**, like prestige level. Spending fans feels bad (“I lost my audience”). Instead:

- Reach 1,000 Fans → unlock Merch Desk  
- Reach 10,000 Fans → unlock Fan Club  
- Reach 100,000 Fans → unlock Concert Hall  
- Agency Fan Peak is a brag + prestige requirement  

Coins are the liquid money. Hearts are the “they love her” resource for glow-ups.

---

## 6. The income fantasy (how cuteness becomes money)

### 6.1 Channels

1. **Live Tips (base idle)**  
   `tipsPerSec = idolPower * streamMult * hypeMult * agencyMult * tourMult`

2. **Merch Sales (mid)**  
   Unlocks after Fans gate. Scales hard with **Glow Stage** and outfit rarity.  
   Feels like: photocards, lightsticks, signed posters, limited drops.

3. **Fan Club Subs (mid-late)**  
   Passive subscription income. Scales with Hearts invested and loyalty upgrades.  
   Feels sticky: “1,204 members paying weekly.”

4. **Concert / Tour Burst (late + events)**  
   Timed build-up → big Coin payout. Prestige uses a mega version of this.

5. **Collab Bonus (roster)**  
   Pairing bonuses when compatible idols share a stream slot.

### 6.2 The Glow → Money thesis

Fans do not tip “level.” They tip **presentation + parasocial closeness**.

Each Glow Stage raises:

- Tip willingness (`tipRate`)
- Merch attach rate (`merchConv`)
- Club join rate (`clubConv`)
- Visual spectacle (the real player reward)

**Design sentence players should feel without reading:**  
*When she gets cuter, richer fans show up.*

### 6.3 Soft spend pressure (without dark patterns)

- Next upgrade always visible with ETA (“3m 12s at current rate”).
- Near-miss Glow Stage bar (92% → urge to hype or wait).
- Outfit pieces that are individually cheap but complete a set bonus.
- Overnight claim with a **small** “watch an ad / spend gems to claim +20%” only if ads/IAP exist later — not required for MVP.

Avoid: energy systems that brick play, timers you must pay to skip as the only path, fake currency confusion.

---

## 7. Idol model

### 7.1 Stats (hidden math, simple UI)

Expose 3–4 readable meters; keep the rest under the hood.

| Stat | UI name | What it does |
|---|---|---|
| **Stage Presence** | Presence | Base tip power |
| **Charm** | Charm | Merch conversion + Heart gain |
| **Consistency** | Stamina | Offline efficiency + stream uptime |
| **Trend** | Buzz | Event / challenge multipliers |

Derived:

- `idolPower = Presence * (1 + 0.15 * GlowStage) * outfitMult * skillMult`
- `heartGain = Charm * giftMult * streakMult`
- `offlineFactor = 0.55 + 0.05 * StaminaRank` (caps later via agency)

### 7.2 Archetypes (team-building, not rock-paper-scissors hell)

| Archetype | Vibe | Strength | Synergy keyword |
|---|---|---|---|
| **Soft** | gentle uwu, pastel | Hearts + club | Comfort |
| **Bright** | energetic genki | Tips + buzz | Hype |
| **Cool** | stylish, sharp | Merch ASPU | Aura |
| **Dream** | ethereal, mysterious | Concert payout | Spell |
| **Chaos** | meme / unpredictable | Event luck | Viral |

Roster bonus example: Soft+Soft+Bright → “Cozy Concert” +12% club income.

### 7.3 Glow Stages (the heart of the game)

| Stage | Name | Look | Fan spending feel | Typical unlock |
|---|---|---|---|---|
| 0 | Rookie | plain clothes, awkward smile, phone cam | Pocket change tips | Start |
| 1 | Debut Cute | basic idol fit, clean hair, soft makeup | Regulars appear | Hearts + Coins ritual |
| 2 | Feed Favorite | expressive faces, better lighting, signature color | Merch starts converting | Merch Desk era |
| 3 | Uwu Pro | full cute kit, heart accents, practiced poses | Club members stick | Fan Club era |
| 4 | Stage Star | concert costume, polish, sparkle FX | Concert whales | Concert Hall |
| 5 | Eternal Bias | legendary fashion line, aura, unique idle anim | Meta / prestige flex | Tour unlock / endgame |

**Art rule:** Stage N must be unmistakably “more” than N−1 within 0.5 seconds on a phone screen. Silhouette, color saturation, eye sparkle, and outfit complexity should jump.

### 7.4 Glow breakthrough ritual (session highlight)

Not a silent level-up. Sequence:

1. Progress bar fills (Hearts sink + Coin cost).  
2. Short “makeover” beat (3–6s): outfit swap, sparkles, new pose.  
3. Fan chat flood simulation (“SHE’S SO CUTE”, “TAKE MY MONEY”).  
4. Income rate animates upward.  
5. New upgrade tier unlocks in shop.

This is the slot-machine hit of the game — earned, not random.

### 7.5 Per-idol progression tracks

Each idol has parallel tracks:

1. **Level** (Presence via training) — slow Coins sink  
2. **Glow Stage** — Hearts + milestone Coins  
3. **Skills** (3–4) — Stream Q&A, Photocard Drop, Encore, ASMR Hour, etc.  
4. **Outfits** — set bonuses, some stage-locked  
5. **Bond** — story beats / titles / tiny permanent Heart gain  

Bond content is ideal for AI-authored short scenes (6–12 lines).

---

## 8. Agency systems

### 8.1 Facilities (permanent multipliers / unlocks)

| Facility | Unlock | Effect |
|---|---|---|
| Phone Mount | start | +stream stability |
| Ring Light | early | +Presence while streaming |
| Merch Desk | Fans gate | unlocks merch channel |
| Editing Laptop | early-mid | +offline factor |
| Fan Club Portal | Fans gate | unlocks subs |
| Dance Mirror | mid | training speed |
| Studio Flat | mid | 2nd simultaneous stream slot |
| Concert Hall Lease | late | concerts |
| PR Office | late | Buzz generation |
| Archive Vault | prestige | keeps rare outfits across Tours |

### 8.2 Stream slots

MVP: 1 live featured stream.  
v1: 2 slots.  
Endgame: 3 with heavy agency investment.

Idle income = sum of slot incomes + offline merch/club.

### 8.3 Scout / recruit

- Soft pity + duplicate → fragment currency for idol shards.  
- New idols are **horizontal** content (new fantasies), not strictly stronger than investing in mains — with soft unique passives.  
- Starter idol is strong enough that whales-of-time (long grinders) aren’t punished for loving her.

---

## 9. Economy formulas (starting point)

Tune with a spreadsheet; these are MVP seeds.

### 9.1 Base tip rate

```
baseTip = 1.0
presenceMult = 1 + 0.08 * (PresenceLevel - 1)
glowMult = 1.35 ^ GlowStage
outfitMult = 1 + 0.03 * OutfitPieces + 0.12 * CompletedSets
agencyMult = product(facilityMults)
tourTipPerSec = baseTip * presenceMult * glowMult * outfitMult * agencyMult * tourMult * hypeMult
```

### 9.2 Upgrade costs

```
cost(n) = floor(c0 * r^(n-1))
```

Suggested `r`:

- Presence training: 1.15  
- Facility ranks: 1.18  
- Outfit pieces: 1.22  
- Glow Stage Coin portion: 1.65 between stages  
- Glow Stage Heart portion: 20 * 1.5^stage  

### 9.3 Soft walls (intentional)

Place walls where a **new system** opens, not where the player is just stuck:

1. After Glow 1 → teach Merch  
2. After 2 idols → teach synergy  
3. After Glow 3 → teach Club  
4. Before Glow 5 → teach Concert  
5. After Concert mastery → offer Tour prestige  

If a wall is only “wait 6 hours with nothing new,” it is a bad wall. Add a side sink (collection, bond, facility).

### 9.4 Offline

```
offlineCoins = onlineRate * seconds * offlineFactor
offlineCapSeconds = 4h base → 12h with upgrades → 24h endgame
```

On claim: show a recap card (Fans gained, top tip moment, one cute line). Recap is retention UX.

### 9.5 Target pacing (first week)

| Milestone | Target time (active+idle mix) |
|---|---|
| First Coins upgrade | < 30 seconds |
| First Glow Stage | 10–20 minutes |
| Merch unlock | 45–90 minutes |
| Second idol | ~2–3 hours |
| Fan Club | day 1–2 |
| First Concert | day 3–5 |
| First Tour prestige available | day 7–14 |

Tune after playtests; these are design intentions.

---

## 10. Prestige: World Tour (season reset)

**Fantasy:** Your agency books a World Tour. The current season ends in a highlight reel. You keep Spark, archive cosmetics, and meta upgrades. Rookies return hungrier; your reputation multiplies everything.

### Keep on Tour

- Spark currency earned from peak Fans / Glow sum / achievements  
- Meta tree nodes (global tip %, offline cap, scout luck, starting Coins)  
- Unlocked idol roster (maybe restart at Glow 0 or Glow 1 with “veteran” badge)  
- Titles, photocards, fashion archive  
- Design notes / AGENTS-facing: never wipe emotional collection progress

### Reset on Tour

- Coins  
- Facility ranks (or soft-reset to % via meta)  
- Per-season Buzz  
- Temporary event buffs  

### Tour reward feel

Show before/after income, new starting Glow cosmetics, and a “Season 2” banner. Prestige without spectacle is just homework.

---

## 11. Session UX & mobile constraints

### 11.1 Layout (portrait-first)

Locked from approved concept mock `ui_stage_frame.png` (attempt 2): **upgrade sheet begins at 55.3%** of frame height. Attempt 1 (~64.4% sheet) is rejected — too little stage.

```
┌─────────────────────┐
│ Coins | Fans | Menu │  top status (compact)
│─────────────────────│
│                     │
│   IDOL STAGE ART    │  upper ~55% full bleed
│   (tap = hype)      │
│                     │
│  rate/sec · glow %  │  sits just above sheet
│─────────────────────│  ← sheet top ≈ 55.3%
│ Primary CTA button  │  Hype / Claim / Breakthrough
│ Upgrade list (sheet)│  large rows, 48px+ targets
│─────────────────────│
│ Home Roster Shop Tour│ bottom nav (4–5 tabs max)
└─────────────────────┘
```

CSS target: `--stage-sheet-start: 55.3%` on the game column. Max content width ~480px centered on desktop so mobile layout stays honest.

**Art QA note:** Glow ladder passed side-by-side at 160px/portrait. Closest pair is Glow 1→3 — exaggerate hearts/peace/sparkle vs debut frills when authoring Glow 2 or revising 3.

### 11.2 Lock down browser chrome / gestures

Mobile Safari/Chrome will fight you. Bake this into the shell from day one:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
```

```css
html, body, #app {
  touch-action: manipulation; /* kills double-tap zoom on controls */
  overscroll-behavior: none;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
#stage {
  touch-action: none; /* stage is a game surface, not a scroll doc */
}
button, a, .row {
  touch-action: manipulation;
  min-height: 48px;
}
```

```js
// Prevent pinch-zoom / gesture zoom where supported
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('gesturechange', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());

// iOS rubber-band / accidental navigation edges
document.body.addEventListener('touchmove', e => {
  if (e.target.closest('[data-scroll]')) return; // allow explicit scroll panes
  if (e.target.closest('#stage')) e.preventDefault();
}, { passive: false });
```

Also:

- `theme-color` matching shell  
- Safe-area insets for notched phones  
- No hover-only affordances  
- Haptics optional via `navigator.vibrate(10)` on breakthroughs (gated by setting)

### 11.3 Control language

| Input | Result |
|---|---|
| Tap stage | Hype pulse |
| Hold stage | Auto-hype (battery drain of attention, not a hard energy system) |
| Tap upgrade row | Buy 1 |
| Hold upgrade row | Buy max affordable (after tutorial) |
| Swipe idol portrait (roster) | Switch featured |
| Bottom nav | Section change |

### 11.4 Performance budget

- One hero canvas/img at a time; other idols are thumbs.  
- Prefer WebP/AVIF stage art; lazy-load non-featured.  
- 60fps not required for idle; prioritize input latency < 50ms on tap.  
- localStorage or IndexedDB save every 5–15s and on hide.

---

## 12. Content & character design system (AI-first)

### 12.1 Character Bible format (machine-readable)

Each idol is a JSON card the pipeline consumes:

```json
{
  "id": "mika_aoi",
  "name": "Mika Aoi",
  "designAge": 22,
  "archetype": "Soft",
  "palette": ["#F7C6D0", "#FFFFFF", "#7EC8E3"],
  "hair": "short lavender bob, slightly messy bangs",
  "eyes": "large aqua, gentle highlight",
  "signature": "tiny star hairpin",
  "personality": ["shy", "earnest", "wry humor"],
  "voice": "soft, trailing uwu on excited lines",
  "taboos": ["never childlike body", "no real-person likeness"],
  "glowNotes": {
    "0": "oversized hoodie, bedroom LED, nervous smile",
    "1": "debut sailor-idol mix, clean makeup",
    "2": "pastel cardigan set, stronger eye sparkle",
    "3": "full uwu idol costume, heart motifs, practiced peace sign",
    "4": "concert coat + mic, dynamic lean-in pose",
    "5": "legendary aurora dress, soft aura particles"
  }
}
```

### 12.2 Image pipeline

1. **Lock identity** with a character reference sheet (turnaround + face closeups).  
2. Generate Glow Stage sheets from the same bible + “must keep: hairpin, eye color, face structure.”  
3. Human (or agent) QC checklist: age-read as adult, same person, stage readable at 160px width, no text gibberish on clothes.  
4. Export: `idols/{id}/stage_{0-5}.webp` + `thumb.webp` + optional `idle.gif`/`webm`.  
5. Prompt templates live in `/idleidols/pipeline/prompts/` so agents can batch regenerations.

### 12.3 What AI should author routinely

| Asset | AI role | Human role |
|---|---|---|
| Idol bible JSON | draft | approve names/palettes |
| Stage art prompts + gens | generate | QC + pick winner |
| Outfit variants | generate | rarity tagging |
| Bond scenes (short) | write | tone pass |
| Upgrade flavor text | write | scan for cringe/NSFW |
| Daily trend events | write rotating pool | seasonal themes |
| Balance tables | propose from formulas | playtest adjust |
| Localization stubs | translate later | — |

### 12.4 What AI should not freestyle without gates

- Age presentation  
- Real celebrity likeness  
- Explicit NSFW  
- Pay-to-win copy  
- Changing economy constants in production without a versioned balance file  

### 12.5 Agent workflow for this repo

Because battydev.com is vanilla static:

1. Agent edits `idleidols/` on a branch.  
2. Content JSON in `idleidols/data/`.  
3. Art in `idleidols/assets/idols/...`.  
4. Bump `?v=` on CSS/JS when caching matters.  
5. PR → never push straight to `main`.  

A future `idleidols/AGENTS.md` is the local law for tone, rating, and file layout.

### 12.6 “AI does as much as possible” build order

**Phase A — Systems without art dependency:** numbers, save, offline, upgrades, fake placeholder idols (silhouette + color).  
**Phase B — Pipeline:** bible → prompts → batch stage art → wire art keys.  
**Phase C — Content firehose:** 8–12 idols, bond scenes, events.  
**Phase D — Watch-loop + spectacle:** layered puppet, breakthrough makeover, then concert/Tour reel.  
**Phase E — Liveops-lite:** weekly JSON event packs dropped as static files.  
**Phase F — Motion upgrade (optional):** idle WebM loops, then Live2D/Spine only if stills+layers aren’t enough.

---

## 13. Tutorial (first 5 minutes)

1. **Meet Mika** (starter Soft idol). Tap to hype once.  
2. Buy Ring Light (forced affordable). See rate rise.  
3. Fill Glow bar with a guided Heart gift.  
4. Play makeover → Stage 1. Celebrate.  
5. Soft handoff: “Leave her streaming. Come back later for Coins.”  
6. Unlock second upgrade category; open roster tease.

No walls of text. One finger, one lesson at a time.

---

## 14. Meta progression & collection

- **Photocards:** low-rate drops; set completion → tiny global %.  
- **Titles:** “First 10k Fans”, “Uwu Architect”, “Tour Manager S2”.  
- **Fashion Archive:** survives Tours; flex + mild bonuses.  
- **Agency Reputation:** Spark-funded tree.

Collections scratch the long-term itch after income numbers get huge (use suffixes: 1.2K, 3.4M, 1.1B).

---

## 15. Events (liveops without a server, MVP)

Static-scheduled events via dated JSON:

```json
{"id":"white_day_26","start":"2026-03-14","end":"2026-03-21","tipMult":1.25,"theme":"pastel"}
```

Client clock check is fine for a hobby Pages game; expect mild abuse, ignore for v1.

Event types:

- Tip weekend  
- Double Heart gifts  
- Limited outfit scout  
- Trend hashtag challenges  

---

## 16. Character presence & animation (watch loop)

Players should feel they opened an idol stream, not a spreadsheet with a portrait. **Watching her** is a first-class loop beside upgrading.

### 16.1 Design principle

Motion budget goes to the **featured idol**, not the HUD.

| Always on (idle watch) | On interaction | Rare spectacle |
|---|---|---|
| Breathe / sway | Hype reaction | Glow breakthrough makeover |
| Blink | Tip heart burst | Concert / Tour reel |
| Soft eye-shine / sparkle drift | Expression swap | Prestige highlight |
| Ambient stage light pulse | Outfit piece equip flash | |

If the character is static for more than ~2 seconds with zero micro-motion, the game feels dead.

### 16.2 Tech ladder (Pages + AI art friendly)

Do **not** start with Live2D/Spine. Those are best-in-class for idol home screens but fight a solo vanilla/AI pipeline (rigging cost, runtime weight, licensing). Climb only if the watch-loop still feels thin after Layered + clips.

#### Tier 0 — MVP “alive portrait” (ship this)

Stack a few PNG/WebP layers in a `#stage` and animate with CSS/JS:

```text
stage/
  back_glow.webp      # soft radial, slow opacity pulse
  body.webp           # torso + outfit (per Glow Stage)
  face_base.webp      # head without eyes (or full face)
  eyes_open.webp
  eyes_shut.webp      # blink swap every 3–6s
  brow_blush.webp     # optional emotion tint
  front_fx.webp       # sparkles / hearts fringe (higher Glow)
```

Behaviors:

- **Breathe:** `transform: translateY + scale` ~2.5–4s ease-in-out on the whole puppet (amplitude tiny: 2–4px / 1.01 scale).  
- **Blink:** swap eyes layer 80–120ms closed, random interval.  
- **Idle sway:** very slight rotate ±0.6°.  
- **Parallax (optional):** pointer/tilt shifts front_fx opposite body by a few px.  
- **Hype:** short squash-stretch + expression layer (`eyes_sparkle`, `mouth_open`) for 300–500ms, then return to idle.  
- **Reduced motion:** freeze puppet; keep particle bursts minimal or off.

Performance: only the **featured** idol is layered/animated. Roster thumbs stay static.

#### Tier 1 — Expression kit + equip pops

Per idol Glow Stage, small expression pack:

- `neutral`, `happy`, `shy_uwu`, `hype`, `touched` (Hearts gift)

Triggered by game events (upgrade bought, near Glow fill, offline claim). Still image swaps or 2-frame mouths — not full lip sync.

Outfit buys play a **wardrobe flash**: brief white dissolve, new body layer, tiny confetti.

#### Tier 2 — Short loop clips (AI-assisted)

For Glow Stages that deserve “she’s really live”:

- 2–4s seamless **WebM/VP9** (with alpha if feasible) or sprite sheet of idle motion (hair drift, blink baked, light sway).  
- Generate via ChatGPT/video tools or AnimateDiff-style pipelines from the locked still; QC for face stability.  
- Use as `<video muted loop playsinline>` behind or instead of layered still when `prefers-reduced-motion` is off and battery/network OK.  
- Fallback: Tier 0 layers.

File budget target: ≤ ~800KB–1.5MB per featured idle loop; one active loop at a time.

#### Tier 3 — Live2D / Spine (optional endgame)

Only if we want BanG Dream–style home intimacy:

- Requires dedicated rigging (not fully AI-automated).  
- Cubism/Spine runtime + model size must stay mobile-safe.  
- Treat as a **premium presentation upgrade** for main cast after the economy ships — not a blocker for MVP.

### 16.3 Spectacle animations (must feel expensive)

**Glow breakthrough (the money shot):**

1. Dim stage, spotlight on idol (0.3s).  
2. Spin/flash wardrobe silhouette or curtain wipe (0.8–1.5s).  
3. Crossfade layers Stage N → N+1 (or swap video).  
4. Fan-chat flood + coin/heart fountain (1.5s).  
5. New idle breath starts; income ticker rolls up.

Skipable after first view; never skip the art reveal on first breakthrough of a stage.

**Offline claim:** short “stream ended” recap with one expression + coin count-up.  
**Tour prestige:** 5–8s highlight reel stitching Glow art + peak Fans — can be sequenced stills + music sting if video is too heavy.

### 16.4 AI pipeline for motion

| Asset | How AI helps | Human/agent QC |
|---|---|---|
| Layer plates | Prompt “same pose, remove eyes / isolate sparkle overlay” from master still | Alignment pixel-check |
| Blink / expression variants | Same face, new eyes/mouth only | Identity lock |
| Idle WebM | Image-to-video from Glow still, low motion | No face melt, loop seam |
| Breakthrough FX | Generative sparkles as transparent overlays | Readability at phone size |

Prompt pack extension: after stills lock, generate **eyes_shut** and **front_fx** companions from the same Glow still before any video attempts.

### 16.5 Watch-loop UX rules

1. Featured idol is always animating lightly while the shop sheet is open — upgrades don’t hide her completely (use a bottom sheet, not a full-screen replace).  
2. Tapping her is never “empty”; even at max Hype, play a cute reject/ack line + micro-react.  
3. After 30s idle, play a rare ambient beat (stretch, wave, sip water) so AFK watching still pays emotionally.  
4. Numbers may tick in the chrome; the eye should rest on her face.  
5. Desktop: same portrait column — do not widen into a dead side panel without a second stream slot.

### 16.6 MVP animation acceptance

Ship when:

- Mika Glow 0–1 each have breathe + blink.  
- Hype produces a visible reaction every tap.  
- Glow 0→1 breakthrough is a staged sequence, not an instant PNG swap.  
- `prefers-reduced-motion` doesn’t brick the game.

---

## 17. Audio & juice

- Soft UI ticks on Coin gain (optional mute).  
- Chord sting on Glow breakthrough.  
- Idle room tone very quiet.  
- Floating +Coins, heart bursts, screen flash (respect `prefers-reduced-motion`).  
- Sync big juice to character reactions (tap her → hearts from her, not from a random HUD corner).

Juice > more systems — but **character motion > coin popups** when budgets conflict.

---

## 18. Technical architecture (Pages-friendly)

```
idleidols/
  index.html          # game shell (or hub → play.html later)
  styles.css
  app.js              # boot
  js/
    state.js          # save model
    economy.js        # formulas
    loop.js           # tick + offline
    stage.js          # layered idol puppet, blink/breathe/hype
    ui.js
    input.js          # gesture locks + hype
  data/
    idols.json
    upgrades.json
    facilities.json
    balance.json
    events.json
  assets/
    idols/{id}/stage_{n}/   # body, eyes_open, eyes_shut, fx, optional idle.webm
    concepts/               # pre-prod ChatGPT keepers
    ui/...
  pipeline/           # prompts + scripts for agents (not required at runtime)
  GAME_DESIGN.md
  AGENTS.md
```

**Save format:** versioned JSON in localStorage (`idleIdols.save.v1`). Include `lastTick` ISO timestamp for offline calc.

**No build step** unless owner later asks. Match repo AGENTS.md.

---

## 19. Analytics & tuning (lightweight)

Even without a backend, log locally:

- Time to first Glow  
- Upgrades bought  
- Prestige count  
- Session length  

Optional later: anonymous event POSTs if a tiny endpoint exists. Not required for fun.

Balance process:

1. Play 30 minutes → adjust `r` costs.  
2. Simulate 7 days in a script (agent can write `pipeline/simulate.mjs`).  
3. Ensure always a next goal within one screen.

---

## 20. Monetization (optional, later)

Allowed:

- Cosmetic outfits  
- Scout tickets  
- Offline claim boosters (small)  
- Ad-watch for double claim (optional)

Forbidden:

- Permanent raw income multipliers for cash  
- Loot boxes of power with bad odds as primary income  
- Energy that blocks idle collection  

For a personal Pages game, **zero IAP is valid**. Design the loop to be complete without money.

---

## 21. Success metrics (design intent)

A “good incremental” here means:

1. Player can leave for 8 hours and feel a pleasant claim.  
2. Returning player always sees a near-complete bar or affordable upgrade.  
3. Glow Stages create screenshot-worthy moments.  
4. Day 7 player has a favorite idol and a fashion goal.  
5. Prestige is exciting, not obligatory chores.

---

## 22. MVP scope (ship to /idleidols/)

Must:

- 1–3 idols (Mika + 1–2)  
- Coins, Fans, Hearts  
- Presence upgrades + 5 Glow Stages on starter  
- Merch unlock  
- Offline earnings + claim  
- Mobile shell with zoom/gesture locks  
- Save/load  
- Placeholder or first-pass AI art for Mika stages 0–2  
- Tier 0 stage puppet: breathe + blink + hype react + Glow breakthrough sequence  

Nice:

- Fan Club  
- 2nd stream slot  
- Tour prestige  
- Expression kit + rare AFK beats  

Later:

- Full roster (8–12)  
- Concerts  
- Events JSON  
- Photocards  
- Idle WebM loops / optional Live2D for mains  

---

## 23. Starter cast (seed)

### Mika Aoi — Soft (starter)
Shy bedroom streamer → gentle uwu angel. Teaches Hearts and Glow.

### Rina “Rin” Kaze — Bright
Genki chaos, great for tip bursts and buzz events.

### Sera Night — Cool
Fashion-forward; merch ASPU queen.

### Lune Hoshino — Dream
Concert payout specialist; late unlock.

### Bebi Hex — Chaos (clearly adult, gremlin energy)
Event luck / viral clips; comic relief without child coding. Name styling carefully in UI (avoid “baby” implications — consider rename to **Hexa Bebop** or **Bebi Hex** with adult design locked).

*Naming QC required before public art drops.*

---

## 24. Narrative tone

Light management comedy + affection.

- Fans are exaggerated wholesome simps.  
- Idols are professionals growing confidence.  
- Player is manager-producer, not a predator. Copy stays: “coach”, “debut”, “comeback”, “fans adore her look”.  

Avoid: ownership language that feels gross, blackmail plots, underage school settings. If school-uniform-adjacent fashion appears, frame as **stage costume** for adult idols, not students.

---

## 25. Risk register

| Risk | Mitigation |
|---|---|
| Public repo + cute girl art drama | Clear adult design age; tasteful rating; QC gate |
| Idle genre flatness | Glow rituals + fashion collection + alive stage puppet |
| Mobile zoom / scroll jank | Gesture locks from day one |
| AI art inconsistency | Locked bible + reference sheet mandatory |
| Static portrait = dead game | Tier 0 layered breathe/blink before new systems |
| Live2D too early | Economy + layered watch-loop first; rig later only if needed |
| Number inflation unreadability | Suffix formatting + soft prestige |
| Scope explosion | MVP = Mika economy first |

---

## 26. Immediate next build tasks

1. Shell `index.html` + gesture-safe CSS/JS.  
2. `balance.json` + tick loop + offline.  
3. Mika stages as placeholders → AI pipeline pass.  
4. `stage.js` layered puppet (breathe/blink/hype).  
5. Upgrade rows + Glow breakthrough modal.  
6. Save system.  
7. Landing tile on battydev.com home.  
8. Playtest pacing; adjust cost ratios.  

---

## 27. One-line north star

**Leave for work with a rookie on stream; come home to a cuter idol and a fatter tip jar — then decide whether to cash into the next glow-up or save for the Tour.**
