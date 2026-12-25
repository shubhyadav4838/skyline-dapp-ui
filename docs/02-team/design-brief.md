# DESIGN BRIEF — Team / Referral Network (`02-team`)

> **Pipeline Stage:** Finalized by `ux-selector` from `ui-researcher` 4-Pillar Audit + `02-team/ARCHITECTURE.md` + `02-team/COMPONENTS.md`
> **Design System Target:** SKYLINE V1 — *Institutional 3D Vault* (`#030712` obsidian canvas, `#F5B942` brushed gold card titles & CTAs, `#38D4FF` verified cyan, `#10B981` active emerald, `VaultPrimitives.tsx`)
> **Approved Hybrid Formula:** **`L1+` (`L1` + `L2` + `L3`) + `A2+` (`A2` + `A1` + `A3`) + `T2+` (`T2` + `T3` + `T1`) + `W1+` (`W1` + `W4`)**

---

## 1. Target 3-Second Emotion & Behavioral Objective

Within **3 seconds** of opening the Team screen—even at `$0.00` team business and `0` active referrals—a first-time user must feel:
> **"I already have a verified private vault active, sharing my link feels executive and zero-effort (not spammy), and I am just 1 invite away from lighting up my live 15-level network ledger."**

- **Primary Action Funnel (BJ Fogg `B = M × A × P`):**
  - **Motivation:** Endowed progress ring (20% pre-filled for active membership) + blurred preview of the real network ledger they unlock.
  - **Ability:** One-tap `Copy link`, native `Share` sheet (WhatsApp / Telegram / pre-framed dignified copy), and instant `QR Pass` modal—zero manual code typing.
  - **Prompt:** Dominant metallic gold `Copy link` button in the mobile thumb zone (`390px`) and repeated inside the empty roster's blurred preview.

---

## 2. Approved Hybrid Layout Blueprint (`390px` Mobile & `1440px` Desktop)

Inherits the exact V1 Global Shell from `DashboardPrototype.tsx` (`w-64` fixed desktop sidebar / slide-over mobile drawer, sticky `TopHeaderBar` with `MEMBERSHIP / TEAM` breadcrumb, `Verified On-Chain • Audit Active` cyan pulse pill, `SECURE MEMBER AREA` gold pill, `Sign out`, and `max-w-[1320px]` main canvas).

### Desktop (`1440px`) Hierarchy
1. **Page Header Row:**
   - Left: `<h1>Team</h1>` + subtitle `"Your referral link, level counts and the members placed under you."`
   - Right: `Last synced` mono micro-timestamp (`T3`) + `Refresh` button (`DarkGlassButton`) + prototype-only `Empty / Populated` state preview pill (for QA verification of both runtime states).
2. **Row 1 — Asymmetric 7/5 Vault Command Bento (`L1` Base):**
   - **Left 7 Columns (`TiltCard variant="gold"` + `vault-hero-sweep`) — Dominant Hero Focal Point:**
     - `YOUR REFERRAL LINK` (`vault-gold-title`) + recessed `vault-titanium` mono URL field (`https://skylineinfotech.com/dapp/?ref=PCQPFJNC`).
     - **One-Tap Executive Invite Kit (`A2`):** Metallic gold `Copy link` (`GoldVaultButton`), `Share` (`DarkGlassButton` invoking `navigator.share` / WhatsApp & Telegram sheet with previewable polite invite copy), and `QR Pass` (`DarkGlassButton` opening clean dark-vault QR modal).
     - **Mutual-Benefit Attribution Strip (`T2`):** Two compact recessed micro-tiles (*Permanent Level Attribution* for referrer • *Direct Verified Vault Access* for invitee).
     - **2-Column `TEAM OVERVIEW` KPI Pair:** Equal-width recessed `TeamKpiSubCard` tiles side-by-side (`TEAM BUSINESS` `$0.00` | `ACTIVE TEAM` `0`) using `OdometerNumber` / `font-mono-num`.
     - **Quiet Expandable Footer (`T1`):** Single-line collapsible trigger `How attribution & 15-level depth work →` revealing plain-English rules (binding, `Active` qualification, 15-level unlock, settlement).
   - **Right 5 Columns (`TiltCard variant="sapphire"`) — Private Momentum & Rank Rail (`A1` + `W4`):**
     - Unified single card (no duplicate KPIs): displays `SKY ONE MEMBER` badge (`VaultMedallion`), **Endowed Progress Ring** (`OrbitalProgressRing` / `MiniVipRing`, pre-filled at `20%` for `Member Vault Activated ✓`), and the next concrete unlock prompt (*"1 active direct away from activating Level 1–3 momentum"*).
     - Restrained 3-step milestone checklist (`1. Vault Active ✓` → `2. Share Invite Link` → `3. First Active Member`).
3. **Row 2 — Full-Width `MEMBERS BY LEVEL` Interactive Depth Matrix (`L2` + `W1`):**
   - Header: `MEMBERS BY LEVEL` (`vault-gold-title`) + **3-Band Segmented Switcher (`L2`)**: `Core (L1–L5)` [default active] | `Expansion (L6–L10)` | `Deep Vault (L11–L15)` | `All 15` — each band tab shows compact `Total / Active` summary count.
   - Grid: `LevelCountChip` cards (`5-col` desktop for active band; `5 × 3` when `All 15` selected). Each chip preserves `Level N`, bold tabular total count, and `N active`, upgraded with a slim `#10B981`/`#F5B942` active-ratio hairline bar and **click-to-filter** interaction (`W1`) that filters the Roster below to that level (active chip gets gold border + `Clear Level N Filter` pill).
4. **Row 3 — Full-Width Unified Tabbed Vault Roster (`L3` + `A3` + `T3`):**
   - Single `TiltCard variant="sapphire"` container with segmented tabs: `DIRECT REFERRALS (N)` | `TEAM MEMBERS (N)` plus active level-filter chip when `W1` is engaged.
   - **Empty State (`A3`):** Recessed `border-dashed border-[#F5B942]/28` vault frame containing a subtle Gaussian-blurred silhouette of realistic member rows behind the centered verbatim heading (`"No direct referrals yet"` / `"Your team is empty"`), verbatim helper copy, and a direct `Copy referral link` CTA button.
   - **Populated State (`T3`):** Clean tabular desktop rows showing Member / Masked ID, Level badge (`L1`–`L15`), 3-state status pill (`Registered` slate / `Pending Activation` gold / `Active` emerald), Activation Volume (`$`), and Join Date (`font-mono-num`).

### Mobile (`390px`) Hierarchy
- Single-column thumb-zone stack with zero horizontal overflow and zero orphan half-cells:
  1. Compact Sticky Header (Hamburger + `MEMBERSHIP / TEAM` + `Sign out`).
  2. `PageHeader` (`Team` + compact `Refresh` + `Last synced`).
  3. **Above the Fold — Hero Invite & KPI Card:** `YOUR REFERRAL LINK` URL field → full-width metallic gold `Copy link` button + 2-col secondary row (`Share` | `QR Pass`) → 2-column `TEAM BUSINESS` | `ACTIVE TEAM` KPI pair (balanced 50/50, no 2+1 orphan) → compact `T2` mutual-benefit strip + collapsible `T1` rule link.
  4. **Private Momentum Strip (`A1` + `W4`):** Compact horizontal endowed-progress bar/mini-ring card (*"20% Vault Active ✓ — 1 active direct away"*).
  5. **Band-Switched `MEMBERS BY LEVEL` (`L2` + `W1`):** Horizontal scrollable band tabs (`L1–L5` default so only 5 compact chips render in a `2-col` + full-width 5th or clean `2/3` mobile grid—never a 15-row wall of zeros).
  6. **Unified Tabbed Roster (`L3` + `A3` + `T3`):** Single tabbed card (`Direct` | `Team Members`) collapsing populated rows into sleek stacked mobile vault cards (Member + Status Pill top row; Level + Volume + Date bottom row), or displaying the single compact `A3` blurred-preview empty state.

---

## 3. Behavioral & Dopamine Triggers (Handoff to `gamification-ux`)

| Trigger / Surface | Psychology Mechanism | Motion / Micro-Interaction Spec |
| :--- | :--- | :--- |
| **`Copy link` Primary CTA (`A2`)** | Instant tactile reward + Ability boost | 2px physical press (`btn-vault-gold:active`), immediate `Copied ✓` state swap (2.2s), subtle `GoldParticleBurst` around button, toast confirmation. |
| **Share Sheet & QR Pass (`A2`)** | System-1 friction removal + Social Capital safety | Smooth spring modal (`AnimatePresence`, stiffness 320, damping 30) with 1-tap WhatsApp / Telegram / Copy Message buttons and editable non-spammy invite text. |
| **Endowed Progress Ring (`A1` + `W4`)** | Endowed Progress + Zeigarnik Effect | Animates smoothly from `0% → 20%` (or live % when populated) on mount via `OrbitalProgressRing` / `SegmentedEnergyBar`; subtle pulse on the leading edge only. |
| **Level Chip Click-to-Filter (`W1`)** | Direct Manipulation + Micro-Discovery | Clicking any `Level N` chip smoothly switches to the `Team Members` tab, highlights the chip with `#F5B942` rim glow, and animates filtered list transition. |
| **Blurred Ledger Empty State (`A3`)** | Visual Anticipation | Low-opacity frosted mock rows behind crisp overlay + hover-lit `Copy referral link` button that scrolls/triggers the same copy celebration. |
| **`Refresh` Action (`T3`)** | Control & Live Reliability | Spin icon animation (600ms) + `Last synced: Just now` cyan-tinted pulse update; Odometer roll-up if KPIs change. |

---

## 4. Trust & Anti-Skepticism Anchors

1. **Mutual-Benefit Framing (`T2`):** Placed immediately below the Invite Kit inside `ReferralLinkCard`—explicitly clarifies both sides (*Permanent Attribution* & *Verified Direct Vault Onboarding*) so users feel safe sharing with peers.
2. **Transparent Attribution Disclosure (`T1`):** Quiet, collapsible `How attribution & 15-level depth work →` drawer inside `ReferralLinkCard` footer explaining signup binding, `Active` qualification criteria, and 15-level depth tracking in calm institutional English—zero "financial freedom" or income hype.
3. **Verifiable 3-State Status Lifecycle (`T3`):** Every downline member row carries an explicit semantic pill (`Registered` → `Pending Activation` → `Active`), masked identifier, and tabular timestamp, paired with `Last synced` beside `Refresh`.
4. **Privacy Preservation (`W4` + Global Shell):** Keeps `Private by design` (*"Your records are only visible to you and authorised staff."*) in the sidebar and strictly confines rank progress to a private personal strip—never exposing global wallet balances or noisy public leaderboards.

---

## 5. 100% `COMPONENTS.md` Field Mapping (Zero Data Loss)

| # | `COMPONENTS.md` Component | Required Labels / Data Fields | Destination in Approved Hybrid |
| :- | :--- | :--- | :--- |
| 1 | `SidebarBrandHeader` | `SL`, `SKY LINE`, `MEMBER SPACE` | Global V1 Sidebar Top (`VaultMedallion`) |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | `MEMBER SERVICES`, 6 nav links (`Team` active) | Global V1 Sidebar Middle (`#F5B942` active pill on `Team`) |
| 3 | `PrivacyNoticeCard` | `Private by design`, British-English body copy | Global V1 Sidebar Lower (`vault-titanium`) |
| 4 | `MemberFooterProfile` | `SY`, `Shubh Yadav`, `SKY ONE MEMBER` | Global V1 Sidebar Footer |
| 5 | `TopHeaderBar` & `Breadcrumb` | `MEMBERSHIP / TEAM` | Sticky V1 Top Header Left (`TEAM` in `#F5B942`) |
| 6 | `SecurityStatusPill` | `SECURE MEMBER AREA` (+ V1 `Verified On-Chain • Audit Active`) | Sticky V1 Top Header Right |
| 7 | `SignOutButton` | `Sign out` | Sticky V1 Top Header Far Right (`DarkGlassButton`) |
| 8 | `PageHeader` | `Team`, `"Your referral link, level counts and the members placed under you."`, `Refresh` | Main Content Top (+ `T3` `Last synced` + prototype `Empty / Populated` toggle) |
| 9 | `ReferralLinkCard` | `YOUR REFERRAL LINK`, `https://skylineinfotech.com/dapp/?ref=PCQPFJNC`, `Copy link` | Row 1 Left 7-col Hero Vault (`A2` Invite Kit + `T2` Mutual Strip + `T1` Disclosure) |
| 10 | `TeamOverviewCard` | `TEAM OVERVIEW`, `MEMBERS BY LEVEL` | `TEAM OVERVIEW` KPIs integrated in Row 1 Hero; `MEMBERS BY LEVEL` elevated to Row 2 Full-Width Matrix |
| 11 | `TeamKpiSubCard` (×2) | `$0.00` `TEAM BUSINESS`, `0` `ACTIVE TEAM` | 2-col equal sub-grid inside Row 1 Hero (`50/50` on both `1440px` & `390px`) |
| 12 | `LevelCountChip` (×15) | `Level 1`–`Level 15`, total count, `N active` | Row 2 `MEMBERS BY LEVEL` (`L2` 3-band switcher + `All 15` toggle; `W1` clickable filter + active-ratio bar) |
| 13 | `DirectReferralsCard` | `DIRECT REFERRALS`, `"No direct referrals yet"`, `"Share your referral link to invite your first member."` | Row 3 Unified Vault Roster — Tab 1 (`L3` + `A3` blurred preview + `T3` populated table/cards) |
| 14 | `TeamMembersCard` | `TEAM MEMBERS`, `"Your team is empty"`, `"Activated and registered referrals within your team depth appear here."` | Row 3 Unified Vault Roster — Tab 2 (`L3` + `W1` level filter + `A3` blurred preview + `T3` populated table/cards) |
| 15 | `DashedEmptyState` | Centered heading + description in recessed dashed box | Upgraded with `A3` frosted blurred preview + inline `Copy link` CTA inside both Roster tabs |

---

## 6. Guardrails & Rejected Anti-Patterns

- **Dropped `W2` (Dual `Chips | Depth Bars` Funnel Toggle):** Rejected to prevent repeating the exact same 15-level counts twice; `W1`'s inline active-ratio hairline bar inside each chip delivers visual density without redundant charts.
- **Dropped `W3` (Hypothetical Volume / Qualification Simulator Slider):** Rejected because interactive "projected earnings/volume" calculators trigger Reddit's top MLM scam red flag and distract zero-state users away from copying/sharing their link.
- **No Spiderweb Pyramid Trees:** Never render triangular MLM node-graphs—they look untrustworthy and break on `390px` mobile.
- **No Loud Public Top-Earner Leaderboards or Countdown Timers:** Contradicts `Private by design` and signals hype-driven MLM UX.
- **No Double Stacked Dead Empty Boxes on Mobile:** Unifying `Direct Referrals` and `Team Members` into `L3`'s tabbed roster keeps `390px` vertical scroll crisp and purposeful.
- **No Orphan Mobile KPI Cells or Unexplained Disabled Controls:** Avoid Hyperliquid's `2+1` half-width orphan cell and silently dimmed buttons; every action has explicit feedback.
