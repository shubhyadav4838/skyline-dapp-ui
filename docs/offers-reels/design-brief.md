# DESIGN BRIEF — Reels & Offers Hub (`offers-reels`)

> **Pipeline Stage:** Finalized autonomously by `ux-selector` + `gamification-ux` from two 4-Pillar `/browser` Research Audits:
> - **Pass 1 (Trust & Safe Zones):** `r/binance` & `r/CelsiusNetwork`, `nngroup.com` (Banner Blindness & Proximity Poisoning), `theuxda.com` (Dopamine Banking), `revolut.com/rev-points/`, `binance.com` Rewards Hub mobile UI, `wildandfreetools.com` (2026 9:16 Safe Zones at `390×844`), `vp0.com` (TikTok Vertical Scroll UI).
> - **Pass 2 (Promotional Carousels & Reels-First Conversion):** `bybit.com/en/trade/spot/token-splash`, `binance.com/en/earn`, `binance.com/en/earn/yield-arena`, `moras.ai/blog/shoppable-video-structure`, `framenotion.com`, `eleken.co`, and `docs.jwplayer.com` (Vertical Video Discovery & CTA Overlays).
> **Design System Target:** SKYLINE V1 — *Institutional 3D Vault* (`#030712` obsidian canvas, `#F5B942` brushed gold uppercase `0.12em` card titles & 3D CTAs, `#38D4FF` verified cyan, `#10B981` active/claimed emerald, `#F43F5E` heart/alert crimson, `JetBrains Mono` `tabular-nums`, `VaultPrimitives.tsx`)
> **Approved Hybrid Formula:** **`L1+` (`L1` + `L2` + `L3`) + `A1+` (`A1` + `A2` + `A3` + `A4`) + `T1+` (`T1` + `T2` + `T3`) + `W1+` (`W1` + `W2` + `W3`)**

---

## 1. Phase 1 → Phase 2 Behavioral Scorecard (`ux-selector` 40-Point Rubric)

| Option | Dopamine & Reward Hit | 3s Memorability & Clarity | Interactivity & Tactile Pull | Product & Money Focus | Total (/40) | Verdict |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **`L1`** — **Reels-First Default Hub** (`Reels Feed` default active, `Offers & Promos` second) + Centered `9:16` Vertical Theatre + Desktop Briefing Companion Rail | 10 | 10 | 10 | 10 | **40/40** | `BASE WINNER` |
| **`L2`** — **Top 3D Widescreen Promo Carousel (`CarouselBanner`)** over 3 Text-Free Obsidian-Gold Renders (`/assets/banners/banner-*.jpg`) with Live React Overlay & Scrim | 10 | 10 | 9 | 10 | **39/40** | `CHERRY-PICKED` |
| **`L3`** — Native-Token Dismissible **`⚡ Limited Offer Spotlight`** Carousel Strip Directly Below `TOTAL BALANCE` Hero Card + Glowing `Reels & Offers` Sidebar Nav | 8 | 10 | 9 | 10 | **37/40** | `CHERRY-PICKED` |
| **`L4`** — Mixed Endless Feed Interleaving Static Promo Banners & Auto-Playing Reels | 6 | 4 | 5 | 4 | **19/40** | `DROPPED` |
| **`A1`** — Real Compressed `9:16` MP4 Autoplay-on-Scroll (`IntersectionObserver`, `480×854` H.264/AAC) + Muted-by-Default Floating Speaker Pill & Tap-to-Pause Isolation | 10 | 10 | 10 | 9 | **39/40** | `BASE WINNER` |
| **`A2`** — Direct Golden **`"Claim Attached Offer"`** Bottom Glassmorphic Reel Overlay (Instant In-Stream Claim + `GoldParticleBurst` + Emerald `Claimed ✓` Morph) | 10 | 9 | 10 | 10 | **39/40** | `CHERRY-PICKED` |
| **`A3`** — One-Tap `"Share + Copy My Referral Link"` With `#10B981` Emerald Checkmark Morph (`1.8s`) + Floating Translucent Right Interaction Rail | 10 | 9 | 10 | 10 | **39/40** | `CHERRY-PICKED` |
| **`A4`** — Carousel Pool-Claimed Progress (`84% claimed`) + Calm Tabular Expiry Clocks + Floating Brushed-Gold Promo Badges (`+15% BOOST`, `2X COMMISSION WEEK`, `VIP FAST-TRACK`) | 9 | 10 | 8 | 10 | **37/40** | `CHERRY-PICKED` |
| **`T1`** — Inline Plain-Language `Eligibility & Snapshot Rules` Disclosure on Every Offer Card (`binance.com` + `r/CelsiusNetwork` Snapshot Reassurance) | 8 | 10 | 9 | 10 | **37/40** | `BASE WINNER` |
| **`T2`** — Semantic Status Taxonomy (`Active`, `Expiring Soon`, `In Progress`, `Claimed`) + Odometer Roll-Up Summary (`READY TO CLAIM` / `CLAIMED THIS CYCLE`) | 8 | 10 | 8 | 10 | **36/40** | `CHERRY-PICKED` |
| **`T3`** — Non-Blocking Gesture-Isolated Safe Zones (`framenotion.com` / `docs.jwplayer.com`: dedicated right stack, `pr-16` captions, top-right mute pill outside CTA thumb zone) | 8 | 10 | 9 | 9 | **36/40** | `CHERRY-PICKED` |
| **`T4`** — Auto-Launching Blocking Promo Pop-Up Modal & Flashing Fake 5-Min Timers | 2 | 3 | 2 | 1 | **8/40** | `DROPPED` |
| **`W1`** — Auto-Playing Swipeable 3-Slide Widescreen Carousel (`CarouselBanner` hero & compact variants with hover pause, indicator dots, desktop prev/next arrows, pointer swipe) | 9 | 10 | 10 | 10 | **39/40** | `BASE WINNER` |
| **`W2`** — High-Stakes 3D Glass Offers Grid (`OdometerNumber` + `GoldParticleBurst` + Golden Prism Ripple + `SegmentedEnergyBar`) | 9 | 10 | 9 | 10 | **38/40** | `CHERRY-PICKED` |
| **`W3`** — Zero-Failure Animated Obsidian-Gold Poster Layer Beneath Real `<video>` Clips (100% playback reliability + zero blank frames) | 9 | 9 | 9 | 9 | **36/40** | `CHERRY-PICKED` |
| **`W4`** — Casino Spin-the-Wheel Bonus Popup | 5 | 4 | 6 | 2 | **17/40** | `DROPPED` |

### 3-Line First-Time User Rationale
Defaulting `/offers` to **Reels Feed** harnesses immediate short-form vertical video retention (`9:16` snap-scrolling over real compressed MP4 clips) while anchoring a single crisp golden **`Claim Attached Offer`** glassmorphic pill and one-tap **`Share + Copy My Referral Link`** button right in the mobile thumb zone (`docs.jwplayer.com` / `moras.ai`). Switching to **Offers & Promos** opens with an auto-playing 3D obsidian-gold **Carousel Banner** featuring pool-claimed progress (`84% claimed`), `tabular-nums` expiry clocks, and floating multiplier pills (`+15% BOOST`, `2X COMMISSION WEEK`, `VIP FAST-TRACK`) backed by transparent snapshot-protection disclosures (`bybit.com` / `binance.com`). On `/`, the sleek dismissible **`⚡ Limited Offer Spotlight`** carousel sits directly below `TOTAL BALANCE`, preventing Nielsen Norman Group banner blindness while funneling users cleanly into `/offers`.

---

## 2. Target 3-Second Emotion & Behavioral Objective

Within **3 seconds** of entering `/offers`, a first-time user must feel:
> **"This feels like a sleek private wealth briefing—not crypto ad spam. An authentic vertical reel is already playing smoothly in front of me, I can mute, like, copy my referral link, or claim the attached bonus in one tap, or swipe through live luxury 3D offer campaigns."**

---

## 3. Approved Hybrid Layout Blueprint (`1440px` Desktop & `390px` Mobile)

Inherits the V1 Global Shell (`w-64` desktop sidebar / slide-over mobile drawer, sticky `MEMBERSHIP / REELS & OFFERS` header, `Verified On-Chain • Audit Active` cyan pill, `SECURE MEMBER AREA` gold pill). Navigation entry across all shells displays a glowing `Flame` icon, **`Reels & Offers`** label, and `.dot-pulse-gold` badge.

### A. Dashboard Integration (`DashboardOfferStrip.tsx`)
- **Placement:** Sleekly positioned directly below `TOTAL BALANCE` Hero Vault Card on `/` (preserving `TOTAL BALANCE` as the #1 focal anchor).
- **Anatomy:** Powered by `<CarouselBanner variant="compact" />` featuring `"⚡ Limited Offer Spotlight"`, subtle 3D artwork right-bleed behind dark scrim, live rotating slides (3 campaigns), `tabular-nums` countdown, indicator dots, `Reels` quick shortcut pill, prominent **`Claim / View Offer →`** button, and dismiss `×` button.

### B. `/offers` Default Tab — `ReelsTab.tsx` (`Reels Feed` Default)
- **Top Segmented Toggle (`OffersHubPage.tsx`):** `[ Reels Feed ]` (default active) | `[ Offers & Promos ]`.
- **Mobile (`390×844`):** Single-column `9:16` snap-scroll viewport (`scroll-snap-type: y mandatory`, `snap-always`) with zero horizontal overflow (`<= 390px`).
- **Desktop (`1440×900`):** `lg:grid-cols-[380px_minmax(0,1fr)]` pairing the centered `380×695` `9:16` player on the left with the `NOW PLAYING BRIEFING` + Referral Attribution + `BRIEFING QUEUE` companion rail on the right.
- **Per-Reel Player Ergonomics (`public/demo-reels/reel1.mp4`–`reel4.mp4`):**
  - `IntersectionObserver` (`threshold: 0.65`) auto-plays the active snapped `<video playsInline loop muted>` and pauses off-screen reels.
  - Background animated institutional obsidian-gold canvas layer sits behind `<video>` so initial buffering or reduced-bandwidth frames never look blank.
  - **Top ~14% Safe Zone:** Story progress segments, verified briefing pill, and isolated top-right Play/Pause + floating Speaker Mute/Unmute pills (`min-h-[36px] min-w-[36px]`).
  - **Center Tap Zone:** Tapping the video stage toggles Play/Pause with a brief translucent glyph, cleanly isolated from action rail & bottom CTA.
  - **Right Floating Translucent Rail (`bottom-[152px]`):** Like button (`Heart` + `tabular-nums`), Views (`Eye` + `tabular-nums`), and **`Share + Copy My Referral Link`** (morphing to `#10B981` emerald checkmark + `Copied!` for `1.8s` + toast).
  - **Bottom Glassmorphic Overlay (`pr-16` above captions):** Video title, active campaign name, reward status, and direct golden **`Claim Attached Offer`** button (`GoldParticleBurst` on claim + instant emerald `Claimed ✓` morph).

### C. `/offers` Second Tab — `OffersTab.tsx` (`Offers & Promos`)
1. **Top 3D Promo Carousel (`CarouselBanner.tsx`, `variant="hero"`):**
   - 3 rotating widescreen cards using `/assets/banners/banner-vip-activation.jpg`, `/assets/banners/banner-mega-yield.jpg`, and `/assets/banners/banner-referral-multiplier.jpg` with protective obsidian scrims.
   - Displays floating brushed-gold promo badge (`+15% BOOST`, `2X COMMISSION WEEK`, `VIP FAST-TRACK`), unified `.vault-gold-title`, bold headline, live `tabular-nums` countdown, tiered pool-claimed meter (`84% claimed` / `71% claimed` / `63% claimed`), golden `Claim Offer` CTA, swipe gestures, hover pause, Prev/Next desktop arrows, and clickable indicator dots.
2. **Odometer Rewards Summary Strip:** `READY TO CLAIM`, `CLAIMED THIS CYCLE`, and `LIVE CAMPAIGNS` (`OdometerNumber` roll-up + golden prism border ripple on claim).
3. **Filter Bar + High-Stakes 3D Glass Offers Grid (`lg:grid-cols-2`):**
   - Cards feature floating gold multiplier badges, `.vault-gold-title` (`#F5B942`, uppercase `0.12em`), `#10B981` emerald active/claimed pills, `JetBrains Mono` `tabular-nums` countdowns, `SegmentedEnergyBar`, inline `Eligibility & Snapshot Rules` disclosure, `"Watch Reel"` shortcut, and golden `"Claim Offer"` CTA.

---

## 4. Phase 2: Gamification & Motion Blueprint (`gamification-ux`)

| Trigger / Surface | Psychology Principle | 60fps Spec |
| :--- | :--- | :--- |
| **Auto-Play Snapped Reels (`reel1–4.mp4`)** | Variable-Ratio Immersion | `scroll-snap-type: y mandatory` + `IntersectionObserver` (`0.65`) auto-play + off-screen `.pause()`. |
| **Direct `"Claim Attached Offer"` in Reels** | Zero-Friction Prompt | One-tap in-stream claim fires `GoldParticleBurst`, increments `CLAIMED THIS CYCLE`, morphs button to emerald `Claimed ✓`, and fires glass toast. |
| **`CarouselBanner` Auto-Slide (`5.5s`)** | Novelty & Pool Scarcity | GPU `AnimatePresence` cross-slide, hover/focus pause, touch swipe (`40px`), and `84% claimed` segmented progress bar. |
| **Claim Celebration in Offers** | Tactile Value Affordance | `.btn-vault-gold` diagonal specular sweep + `active:translate-y-[2px]` + `GoldParticleBurst` + subtle golden prism ripple + `OdometerNumber` roll-up. |
| **Right-Rail Referral Share** | Social Loop Momentum | Gold frosted `Share2` morphs into `#10B981` emerald `Check` (`Copied!`) for `1.8s` + attributed `?ref=PCQPFJNC&reel=<slug>` link. |
