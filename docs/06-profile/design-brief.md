# DESIGN BRIEF — Profile (`06-profile`)

> **Pipeline Stage:** Finalized autonomously by `ux-selector` from `ui-researcher` 4-Pillar Audit (Reddit/crypto wallet UX threads via `duckduckgo.com`, `medium.com/@Praxen` malicious signing UX tweaks, `www.nngroup.com/articles/progressive-disclosure/`, live inspection of `app.hyperliquid.xyz`, `app.ethena.fi`, `pro.kraken.com`, and `app.aave.com` at `1440px` & `390px`) + `06-profile/ARCHITECTURE.md` + `06-profile/COMPONENTS.md`
> **Design System Target:** SKYLINE V1 — *Institutional 3D Vault* (`#030712` obsidian canvas, `#F5B942` brushed gold uppercase card titles & CTAs, `#38D4FF` verified cyan, `#10B981` verified/saved emerald, `#F43F5E` validation/sign-out/error crimson, `VaultPrimitives.tsx`)
> **Approved Hybrid Formula:** **`L1+` (`L1` + `L2`) + `A1+` (`A1` + `A2` + `A3`) + `T1+` (`T1` + `T2` + `T3`) + `W1+` (`W1` + `W2`)**

---

## 1. Phase 1 → Phase 2 Behavioral Scorecard (`ux-selector` 40-Point Rubric)

| Option | Status Pride / Satisfaction | 3s Memorability & Clarity | Interactivity & Tactile Pull | Product & Security Focus | Total (/40) | Verdict |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **`L1`** — Dominant Private Vault VIP Identity Hero + 2-Col Bento (`ACCOUNT` + `PLAN STANDING`) + Asymmetric 7/5 (`PAYOUT WALLET` + `SECURITY & PREFERENCES`) | 10 | 10 | 9 | 10 | **39/40** | `BASE WINNER` |
| **`L2`** — NN/g 2-Level Progressive Disclosure (Read-Only Identity + Inline `Edit details` Toggle) & `390px` Single-Column Stack | 8 | 10 | 9 | 10 | **37/40** | `CHERRY-PICKED` |
| **`L3`** — Multi-Tab Settings Hiding Standing & Payout Wallet Behind Tabs | 5 | 6 | 7 | 6 | **24/40** | `DROPPED` |
| **`L4`** — Flat Generic Account Form Table | 4 | 6 | 5 | 6 | **21/40** | `DROPPED` |
| **`A1`** — Live Account Security & Profile Strength `OrbitalProgressRing` + Dynamic Checklist (Endowed Progress) | 10 | 10 | 9 | 9 | **38/40** | `BASE WINNER` |
| **`A2`** — One-Tap Copy Pills (`Member ID`, `Registration wallet`, `Referral code`, `Referral link`, `Payout wallet`, `Sponsor code`) Morphing to Emerald Checkmark (`1.5s`) + Frosted Toast | 9 | 10 | 10 | 8 | **37/40** | `CHERRY-PICKED` |
| **`A3`** — Physical 3D Tactile Toggle Switches (`role="switch"`, `min-h-[44px]`) for Security & Notification Preferences | 8 | 9 | 10 | 8 | **35/40** | `CHERRY-PICKED` |
| **`A4`** — Noisy FOMO Live Marquee Payout Strip | 3 | 4 | 4 | 4 | **15/40** | `DROPPED` |
| **`T1`** — Positive-Friction Frosted Glass Confirmation Modal with Plain-Language "Signature Nutrition Label" & First-6/Last-6 **Current → New** Address Diff (+ Sign-Out Confirm) | 9 | 10 | 10 | 10 | **39/40** | `BASE WINNER` |
| **`T2`** — `"End-to-End Encrypted • Verified On-Chain Identity"` Hero Badge + Plain-Language `"Passwordless Wallet-Signature Auth"` Assurance Box | 9 | 10 | 8 | 10 | **37/40** | `CHERRY-PICKED` |
| **`T3`** — Real-Time 42-Char EVM Validation (`^0x[a-fA-F0-9]{40}$`), Live Char Counter, Same-Address Guard & Checksum Advisory | 8 | 9 | 9 | 10 | **36/40** | `CHERRY-PICKED` |
| **`T4`** — Silent One-Click Wallet Overwrite Without Diff Review | 2 | 4 | 4 | 2 | **12/40** | `DROPPED` |
| **`W1`** — Complete `PAYOUT WALLET` Inspector & Updater with Head/Tail Checksum Highlight, Copy, Validated Input, Modal Confirm & `GoldParticleBurst` | 10 | 10 | 9 | 10 | **39/40** | `BASE WINNER` |
| **`W2`** — `ACTIVE MEMBER / INACTIVE STATE` Preview Toggle + `Last synced` + `Refresh` + Properly Spaced `SPONSOR` Box + 2×2 `PLAN STANDING` `OdometerNumber` Grid | 9 | 9 | 9 | 9 | **36/40** | `CHERRY-PICKED` |
| **`W3`** — Legacy Change Password Form | 3 | 4 | 4 | 3 | **14/40** | `DROPPED` |

### 3-Line First-Time User Rationale
On a Profile & Security hub, calm **VIP identity pride + visible protection** outperforms noisy hype: the sculpted **Private Vault Member Card** immediately elevates the user's status with copyable Member ID and Referral pills alongside a live `ACCOUNT SECURITY` orbital ring that rewards enabled safeguards (Endowed Progress). Grouping `ACCOUNT` (read-only by default with NN/g progressive-disclosure `Edit details`) and `PLAN STANDING` (`OdometerNumber` 2×2 KPIs + referral link + spaced sponsor box) above a dedicated `PAYOUT WALLET` & `SECURITY & PREFERENCES` protection zone eliminates form fatigue. Before any irreversible payout-address change or sign-out, a frosted-glass confirmation modal renders a plain-language **"Signature Nutrition Label"** and highlighted first-6/last-6 **Current → New** address diff to neutralize clipboard-hijack anxiety (aligned with Reddit sentiment, `medium.com/@Praxen`, and `www.nngroup.com`).

---

## 2. Target 3-Second Emotion & Behavioral Objective

Within **3 seconds** of opening the Profile screen, a first-time user must feel:
> **"I belong to a private, verified institutional vault — my identity and plan standing are crystal clear, my passwordless wallet-signature security is visibly active, and changing my payout wallet is protected by real-time checks and an explicit visual diff before anything updates."**

---

## 3. Approved Hybrid Layout Blueprint (`1440px` Desktop & `390px` Mobile)

Inherits the exact V1 Global Shell (`w-64` desktop sidebar / slide-over mobile drawer with top-right close button, sticky `TopHeaderBar` with `MEMBERSHIP / PROFILE` breadcrumb, `Verified On-Chain • Audit Active` cyan pill, `SECURE MEMBER AREA` gold pill, and `Sign out` tucked below the member profile card inside the sidebar / mobile burger menu so the top header never tempts accidental sign-out). **No FOMO live marquee strip** is rendered on Profile to keep focus calm and authoritative.

### Desktop (`1440px`) Hierarchy
1. **Top `PageHeader` Row:**
   - `<h1>`: `Profile` + verbatim subtitle (`"Your wallet-linked account details. There is no password: access is proven by signing with your wallet."`).
   - Right utility controls: `Last synced` mono stamp, `ACTIVE MEMBER / INACTIVE STATE` preview toggle, `Refresh` button.
2. **Row 1 — Dominant Hero `ProfileIdentityHero` (`TiltCard variant="gold" heroSweep` + `GoldParticleBurst`):**
   - **Left (`lg:col-span-8`):** `"End-to-End Encrypted • Verified On-Chain Identity"` badge + `SKY ONE MEMBER` VIP pill, large beveled `VaultMedallion` (`SY`), member name (`Shubh Yadav`), `Member` role & `Active`/`Inactive` status badges, copyable `Member ID: #SL-0048` & `Referral: PCQPFJNC` pills (`min-h-[44px]`), compact metadata strip (`Joined 25 Dec 2026, 15:39`, `Sponsor: Administrator (#4)`, `Passwordless Wallet Auth`).
   - **Right (`lg:col-span-4`):** Recessed titanium `ACCOUNT SECURITY` panel containing `OrbitalProgressRing` (live score `85%–100%`) and compact status checklist pills (`Wallet Bound`, `Signature Auth`, `Payout Set`, `Change Lock`).
3. **Row 2 — Symmetric 2-Column `ProfileStandingGrid` (`lg:grid-cols-12`):**
   - **Left (`lg:col-span-6` — `ACCOUNT`):** `.vault-gold-title`, `VaultMedallion`, progressive-disclosure `Edit details` toggle. Read-only 2-column grid with `Name`, `Email`, `Registration wallet` (truncated + copy), `Role` pill, `Status` pill, `Sponsor`, `Referral code` (+ copy), `Registered`, `Activated`. Inline edit mode opens validated `Name`/`Email` inputs (`Save changes` / `Cancel`).
   - **Right (`lg:col-span-6` — `PLAN STANDING`):** `.vault-gold-title`, `VaultMedallion`, standing status pill, 2×2 `OdometerNumber` KPI grid (`PRINCIPAL`, `ROI WALLET BALANCE`, `MAIN WALLET BALANCE`, `ROI EARNED SO FAR`), `YOUR REFERRAL LINK` mono box + `Copy link` + verbatim helper copy, and properly spaced `SPONSOR` summary box (`Administrator`, `#4`, `0x0553...12CB`, `Code 6U0IKM3H` + copy).
4. **Row 3 — Asymmetric 7/5 Protection & Control Zone:**
   - **Left (`lg:col-span-7` — `PAYOUT WALLET`):** `SAVED & VERIFIED • EVM` emerald pill, verbatim description, checksum-highlighted `Current payout wallet` box (first-6 & last-6 highlighted, one-tap `Copy`), live character counter (`X/42 chars`), `New payout wallet address` input (`0x...`) with real-time format/length/same-address/checksum validation + compact **Current → New** preview chip, and left-aligned `Save payout wallet` metallic gold CTA opening `ProfileConfirmModal`.
   - **Right (`lg:col-span-5` — `SECURITY & PREFERENCES`):** `SIGNATURE AUTH` cyan pill, plain-language `"Passwordless Wallet-Signature Auth"` assurance box, `SegmentedEnergyBar` (`SECURITY POSTURE`), 3 tactile `role="switch"` toggle rows (`Payout Address Change Lock`, `On-Chain Payout Alerts`, `Referral & Activation Digest`), and crimson-accented `Sign out of member session` footer action.

### Mobile (`390px`) Hierarchy
- Single-column vertical stack with zero horizontal overflow (`scrollWidth <= innerWidth`), generous `min-h-[44px]` touch targets on all buttons, inputs, copy pills, and switch rows:
  1. Sticky `MEMBERSHIP / PROFILE` top bar + drawer toggle (`Sign out` inside the burger menu footer).
  2. `PageHeader` with wrapped `Last synced`, preview toggle, and `Refresh`.
  3. `ProfileIdentityHero` (VIP card content stacked above compact `ACCOUNT SECURITY` ring panel).
  4. `ACCOUNT` card (2-column metadata where roomy, single-column stacking for long values/email/wallet) + inline `Edit details`.
  5. `PLAN STANDING` card (2×2 `OdometerNumber` KPIs, `break-all` referral URL + full-width `Copy link`, wrapped `SPONSOR` chips).
  6. `PAYOUT WALLET` card (`break-all` checksum-highlighted current address + `Copy`, validated `0x...` input, full-width `Save payout wallet`).
  7. `SECURITY & PREFERENCES` card (assurance box, `SegmentedEnergyBar`, 3 full-row `min-h-[44px]` switches, sign-out trigger).
  8. `ProfileConfirmModal` sliding up as a mobile bottom sheet (`items-end sm:items-center`, `rounded-t-2xl sm:rounded-2xl`).

---

## 4. Behavioral & Motion Triggers (`gamification-ux`)

| Trigger / Surface | Psychology Mechanism | Motion / Micro-Interaction Spec |
| :--- | :--- | :--- |
| **Private Vault Member Card (`L1`)** | Identity & Status Pride | `TiltCard variant="gold" heroSweep` renders a refined metallic sheen sweep across the sculpted VIP card. |
| **Live Security Ring & Energy Bar (`A1`)** | Endowed Progress | `OrbitalProgressRing` and `SegmentedEnergyBar` smoothly animate whenever security toggles or Active/Inactive preview mode changes (never showing cold `0%`). |
| **One-Tap Utility Copy Pills (`A2`)** | Instant Tactile Reward | Every copy button (`Member ID`, `Registration wallet`, `Referral code`, `Referral link`, `Sponsor code`, `Current payout wallet`) morphs into an emerald checkmark (`Copied!`) for `1.5s` + frosted glass confirmation toast. |
| **Tactile Switches (`A3`)** | Visible Control | Physical spring-animated thumb toggle (`role="switch"`, `aria-checked`) with crisp emerald active track and full-row `min-h-[44px]` hit target. |
| **Positive-Friction Diff Modal (`T1`, `W1`)** | Visible Protection | Frosted glass review modal showing plain-language **"Signature Nutrition Label"** + highlighted head/tail **Current → New** address diff; confirming triggers `GoldParticleBurst` and live wallet state update. |
| **Plan Standing KPIs (`W2`)** | Numeric Clarity & Zero CLS | `OdometerNumber` with `tabular-nums` rolls cleanly on mount, refresh, and preview mode toggle. |

---

## 5. 100% `COMPONENTS.md` Field Mapping (Zero Data Loss)

| # | `COMPONENTS.md` Component | Required Labels / Data Fields | Destination in Approved Hybrid |
| :- | :--- | :--- | :--- |
| 1 | `SidebarBrandHeader` | `SL`, `SKY LINE`, `MEMBER SPACE` | `ProfileShell.tsx` Global V1 Sidebar Top |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | `MEMBER SERVICES`, 6 nav links (`Profile` active) | `ProfileShell.tsx` (`#F5B942` active pill on `Profile`) |
| 3 | `PrivacyNoticeCard` | `Private by design`, `"Your records are only visible to you and authorised staff."` | `ProfileShell.tsx` Lower Sidebar |
| 4 | `MemberFooterProfile` | `SY` (dynamic), `Shubh Yadav` (dynamic), `SKY ONE MEMBER` | `ProfileShell.tsx` Sidebar Footer |
| 5 | `TopHeaderBar` & `Breadcrumb` | `MEMBERSHIP / PROFILE` | `ProfileShell.tsx` Sticky Top Header Left |
| 6 | `SecurityStatusPill` | `SECURE MEMBER AREA` (+ V1 `Verified On-Chain • Audit Active`) | `ProfileShell.tsx` Sticky Top Header Right |
| 7 | `SignOutButton` | `Sign out` | `ProfileShell.tsx` Sidebar / Mobile Burger Menu Footer (+ `SecurityPreferencesCard.tsx` footer) |
| 8 | `PageHeader` | `Profile`, verbatim 2-line subtitle, `Refresh` | `ProfilePage.tsx` Top Hero Band |
| 9 | `AccountDetailsCard` | `ACCOUNT`, `Name`, `Email`, occluded Row 2 (`Registration wallet` + `Copy`), `Role`, `Status`, `Sponsor`, `Referral code` (+ `Copy`), `Registered`, `Activated` | `ProfileStandingGrid.tsx` Left (`lg:col-span-6`) |
| 10 | `NeutralStatusPill` (`Member`, `Inactive`) | `Member`, `Inactive` / `Active` pills | `ProfileIdentityHero.tsx` & `ProfileStandingGrid.tsx` |
| 11 | `PlanStandingCard` | `PLAN STANDING`, 2×2 KPIs, `YOUR REFERRAL LINK`, URL box, `Copy link`, verbatim helper text | `ProfileStandingGrid.tsx` Right (`lg:col-span-6`) |
| 12 | `StandingKpiTile` (×4) | `PRINCIPAL`, `ROI WALLET BALANCE`, `MAIN WALLET BALANCE`, `ROI EARNED SO FAR` | `ProfileStandingGrid.tsx` 2×2 `OdometerNumber` Grid |
| 13 | `SponsorSummaryBox` | `SPONSOR`, `Administrator`, `0x0553...12CB`, `Code 6U0IKM3H` (properly spaced!) | `ProfileStandingGrid.tsx` Bottom of Plan Standing Card |
| 14 | `PayoutWalletCard` | `PAYOUT WALLET`, verbatim description, `Current payout wallet` (`0x78115CFa...f1B3`), `Copy`, `New payout wallet address` (`0x...`), `Save payout wallet` | `PayoutWalletCard.tsx` Row 3 Left (`lg:col-span-7`) |
| 15 | `CopyButton` | Reusable copy action across Account (`Registration wallet`, `Referral code`), Plan Standing (`Copy link`, `Sponsor code`), Payout Wallet (`Copy`), and Hero (`Member ID`, `Referral`) | Inline stateful `CopyActionButton` morphing to emerald `Copied!` (`1.5s`) |

---

## 6. Guardrails & Rejected Anti-Patterns

- **Fixed Screenshot Quirks:**
  1. **Occluded Row 2 in `ACCOUNT`** is cleanly restored as `Registration wallet` (`0x78115C...C9f1B3`) with a one-tap `Copy` button.
  2. **Stitched occlusion inside `PLAN STANDING`** is resolved with all 4 complete `OdometerNumber` KPI tiles (`PRINCIPAL`, `ROI WALLET BALANCE`, `MAIN WALLET BALANCE`, `ROI EARNED SO FAR`).
  3. **Concatenated `SPONSOR` string** (`Administrator0x0553...12CBCode 6U0IKM3H`) is now cleanly separated into distinct badges/chips with spacing and a copyable sponsor code.
  4. **Awkward 3-line wallet wrap** on desktop is replaced by a sleek full-width monospace container with highlighted first-6 and last-6 chars (`break-all` only when narrow on `390px`).
- **Unclipped 3D Shadows:** Never wrap `TiltCard` in outer `overflow-hidden` containers.
- **Dropped `A4` (FOMO Live Marquee Strip):** Profile is an identity & security sanctuary; herd urgency belongs on earning screens, not security controls.
- **Dropped `W3` (Change Password Form):** Directly contradicts the product's core passwordless wallet-signature auth model.
- **Dropped `T4` (Silent Payout Wallet Save):** Always require real-time validation + positive-friction visual diff modal before updating withdrawal destinations.
- **Dropped `L3` (Tabbed Hiding):** Keeps Account, Plan Standing, Payout Wallet, and Security immediately scannable without hunting across hidden tabs.
