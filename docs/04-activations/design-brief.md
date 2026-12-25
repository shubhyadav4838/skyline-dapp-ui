# DESIGN BRIEF — Activations (`04-activations`)

> **Pipeline Stage:** Finalized autonomously by `ux-selector` from `ui-researcher` 4-Pillar Audit (Reddit/Medium staking hesitation & manual-review UX, Behavioral Psychology Hick's Law / Preview-Before-Commit / Endowed Progress / Loss Aversion / ROI Cap, live browser audit of `app.aave.com`, `app.aave.com/sgho/`, and `app.ethena.fi` at `1440px` & `390px`, plus Robinhood/Coinbase/Duolingo preset-pill & milestone patterns) + `04-activations/ARCHITECTURE.md` + `04-activations/COMPONENTS.md`
> **Design System Target:** SKYLINE V1 — *Institutional 3D Vault* (`#030712` obsidian canvas, `#F5B942` brushed gold uppercase card titles & CTAs, `#38D4FF` verified cyan, `#10B981` active/yield emerald, `VaultPrimitives.tsx`)
> **Approved Hybrid Formula:** **`L1+` (`L1` + `L2` + `L3`) + `A1+` (`A1` + `A2` + `A3`) + `T1+` (`T1` + `T2` + `T3`) + `W1+` (`W1` + `W2`)**

---

## 1. Phase 1 → Phase 2 Behavioral Scorecard (`ux-selector` 40-Point Rubric)

| Option | Dopamine | Clarity | Interactivity | Product Focus | Total (/40) | Verdict |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **`L1`** — Asymmetric 7/5 Activation Configurator Hero + 2-Col Bento Summary + Tabbed Requests/Packages Vault | 9 | 9 | 10 | 10 | **38/40** | `BASE WINNER` |
| **`L2`** — Desktop 6-Col History Table → Stacked 3D Glass Mobile Cards (`<768px`) | 7 | 10 | 9 | 9 | **35/40** | `CHERRY-PICKED` |
| **`L3`** — Active Packages Momentum Deck with One-Tap "Top Up / Re-activate" Scroll-and-Prefill | 9 | 8 | 9 | 8 | **34/40** | `CHERRY-PICKED` |
| **`L4`** — Auth-Gated Modal-Only Deposit Form (Ethena pattern) | 6 | 7 | 6 | 6 | **25/40** | `DROPPED` |
| **`A1`** — Real-Time Odometer Yield Previewer + Synced Preset Pills (`$100/$200/$300/$500`) & Step-`$100` Slider | 10 | 9 | 10 | 9 | **38/40** | `BASE WINNER` |
| **`A2`** — Tactile Metallic Gold `Submit activation` Sequence + `GoldParticleBurst` + Instant Pending Row Reveal + Demo Approval Toggle | 10 | 8 | 10 | 9 | **37/40** | `CHERRY-PICKED` |
| **`A3`** — Glowing Segmented 200% Cap Progress Bars + Remaining Days Countdown + Approaching-Cap Nudge (`>=75%`) | 9 | 9 | 8 | 9 | **35/40** | `CHERRY-PICKED` |
| **`A4`** — Hold-to-Confirm 1.5s Press Gesture | 7 | 6 | 7 | 6 | **26/40** | `DROPPED` |
| **`T1`** — Inline Pre-Confirmation Financial Receipt + `$0.00` Fee + Wallet Balance Check + `Verified Smart Contract • Instant Queue` Badge Above CTA | 8 | 10 | 10 | 10 | **38/40** | `BASE WINNER` |
| **`T2`** — 3-Step Manual Review Transparency Timeline + Verbatim 3-Level Sponsor Payout Breakdown | 7 | 10 | 9 | 10 | **36/40** | `CHERRY-PICKED` |
| **`T3`** — 1-Click Copyable Tx Hashes (`0x...`) + Live `Last synced` Stamp + Properly Spaced `Minimum / Step / Payment mode` Meta Chips | 7 | 9 | 9 | 9 | **34/40** | `CHERRY-PICKED` |
| **`T4`** — Floating Bottom Consent/Audit Banner (Aave `390px` anti-pattern) | 4 | 6 | 6 | 8 | **24/40** | `DROPPED` |
| **`W1`** — Interactive Amount Configurator (`Amount (USD)` + 4 Presets + Step Slider + Live ROI/Cap Roll-Up) | 9 | 9 | 10 | 9 | **37/40** | `BASE WINNER` |
| **`W2`** — `Active Packages` / `Activation History` Tab Switcher + Status Filter Pills + Empty/Populated Preview Toggle | 8 | 9 | 9 | 9 | **35/40** | `CHERRY-PICKED` |
| **`W3`** — Multi-Chain Bridge / Token Swap Widget | 6 | 6 | 7 | 7 | **26/40** | `DROPPED` |

### 3-Line First-Time User Rationale
A first-time investor lands on a calm, unclipped activation configurator where tapping `$500.00` or sliding immediately previews daily ROI, 30-day return, and 200% cap in tabular numbers—eliminating math anxiety and hesitation. Right above the metallic gold CTA, a plain-English receipt (`$0.00` fee, wallet balance check, manual review timeline) replaces "black box" deposit fear with institutional clarity. Once submitted, the request animates into a trackable pending card and upgrades seamlessly into segmented active-package cap trackers with zero clutter on `390px` mobile.

---

## 2. Target 3-Second Emotion & Behavioral Objective

Within **3 seconds** of opening the Activations screen, a first-time user must feel:
> **"I know the exact minimum, step rule, fee, and projected return before I commit a dollar, I understand how manual review activates my account and pays 3 upline levels, and tracking my active packages or submitting a new one feels effortless and safe."**

---

## 3. Approved Hybrid Layout Blueprint (`1440px` Desktop & `390px` Mobile)

Inherits the exact V1 Global Shell (`w-64` desktop sidebar / slide-over mobile drawer with fixed top-right close button, sticky `TopHeaderBar` with `MEMBERSHIP / ACTIVATIONS` breadcrumb, `Verified On-Chain • Audit Active`, `SECURE MEMBER AREA`, `Sign out`, and single-line `LIVE` activation queue strip).

### Desktop (`1440px`) Hierarchy
1. **Top `PageHeader` Row:**
   - `<h1>`: `Activations` + verbatim 2-line subtitle (`"Activate your account to start earning. Every approved activation adds to your principal and pays level income to your uplines."`).
   - Right utility controls: `Last synced` mono stamp, `ACTIVE PACKAGES / EMPTY STATE` preview toggle, `Refresh` button.
2. **Row 1 — Asymmetric 7/5 Activation Configurator Hero (`L1` + `A1` + `A2` + `T1` + `T2` + `T3` + `W1`):**
   - **Left 7 Columns (`ActivationFormCard` — `TiltCard variant="gold" heroSweep`):**
     - `PACKAGE ACTIVATION` title + `VaultMedallion` + `0.50% / DAY ROI • 200% CAP` emerald badge.
     - Properly spaced 3-cell `ActivationMetaChip` row (`Minimum` `$100.00` | `Step` `$100.00` | `Payment mode` `Manual review`).
     - `AmountInputWithPresets` (`Amount (USD)` input + `-$100` / `+$100` steppers + 4 exact preset pills `$100.00`, `$200.00`, `$300.00`, `$500.00` with `POPULAR` tag on `$500.00` + synced `.vault-range` slider).
     - Recessed **Live Yield Previewer Strip** (`EST. DAILY ROI (0.5%)`, `30-DAY ESTIMATE`, `200% TOTAL CAP`).
     - Stacked `OptionalTextInput` fields: `Transaction hash (optional)` (`0x...`) + `Reference / note (optional)` (`Payment reference`).
     - **Pre-Confirmation Receipt & Trust Anchor** directly above CTA (`Total Activation`, `Platform Fee: $0.00`, `Wallet Check` status, and `"Verified Smart Contract • Instant Queue • Transparent Manual Review"` badge).
     - Metallic gold `Submit activation` CTA (`GoldVaultButton`) with `GoldParticleBurst` on submit.
   - **Right 5 Columns (`ActivationInfoCard` — `TiltCard variant="sapphire"`):**
     - `HOW ACTIVATION WORKS` title + `VaultMedallion`.
     - Exact verbatim 4-line explanatory paragraph from `COMPONENTS.md`.
     - 3-Step Endowed Progress Verification Timeline (`01 • Submit Request`, `02 • Admin Verification`, `03 • Principal & Rewards Active`).
     - 3-Level Upline Trigger chip row (`Level 1`, `Level 2`, `Level 3`) + reward-level re-evaluation note.
3. **Row 2 — Crisp 2-Column Bento Summary Tiles:**
   - **Left Tile (`ACTIVE PRINCIPAL & PACKAGES`):** `OdometerNumber` total active principal, `MiniSparklineV1`, active package count, emerald daily accrual rate.
   - **Right Tile (`AVAILABLE WALLET & CAP HEADROOM`):** `OdometerNumber` available wallet balance, total remaining 200% cap headroom, and conditional `"Near cap • Top Up →"` gold nudge when any package reaches `>= 75%`.
4. **Row 3 — Full-Width `YOUR ACTIVATION REQUESTS` Vault Card (`L2` + `L3` + `A3` + `T3` + `W2`):**
   - Header: `YOUR ACTIVATION REQUESTS` (`vault-gold-title`) + Segmented Tab Switcher (`Active Packages (N)` | `Activation History (M)`).
   - **`Active Packages` Tab:** 3-column grid of `vault-titanium` momentum cards with segmented 200% cap bars, remaining days estimate, pulsing `Near Cap` badge (`>=75%`), and one-tap `Re-activate / Top Up` CTA.
   - **`Activation History` Tab:** Status filter pills (`All`, `Approved`, `Pending review`, `Rejected`), desktop 6-column table (`REQUEST & DATE`, `AMOUNT`, `TX HASH`, `REFERENCE`, `STATUS`, `OUTCOME / ACTION` including `Simulate Approval` on pending rows), and verbatim dashed empty state (`"No activation requests yet"` / `"Use the form above to submit your first activation."`).

### Mobile (`390px`) Hierarchy
- Single-column vertical stack with zero horizontal overflow (`scrollWidth <= innerWidth`):
  1. Compact sticky header (`MEMBERSHIP / ACTIVATIONS`) + single-line `LIVE` queue strip.
  2. `PageHeader` with wrapped utility controls (`Last synced`, toggle, `Refresh`).
  3. `ActivationFormCard` first (thumb-zone preset pills, slider, yield previewer, receipt, full-width `Submit activation` CTA).
  4. `ActivationInfoCard` second (verbatim copy + 3-step timeline).
  5. Stacked 2-tile Bento summary (`Active Principal` / `Available Wallet`).
  6. `YOUR ACTIVATION REQUESTS` with wrapped tabs/filters and stacked 3D `vault-titanium` cards (`<768px`) instead of wide tables.

---

## 4. Behavioral & Dopamine Triggers (`gamification-ux`)

| Trigger / Surface | Psychology Mechanism | Motion / Micro-Interaction Spec |
| :--- | :--- | :--- |
| **Live Yield Previewer (`A1` + `W1`)** | Reward Anticipation & Hick's Law | Preset pills (`$100/$200/$300/$500`), steppers, and `.vault-range` slider sync instantaneously to roll up daily ROI, 30-day return, and 200% cap (`tabular-nums`, CLS = 0). |
| **Tactile Activation Sequence (`A2`)** | Tactile Value Affordance | Metallic gold press (`active:translate-y-[2px]`), 450ms submitting state, `GoldParticleBurst`, instant prepend to `Activation History` as `Pending review`, glass toast, plus `Simulate Approval` to preview the full lifecycle. |
| **Active Package Momentum (`A3` + `L3`)** | Endowed Progress & Loss Aversion | 16-segment glowing cyan-to-gold cap bars with leading pulse, remaining days estimate, `Near Cap` badge at `>=75%`, and one-tap `Re-activate / Top Up` prefill + smooth scroll. |
| **Pre-Commit Receipt & Timeline (`T1` + `T2`)** | Preview-Before-Commit & Visceral Trust | Transparent `$0.00` fee, wallet balance check, verified contract badge above CTA, and 3-step manual review SLA timeline. |
| **Tx Hash Copy (`T3`)** | Auditability | 1-click copy on `0x...` hashes morphs copy icon to emerald checkmark (`1.8s`) + toast. |

---

## 5. 100% `COMPONENTS.md` Field Mapping (Zero Data Loss)

| # | `COMPONENTS.md` Component | Required Labels / Data Fields | Destination in Approved Hybrid |
| :- | :--- | :--- | :--- |
| 1 | `SidebarBrandHeader` | `SL`, `SKY LINE`, `MEMBER SPACE` | `ActivationsShell.tsx` Global V1 Sidebar Top |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | `MEMBER SERVICES`, 6 nav links (`Activations` active) | `ActivationsShell.tsx` (`#F5B942` active pill on `Activations`) |
| 3 | `PrivacyNoticeCard` | `Private by design`, `"Your records are only visible to you and authorised staff."` | `ActivationsShell.tsx` Lower Sidebar |
| 4 | `MemberFooterProfile` | `SY`, `Shubh Yadav`, `SKY ONE MEMBER` | `ActivationsShell.tsx` Sidebar Footer |
| 5 | `TopHeaderBar` & `Breadcrumb` | `MEMBERSHIP / ACTIVATIONS` | `ActivationsShell.tsx` Sticky Top Header Left |
| 6 | `SecurityStatusPill` | `SECURE MEMBER AREA` (+ V1 `Verified On-Chain • Audit Active`) | `ActivationsShell.tsx` Sticky Top Header Right |
| 7 | `SignOutButton` | `Sign out` | `ActivationsShell.tsx` Sticky Top Header Far Right |
| 8 | `PageHeader` | `Activations`, verbatim 2-line subtitle, `Refresh` | `ActivationsPage.tsx` Top Hero Band |
| 9 | `ActivationFormCard` | `amountUsd`, `txHash`, `reference`, submit action | `ActivationConfiguratorHero.tsx` Left (`lg:col-span-7`) |
| 10 | `ActivationMetaChip` (×3) | `Minimum` `$100.00`, `Step` `$100.00`, `Payment mode` `Manual review` (spaced!) | `ActivationConfiguratorHero.tsx` Top of Form Card |
| 11 | `AmountInputWithPresets` | `Amount (USD)`, `"100.00"`, `["$100.00", "$200.00", "$300.00", "$500.00"]` | `ActivationConfiguratorHero.tsx` Inside Form Card |
| 12 | `OptionalTextInput` (×2) | `Transaction hash (optional)` (`0x...`), `Reference / note (optional)` (`Payment reference`) | `ActivationConfiguratorHero.tsx` Inside Form Card |
| 13 | `SubmitActivationButton` | `Submit activation` (enabled/disabled/submitting) | `ActivationConfiguratorHero.tsx` Bottom of Form Card |
| 14 | `ActivationInfoCard` | Verbatim 4-line explanatory paragraph | `ActivationConfiguratorHero.tsx` Right (`lg:col-span-5`) |
| 15 | `ActivationRequestsCard` | `YOUR ACTIVATION REQUESTS`, `"No activation requests yet"`, `"Use the form above to submit your first activation."` | `ActivationRequestsCard.tsx` Full-Width Bottom Vault Card |

---

## 6. Guardrails & Rejected Anti-Patterns

- **Fixed Screenshot Zero-Gap Bug:** Never render `Minimum$100.00` flush—every `ActivationMetaChip` uses explicit stacked/flex spacing and clear typographic contrast.
- **Unclipped 3D Shadows:** Never wrap `TiltCard` in `overflow-hidden` outer containers.
- **Dropped `L4` (Auth-Gated Modal-Only Deposit):** Authenticated members should immediately configure and preview packages without extra clicks.
- **Dropped `A4` (Hold-to-Confirm 1.5s):** Adds friction on a manual-review request flow that already has a clear pre-confirmation receipt and admin approval step.
- **Dropped `T4` (Floating Bottom Banner):** Avoids Aave's `390px` mobile anti-pattern of blocking the lower half of the primary deposit CTA.
- **Dropped `W3` (Multi-Chain Bridge/Swap):** Out of scope for USD step-`$100` manual-review activations.
