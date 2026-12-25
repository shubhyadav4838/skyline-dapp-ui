# DESIGN BRIEF — Income (`03-income`)

> **Pipeline Stage:** Finalized autonomously by `ux-selector` from `ui-researcher` 4-Pillar Audit (Reddit/Psychology/Kraken Pro + live browser audit of Aave, Hyperliquid, Ethena at `1440px` & `390px`) + `03-income/ARCHITECTURE.md` + `03-income/COMPONENTS.md`
> **Design System Target:** SKYLINE V1 — *Institutional 3D Vault* (`#030712` obsidian canvas, `#F5B942` brushed gold uppercase card titles & CTAs, `#38D4FF` verified cyan, `#10B981` positive inflow emerald, `VaultPrimitives.tsx`)
> **Approved Hybrid Formula:** **`L1+` (`L1` + `L2` + `L3`) + `A2+` (`A2` + `A1` + `A3`) + `T1+` (`T1` + `T2` + `T3`) + `W1+` (`W1` + `W2`)**

---

## 1. Phase 1 → Phase 2 Behavioral Scorecard (`ux-selector` 40-Point Rubric)

| Option | Dopamine | Clarity | Interactivity | Product Focus | Total (/40) | Verdict |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **`L1`** — Dual-Wallet Command Hero + Full-Width Summary & Stream Bento | 9 | 9 | 9 | 10 | **37/40** | `BASE WINNER` |
| **`L2`** — Clickable Stream Tiles Synced to Ledger Filters | 8 | 9 | 9 | 9 | **35/40** | `CHERRY-PICKED` |
| **`L3`** — Desktop Ledger Table → Stacked 3D Mobile Glass Cards (`<768px`) | 7 | 10 | 8 | 9 | **34/40** | `CHERRY-PICKED` |
| **`A2`** — Tactile 3D Dual-Wallet Withdraw Modal + Golden Prism Ripple | 9 | 9 | 10 | 10 | **38/40** | `BASE WINNER` |
| **`A1`** — Live Accruing Odometer Balances + Passive Velocity Pill | 10 | 9 | 8 | 10 | **37/40** | `CHERRY-PICKED` |
| **`A3`** — Stream Momentum Progress Hairlines & `+$XX.XX today` Badges | 8 | 9 | 7 | 9 | **33/40** | `CHERRY-PICKED` |
| **`T1`** — Copyable Tx Hashes + Verified Settlement Status Pills | 8 | 9 | 9 | 10 | **36/40** | `BASE WINNER` |
| **`T2`** — Explicit Dual-Wallet Separation & Collapsible Routing Rules | 6 | 10 | 7 | 9 | **32/40** | `CHERRY-PICKED` |
| **`T3`** — Live `Last synced` Stamp + Calm Empty-State Filter Reset | 7 | 9 | 8 | 8 | **32/40** | `CHERRY-PICKED` |
| **`W1`** — Interactive Earnings Velocity SVG Chart (`7D \| 30D \| 90D \| All`) | 9 | 9 | 9 | 9 | **36/40** | `BASE WINNER` |
| **`W2`** — Quick Category Chips (`All \| ROI \| Team \| Bonus`) + Exact Toolbar | 7 | 9 | 9 | 9 | **34/40** | `CHERRY-PICKED` |
| **`W3`** — CSV / Tax Ledger Export Button | 5 | 8 | 7 | 7 | **27/40** | `DROPPED` |
| **`W4`** — Multi-Currency Fiat Converter Toggle | 5 | 6 | 6 | 5 | **22/40** | `DROPPED` |

---

## 2. Target 3-Second Emotion & Behavioral Objective

Within **3 seconds** of opening the Income screen, a first-time user must feel:
> **"I can see both of my separate wallets growing in real time, I understand every stream feeding my balance, every payout row is verifiable on-chain, and withdrawing from either Main or ROI takes one confident tap."**

---

## 3. Approved Hybrid Layout Blueprint (`1440px` Desktop & `390px` Mobile)

Inherits the exact V1 Global Shell (`w-64` desktop sidebar / slide-over mobile drawer with fixed top-right close button, sticky `TopHeaderBar` with `MEMBERSHIP / INCOME` breadcrumb, `Verified On-Chain • Audit Active`, `SECURE MEMBER AREA`, `Sign out`, and single-line `LIVE` earnings strip).

### Desktop (`1440px`) Hierarchy
1. **Top Utility Header Row:** Subtle utility bar (`Income` page title + subtitle `"Dual-wallet earnings, stream momentum, and your verifiable payout ledger."`, `Last synced` mono stamp, `LEDGER POPULATED / EMPTY STATE ($0.00)` preview toggle, `Refresh` button).
2. **Row 1 — Dominant Dual-Wallet Command Hero (`L1` + `A1` + `A2` + `T2`):**
   - Header strip: Combined `TOTAL CLAIMABLE` balance + live `+$67.40 today • 0.5%/day ROI active` velocity badge + collapsible `How wallet routing & settlements work` disclosure (`T2`).
   - **2-Column Wallet Bento (`MAIN WALLET` Left | `ROI WALLET` Right — preserving exact `03-income` column order):**
     - **Left (`MAIN WALLET` — `TiltCard variant="gold"` + `vault-hero-sweep`):** `OdometerNumber` balance (`$1,685.40` / `$0.00`), Wallet `VaultMedallion`, verbatim description (`"Level income, ROI overrides, royalty, rewards and adjustments."`), `GoldVaultButton` `Withdraw Main →` (`GoldParticleBurst` on withdrawal confirm).
     - **Right (`ROI WALLET` — `TiltCard variant="sapphire"`):** `OdometerNumber` balance (`$844.41` / `$0.00`) with live 3.2s micro-accrual pulse (`+0.01` emerald flash in populated mode), TrendingUp `VaultMedallion`, verbatim description (`"Own daily ROI only, with a separate withdrawal option."`), `GoldVaultButton` `Withdraw ROI →`.
3. **Row 2 — Full-Width `IncomeSummaryStrip` (`L1`):**
   - Fixes the half-width orphan gap from the raw screenshot by expanding into a balanced full-width 3-column institutional strip (`Total earned`, `Withdrawn`, `Pending withdrawals`) using `OdometerNumber` / `font-mono-num`, paired with a slim `200% ROI Cap` progress micro-bar.
4. **Row 3 — Asymmetric 7/5 Earnings Velocity & Stream Breakdown Bento (`W1` + `L2` + `A3`):**
   - **Left 7 Columns (`W1`):** Interactive `EARNINGS VELOCITY` card with `7D | 30D | 90D | All` timeframe pills, custom stacked SVG bar/area chart splitting `ROI Wallet` (`#38D4FF` cyan) and `Main Wallet` (`#F5B942` gold), and interactive hover/tap active period readout.
   - **Right 5 Columns (`L2` + `A3`):** `INCOME STREAMS` 2×2 Bento grid (`Daily ROI`, `Level Income`, `ROI Override`, `Royalty & Rewards`) — each tile shows its total earned, `+$XX.XX today` emerald badge, share % progress hairline, and **click-to-filter** toggle linked straight to the `LEDGER` below.
5. **Row 4 — Full-Width Verifiable `LEDGER` Card (`L3` + `T1` + `T3` + `W2`):**
   - `LEDGER` (`vault-gold-title`) + active filter count + `Reset filters` button when filtered.
   - Toolbar: `WalletScopeTabs` (`All wallets` | `Main` | `ROI`) + Quick Category Chips (`All` | `ROI` | `Team` | `Bonus`) + `Type` dropdown (`All types` + all 8 `IncomeType` options) + `From` (`dd-mm-yyyy`) & `To` (`dd-mm-yyyy`) date inputs.
   - **Desktop (`md+`):** Crisp 6-column table (`DATE & TIME`, `TYPE`, `WALLET`, `TX HASH`, `STATUS`, `AMOUNT`) with 1-click copyable truncated tx hash (`0x8f4a...29c1`), emerald/gold/cyan status pills, and signed tabular amounts.
   - **Mobile (`<768px` / `390px`):** Stacked 3D `vault-titanium` glass transaction cards (Type + Signed Amount top row; Wallet pill + Status pill middle; Copyable Tx Hash + Timestamp bottom).
   - **Empty State:** Verbatim `COMPONENTS.md` copy (`"No ledger entries match these filters"` / `"Try widening the date range or clearing the type filter."`) + `Reset filters` CTA when filters exclude rows.

### Mobile (`390px`) Hierarchy
- Single-column stack with zero horizontal overflow (`scrollWidth <= innerWidth`):
  1. Compact sticky header (`MEMBERSHIP / INCOME`).
  2. Utility row (`Income` + `Last synced` + preview toggle + `Refresh`).
  3. Stacked `MAIN WALLET` then `ROI WALLET` cards with full-width metallic gold `Withdraw Main →` / `Withdraw ROI →` thumb-zone CTAs.
  4. Compact 3-stat `IncomeSummaryStrip` (`Total earned` full-width over 2-col `Withdrawn` | `Pending withdrawals` — zero orphan cell).
  5. Interactive `EARNINGS VELOCITY` chart + 2×2 `INCOME STREAMS` filter tiles.
  6. `LEDGER` with horizontally scrollable tabs/chips, full-width `Type` select + 2-col `From`/`To` date inputs, and stacked mobile glass transaction cards.

---

## 4. Behavioral & Dopamine Triggers (`gamification-ux`)

| Trigger / Surface | Psychology Mechanism | Motion / Micro-Interaction Spec |
| :--- | :--- | :--- |
| **Dual-Wallet Odometer + Live Micro-Tick (`A1`)** | Reward Anticipation | `OdometerNumber` roll-up on mount; `ROI WALLET` ticks `+$0.01` every 3.2s in populated mode with 400ms `#10B981` emerald pulse (`tabular-nums`, CLS = 0). |
| **`Withdraw Main →` / `Withdraw ROI →` (`A2`)** | Tactile Value Affordance | Metallic gold press (`active:translate-y-[2px]`), spring `VaultActionModal`, `GoldParticleBurst` on confirmation, instant balance deduction + new `Pending` row prepended to `LEDGER` + glass toast. |
| **Stream Tile Click-to-Filter (`L2` + `A3`)** | Multiple Money Engines + Agency | Clicking any stream tile highlights its gold rim and filters `LEDGER` seamlessly; `+$XX.XX today` emerald pills reinforce active compounding. |
| **Chart Timeframe & Bar Inspection (`W1`)** | Interactive Mastery | Smooth animated bar height transitions across `7D | 30D | 90D | All` with interactive hover/click focal bar readout. |
| **Tx Hash 1-Click Copy (`T1`)** | Visceral Trust | Clicking any tx hash copies it and morphs its icon to an emerald checkmark (`1.8s`) + subtle toast. |

---

## 5. 100% `COMPONENTS.md` Field Mapping (Zero Data Loss)

| # | `COMPONENTS.md` Component | Required Labels / Data Fields | Destination in Approved Hybrid |
| :- | :--- | :--- | :--- |
| 1 | `SidebarBrandHeader` | `SL`, `SKY LINE`, `MEMBER SPACE` | `IncomeShell.tsx` Global V1 Sidebar Top |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | `MEMBER SERVICES`, 6 nav links (`Income` active) | `IncomeShell.tsx` (`#F5B942` active pill on `Income`) |
| 3 | `PrivacyNoticeCard` | `Private by design`, British-English body | `IncomeShell.tsx` Lower Sidebar |
| 4 | `MemberFooterProfile` | `SY`, `Shubh Yadav`, `SKY ONE MEMBER` | `IncomeShell.tsx` Sidebar Footer |
| 5 | `TopHeaderBar` & `Breadcrumb` | `MEMBERSHIP / INCOME` | `IncomeShell.tsx` Sticky Top Header Left |
| 6 | `SecurityStatusPill` | `SECURE MEMBER AREA` (+ V1 `Verified On-Chain • Audit Active`) | `IncomeShell.tsx` Sticky Top Header Right |
| 7 | `SignOutButton` | `Sign out` | `IncomeShell.tsx` Sticky Top Header Far Right |
| 8 | `WalletBalanceCard` (×2) | Left `MAIN WALLET` (`Withdraw Main →`, verbatim desc) / Right `ROI WALLET` (`Withdraw ROI →`, verbatim desc) | `DualWalletHero.tsx` Row 1 2-col Grid |
| 9 | `IncomeSummaryStrip` | `Total earned`, `Withdrawn`, `Pending withdrawals` | `IncomeSummaryBar.tsx` Row 2 Full-Width Strip |
| 10 | `LedgerSectionCard` | `LEDGER` eyebrow, filter toolbar, body | `IncomeLedgerCard.tsx` Row 4 Full-Width Card |
| 11 | `WalletScopeTabs` | `All wallets`, `Main`, `ROI` | `IncomeLedgerCard.tsx` Tab Bar Left |
| 12 | `LedgerFilterSelect` (`Type`) | `Type` label, `All types` + all 8 income types | `IncomeLedgerCard.tsx` Toolbar |
| 13 | `LedgerDateInput` (`From`, `To`) | `From` (`dd-mm-yyyy`), `To` (`dd-mm-yyyy`) | `IncomeLedgerCard.tsx` Toolbar |
| 14 | `LedgerEmptyState` | `"No ledger entries match these filters"` / `"Try widening the date range or clearing the type filter."` | `IncomeLedgerCard.tsx` Empty Body Panel |

---

## 6. Guardrails & Rejected Anti-Patterns

- **Dropped `W3` (CSV Export) & `W4` (Fiat Converter):** Keeps the toolbar serene and USD-consistent without unrequested clutter.
- **No Half-Width Empty Column Under `ROI WALLET`:** Fixed by expanding `IncomeSummaryStrip` cleanly across the full container width.
- **No Horizontal Table Overflow on `390px`:** Mobile (`<768px`) strictly renders stacked 3D glass transaction cards instead of squeezed tables.
- **No Fake Guaranteed APY Hype or Casino Confetti:** Calm institutional `OdometerNumber`, restrained `GoldParticleBurst`, and verifiable tx hashes only.
