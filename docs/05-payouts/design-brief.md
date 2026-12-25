# DESIGN BRIEF — Payouts (`05-payouts`)

> **Pipeline Stage:** Finalized autonomously by `ux-selector` from `ui-researcher` 4-Pillar Audit (Reddit/FinTech withdrawal anxiety threads via `duckduckgo.com`, Positive Friction & Peak-End Rule research via `www.nngroup.com`, live inspection of `wise.com` and `app.hyperliquid.xyz` at `1440px` & `390px`) + `05-payouts/ARCHITECTURE.md` + `05-payouts/COMPONENTS.md`
> **Design System Target:** SKYLINE V1 — *Institutional 3D Vault* (`#030712` obsidian canvas, `#F5B942` brushed gold uppercase card titles & CTAs, `#38D4FF` verified cyan, `#10B981` settled/net-received emerald, `#F43F5E` validation/rejected crimson, `VaultPrimitives.tsx`)
> **Approved Hybrid Formula:** **`L1+` (`L1` + `L2`) + `A1+` (`A1` + `A2` + `A3`) + `T1+` (`T1` + `T2` + `T3`) + `W1+` (`W1` + `W2`)**

---

## 1. Phase 1 → Phase 2 Behavioral Scorecard (`ux-selector` 40-Point Rubric)

| Option | Dopamine | Clarity | Interactivity | Product Focus | Total (/40) | Verdict |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **`L1`** — Dual-Wallet Selector + Asymmetric 7/5 Withdrawal Console & Rules + 2-Col Bento Summary + History Ledger | 8 | 10 | 10 | 10 | **38/40** | `BASE WINNER` |
| **`L2`** — Desktop 6-Col Aligned Table → Mobile `<768px` Expandable 3D Glass Receipt Cards | 7 | 10 | 9 | 9 | **35/40** | `CHERRY-PICKED` |
| **`L3`** — Sticky Bottom Withdrawal Bar on `390px` | 6 | 6 | 7 | 7 | **26/40** | `DROPPED` |
| **`L4`** — Single Merged Balance Pool | 6 | 5 | 5 | 4 | **20/40** | `DROPPED` |
| **`A1`** — Odometer Balance Roll-Up + Quick-Amount Pills (`25%/50%/75%/MAX`) Synced to Live Gross / `0%` Fee / Exact Net Received Preview | 9 | 10 | 10 | 10 | **39/40** | `BASE WINNER` |
| **`A2`** — "Friction as a Feature" Frosted Glass Confirmation Modal + Restrained Emerald-Gold Settlement Pulse + Smooth Odometer Deduction | 9 | 10 | 9 | 10 | **38/40** | `CHERRY-PICKED` |
| **`A3`** — Live 3-Stage Stepper (`Submitted → Verifying → Settled`) + `Simulate Settle` Lifecycle Preview | 8 | 10 | 9 | 9 | **36/40** | `CHERRY-PICKED` |
| **`A4`** — Aggressive FOMO Countdown + Confetti | 5 | 4 | 4 | 3 | **16/40** | `DROPPED` |
| **`T1`** — Checksum-Highlighted Saved EVM Address (`0x7811…f1B3`) + `Saved & Verified` Pill + Non-Wrapping `Change payout wallet` Link + `"Verified On-Chain Settlement • Zero Hidden Fees"` Badge | 7 | 10 | 9 | 10 | **36/40** | `BASE WINNER` |
| **`T2`** — Properly Spaced `Withdrawal Rules` Grid (`$10.00 / $10.00 / 0%`) + Verbatim Hold/Refund Policy Paragraphs | 6 | 10 | 7 | 10 | **33/40** | `CHERRY-PICKED` |
| **`T3`** — One-Tap TX-Hash Copy with Instant Emerald Checkmark Morph (`1.8s`) + `Last synced` Stamp | 8 | 9 | 10 | 9 | **36/40** | `CHERRY-PICKED` |
| **`T4`** — Floating Announcement Toast Occluding CTA | 3 | 4 | 4 | 5 | **16/40** | `DROPPED` |
| **`W1`** — Synced Dual-Wallet Cards + `Wallet` Select Dropdown + Quick-Amount Pills + Real-Time Net Settlement Calculator | 9 | 10 | 10 | 10 | **39/40** | `BASE WINNER` |
| **`W2`** — Status-Filtered History (`All / Pending / Approved / Rejected`) + `ACTIVE PAYOUTS / EMPTY STATE` Preview Toggle + Verbatim Dashed Empty State | 8 | 9 | 9 | 9 | **35/40** | `CHERRY-PICKED` |
| **`W3`** — Free-Text Destination Address Input | 4 | 5 | 6 | 4 | **19/40** | `DROPPED` |

### 3-Line First-Time User Rationale
On a high-stakes withdrawal screen, calm institutional clarity beats aggressive hype: selecting `ROI WALLET` or `MAIN WALLET` immediately reveals available balance, hold status, and `25%/50%/75%/MAX` quick-select pills wired to a live **Gross − 0% Fee = Exact Net Received** breakdown (inspired by `wise.com` and `app.hyperliquid.xyz`). Before funds lock, a deliberate frosted-glass **Review Withdrawal Summary** modal enforces positive friction—highlighting the first-6 and last-6 characters of the saved EVM address (`0x7811…f1B3`) to eliminate last-character blindness and wrong-network fear. Once confirmed, smooth odometer deduction and a deterministic 3-stage stepper (`Submitted → Verifying → Settled`) with one-tap TX-hash copy replace "Pending" black-hole panic with verifiable peace of mind (aligned with `www.nngroup.com` Peak-End Rule principles).

---

## 2. Target 3-Second Emotion & Behavioral Objective

Within **3 seconds** of opening the Payouts screen, a first-time user must feel:
> **"I can see both separate wallets clearly, I pay 0% fees and receive the exact net dollar amount shown, my saved payout address is locked and verified, and I can track every submitted payout step-by-step until it settles on-chain."**

---

## 3. Approved Hybrid Layout Blueprint (`1440px` Desktop & `390px` Mobile)

Inherits the exact V1 Global Shell (`w-64` desktop sidebar / slide-over mobile drawer with top-right close button, sticky `TopHeaderBar` with `MEMBERSHIP / PAYOUTS` breadcrumb, `Verified On-Chain • Audit Active` cyan pill, `SECURE MEMBER AREA` pill, `Sign out`, and single-line `LIVE` settlement feed strip).

### Desktop (`1440px`) Hierarchy
1. **Top `PageHeader` Row:**
   - `<h1>`: `Payouts` + verbatim 2-line subtitle (`"Withdraw from your two separate wallets. Requests are reviewed by an administrator and paid on-chain."`).
   - Right utility controls: `Last synced` mono stamp, `ACTIVE PAYOUTS / EMPTY STATE` preview toggle, `Refresh` button.
2. **Row 1 — Symmetric 2-Column `WalletSelectorRow` (`ROI WALLET` & `MAIN WALLET`):**
   - Equal aligned horizontal header row on BOTH cards (fixes screenshot's broken `MAIN WALLET` icon wrap): left `VaultMedallion` + `.vault-gold-title`, right `Selected` brushed-gold/emerald badge (or `"Select wallet"` subtle label).
   - Large `OdometerNumber` balance (`tabular-nums`), verbatim subtitle (`"Own daily ROI · minimum $10.00"` / `"Level income, overrides, royalty, rewards · minimum $10.00"`), and `"On hold: $X.XX"` mono pill when pending holds exist on that wallet.
3. **Row 2 — Asymmetric 7/5 Withdrawal Console Hero (`L1` + `A1` + `A2` + `T1` + `T2` + `W1`):**
   - **Left 7 Columns (`RequestWithdrawalCard` — `TiltCard variant="gold" heroSweep`):**
     - `REQUEST A WITHDRAWAL` title + `VaultMedallion` + `"Verified On-Chain Settlement • Zero Hidden Fees"` trust pill.
     - Synced `Wallet` dropdown (`ROI wallet` / `Main wallet`).
     - `Amount (USD)` input + `Available` / `Min $10.00` label + 4 tactile quick-select pills (`25%`, `50%`, `75%`, `MAX`) with inline validation (`#F43F5E` crimson when `< $10.00` or `> available`).
     - Recessed **Live Net-Received Breakdown** panel (`Gross Amount`, `Network / Platform Fee (0%)`, bold emerald `Exact Net Received` `OdometerNumber`, `Est. 15–45 min • Paid on-chain`).
     - Checksum-highlighted **Saved Payout Wallet** box (`SAVED & VERIFIED • EVM` pill, highlighted head & tail chars `0x7811` / `C9f1B3`, one-tap Copy Address with emerald checkmark morph, verbatim safety text + non-wrapping `Change payout wallet` link).
     - Metallic gold `Request ROI withdrawal` / `Request Main withdrawal` CTA (`GoldVaultButton`, `size="lg"`) opening the **Frosted Glass Confirmation Modal** (`WithdrawalConfirmModal`).
   - **Right 5 Columns (`WithdrawalRulesCard` — `TiltCard variant="sapphire"`):**
     - `WITHDRAWAL RULES` title + `VaultMedallion`.
     - 3 properly spaced `RuleStatPill` boxes (`Minimum ROI withdrawal` → `$10.00`, `Minimum Main withdrawal` → `$10.00`, `Processing fee` → `0%`).
     - 3-Step Settlement Clarity Rail (`01 Submitted & Held` → `02 Admin Review & Hash` → `03 Settled On-Chain`).
     - All 3 verbatim policy paragraphs from `COMPONENTS.md`.
4. **Row 3 — Crisp 2-Column `PayoutBentoSummary`:**
   - **Left (`TOTAL WITHDRAWN`):** `OdometerNumber`, `MiniSparklineV1` emerald trend, settled payout count, `"0% platform fee deducted"`.
   - **Right (`PENDING PAYOUTS`):** `OdometerNumber`, active hold count, `"Safely reserved • Auto-refunded if rejected"`, `"View Pending →"` shortcut.
5. **Row 4 — Full-Width `WITHDRAWAL HISTORY` Ledger (`L2` + `A3` + `T3` + `W2`):**
   - Header: `WITHDRAWAL HISTORY` (`.vault-gold-title`) + `StatusFilterTabs` (`All`, `Pending`, `Approved`, `Rejected`) with live counts.
   - Desktop 6-column table (`REQUEST & DATE`, `WALLET`, `GROSS / FEE / NET`, `DESTINATION`, `SETTLEMENT STATUS`, `TX HASH / ACTION`) with 3-stage progress indicator, copyable TX hash with emerald checkmark morph, and `Simulate Settle` button on pending rows.
   - Verbatim dashed empty state (`"No withdrawal requests"` / `"Submitted requests and their status appear here."`).

### Mobile (`390px`) Hierarchy
- Single-column vertical stack with zero horizontal overflow (`scrollWidth <= innerWidth`):
  1. Compact sticky header (`MEMBERSHIP / PAYOUTS`) + single-line `LIVE` settlement strip.
  2. `PageHeader` with wrapped utility controls.
  3. Stacked `ROI WALLET` and `MAIN WALLET` selector cards.
  4. `RequestWithdrawalCard` with `>= 40px` touch-target quick-amount pills (`25% / 50% / 75% / MAX`), live fee/net preview, mid-truncated checksum wallet address (`0x78115C...C9f1B3`), and full-width metallic gold CTA.
  5. `WithdrawalRulesCard` with spaced rule boxes and verbatim policy copy.
  6. Stacked `TOTAL WITHDRAWN` & `PENDING PAYOUTS` Bento tiles.
  7. `WITHDRAWAL HISTORY` switching automatically to **expandable 3D `vault-titanium` glass receipt cards (`<768px`)** with compact summary headers, tap-to-expand fee/destination/timeline details, and `>= 40px` Copy TX Hash buttons.
  8. Confirmation modal slides up as a clean bottom sheet on mobile (`items-end sm:items-center`, `rounded-t-2xl sm:rounded-2xl`) with zero CTA occlusion.

---

## 4. Behavioral & Motion Triggers (`gamification-ux`)

| Trigger / Surface | Psychology Mechanism | Motion / Micro-Interaction Spec |
| :--- | :--- | :--- |
| **Odometer Balances & Net Preview (`A1`)** | Reward Clarity & Zero Math Friction | `OdometerNumber` (`tabular-nums`, CLS = 0) rolls on mount, wallet switch, quick-pill tap, and payout hold deduction. |
| **Confirmation Modal (`A2`)** | Friction as a Feature (Positive Friction) | Deliberate frosted-glass review sheet showing source wallet, checksum tail, `0%` fee, ETA, and net received before hold placement. |
| **Settlement Pulse (`A2`)** | Restrained Tactile Confirmation | Subtle `GoldParticleBurst` + emerald-and-gold pulse ring on source wallet card + sleek glass toast (zero confetti, zero upsells per Peak-End Rule). |
| **3-Stage Status Stepper (`A3`)** | Resilient Transaction UX | Deterministic `Submitted → Verifying → Settled` indicator; newly submitted requests auto-advance `submitted → verifying` after `1.6s`, plus `Simulate Settle` action. |
| **TX-Hash & Address Copy (`T3`)** | Auditability & Last-Char Confidence | One-tap copy morphs icon to emerald checkmark (`1.8s`) + confirmation toast. |

---

## 5. 100% `COMPONENTS.md` Field Mapping (Zero Data Loss)

| # | `COMPONENTS.md` Component | Required Labels / Data Fields | Destination in Approved Hybrid |
| :- | :--- | :--- | :--- |
| 1 | `SidebarBrandHeader` | `SL`, `SKY LINE`, `MEMBER SPACE` | `PayoutsShell.tsx` Global V1 Sidebar Top |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | `MEMBER SERVICES`, 6 nav links (`Payouts` active) | `PayoutsShell.tsx` (`#F5B942` active pill on `Payouts`) |
| 3 | `PrivacyNoticeCard` | `Private by design`, `"Your records are only visible to you and authorised staff."` | `PayoutsShell.tsx` Lower Sidebar |
| 4 | `MemberFooterProfile` | `SY`, `Shubh Yadav`, `SKY ONE MEMBER` | `PayoutsShell.tsx` Sidebar Footer |
| 5 | `TopHeaderBar` & `Breadcrumb` | `MEMBERSHIP / PAYOUTS` | `PayoutsShell.tsx` Sticky Top Header Left |
| 6 | `SecurityStatusPill` | `SECURE MEMBER AREA` (+ V1 `Verified On-Chain • Audit Active`) | `PayoutsShell.tsx` Sticky Top Header Right |
| 7 | `SignOutButton` | `Sign out` | `PayoutsShell.tsx` Sticky Top Header Far Right |
| 8 | `PageHeader` | `Payouts`, verbatim 2-line subtitle, `Refresh` | `PayoutsPage.tsx` Top Hero Band |
| 9 | `WalletSelectorCard` (×2) | `ROI WALLET` / `MAIN WALLET`, balance, description, `Selected` badge | `WalletSelectorRow.tsx` (equal aligned row) |
| 10 | `RequestWithdrawalCard` | `REQUEST A WITHDRAWAL`, `Wallet` select, `Amount (USD)`, `Payout wallet` (`0x78115CFa...f1B3`), safety copy + `Change payout wallet`, `Request ROI/Main withdrawal` CTA | `WithdrawalConsoleHero.tsx` Left (`lg:col-span-7`) |
| 11 | `WithdrawalRulesCard` | `WITHDRAWAL RULES`, 3 rule boxes, 3 verbatim policy paragraphs | `WithdrawalConsoleHero.tsx` Right (`lg:col-span-5`) |
| 12 | `RuleStatPill` (×3) | `Minimum ROI withdrawal` `$10.00`, `Minimum Main withdrawal` `$10.00`, `Processing fee` `0%` (properly spaced!) | `WithdrawalConsoleHero.tsx` Inside Rules Card |
| 13 | `WithdrawalHistoryCard` | `WITHDRAWAL HISTORY`, rows & filter state | `WithdrawalHistoryCard.tsx` Full-Width Ledger |
| 14 | `StatusFilterTabs` | `All`, `Pending`, `Approved`, `Rejected` | `WithdrawalHistoryCard.tsx` Header Right |
| 15 | `DashedEmptyState` | `"No withdrawal requests"` / `"Submitted requests and their status appear here."` | `WithdrawalHistoryCard.tsx` Empty Body State |

---

## 6. Guardrails & Rejected Anti-Patterns

- **Fixed Screenshot Quirks:**
  1. `MAIN WALLET` now uses the exact same horizontal icon + title + badge structure as `ROI WALLET` (no wrapped icon under the eyebrow).
  2. `RuleStatPill` cards render labels and monospace values cleanly separated (never flush `Minimum ROI withdrawal$10.00`).
  3. `Change payout wallet` uses `whitespace-nowrap` so it never splits mid-phrase across lines.
- **Unclipped 3D Shadows:** Never wrap `TiltCard` in outer `overflow-hidden` containers.
- **No Mobile CTA Occlusion (Anti-Pattern from `app.hyperliquid.xyz`):** Never anchor persistent floating banners over withdrawal CTAs or bottom confirmation sheets.
- **Dropped `L3` (Sticky Bottom Bar):** Avoids crowding `390px` viewport height when keyboard/inputs are active.
- **Dropped `L4` (Single Merged Balance Pool):** Violates the dual-wallet isolation business rule (`ROI` vs `Main`).
- **Dropped `A4` (Aggressive FOMO / Confetti):** High-stakes payouts demand calm institutional reassurance, not arcade urgency.
- **Dropped `W3` (Free-Text Destination Address Input):** Violates the security rule restricting payouts to the saved account wallet.
