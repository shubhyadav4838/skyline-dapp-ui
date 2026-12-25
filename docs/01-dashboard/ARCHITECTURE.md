# ARCHITECTURE — Dashboard (`01-dashboard`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163353_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163353_skylineinfotech.com.jpeg).

---

## 1. Screen Metadata

| Property | Value |
| :--- | :--- |
| **Source Screenshot** | [`Screenshot_25-12-2026_163353_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163353_skylineinfotech.com.jpeg) |
| **Screen Name** | Dashboard (`Member Overview`) |
| **Primary Heading (`<h1>`)** | `Good to see you, Shubh.` |
| **Top Breadcrumb** | `MEMBERSHIP / DASHBOARD` |
| **Content Eyebrow** | `MEMBER OVERVIEW / DEC 25, 2026` |
| **App Brand** | `SKY LINE` (`MEMBER SPACE`) |
| **Inferred Route** | `/dapp/dashboard` (or `/dapp/` authenticated home; browser address bar is not visible in capture) |
| **In-Page URL Exposed** | `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` |
| **Active Sidebar Item** | `Dashboard` (under `MEMBER SERVICES`) |
| **Viewport Type** | Desktop web app, full-page vertical scrolling capture (portrait stitched image, approx. `1:1.68` aspect ratio; sidebar ~`240px`, fluid main column ~`1020–1180px`) |
| **Auth / Account State** | Authenticated member (`Shubh Yadav`), **Inactive** account (`$0.00` balances, `0` referrals, `Not yet activated`) |

### Visual Design Tokens (Observed Estimates)

| Token Group | Token / Role | Observed Value |
| :--- | :--- | :--- |
| **Backgrounds** | Main canvas background | `#06131C` – `#081721` (deep dark navy-teal) |
| | Left sidebar background | `#091822` – `#0A1A24` |
| | Sticky top header background | `#07161F` / `#091822` |
| | Primary card surface | `#0C1E29` – `#0E222E` |
| | Recessed inner sub-card / input / badge surface | `#091822` – `#0B1B25` |
| | Active nav item / `Copy` button surface | `#112836` – `#142F3F` |
| | Highlighted KPI card (`TOTAL BALANCE`) | Radial/diagonal teal glow from top-left `#114B5C` / `#0E3B4A` fading to `#0A1E2A` |
| **Borders** | Sidebar right / header bottom dividers | `1px solid #162C3A` |
| | Standard card borders | `1px solid #1B3444` – `#1E394A` |
| | Highlighted card borders (`TOTAL BALANCE`, `Private by design`) | `1px solid #245364` – `#285C6E` |
| **Accents & Status** | Primary cyan-teal accent (links, active nav highlight) | `#2CB5C9` – `#38C6D8` (inline links `#38BDD1` underlined) |
| | Filled CTA buttons (`Activate now`, `Withdraw ROI →`, `Withdraw Main →`) | `#2EB3C6` – `#34C0D3` fill, dark navy text `#04161D` |
| | Warning / inactive badge (`ACCOUNT INACTIVE`) | BG `#212218`, border `#4A4223`, dot `#D4A138`, text `#D8B665` |
| | Neutral status pill (`Not yet`) | BG `#142632`, text `#94ABB8` |
| | Security pill (`SECURE MEMBER AREA`) | BG `#0B1B25`, border `#1D3746`, text `#7B98A8` |
| | Progress bar empty track | `#142734` |
| **Text Hierarchy** | Primary (headings, KPI values, key data) | `#F1F6F9` – `#FFFFFF` |
| | Secondary (body copy, descriptions, inactive nav links) | `#8AA3B1` – `#97AFBC` |
| | Tertiary (uppercase eyebrows, section headers, table headers) | `#658192` – `#738FA0` |
| **Typography** | UI Sans-serif | Inter / Plus Jakarta Sans–like geometric/humanist sans |
| | Monospace / Tabular | JetBrains Mono / IBM Plex Mono–like (used for eyebrows, KPI numerals, wallet, sponsor code, URL, table counts/amounts, progress ratios) |
| | Hero greeting | `~28–32px`, `700`, sentence case |
| | KPI numerals / Wallet balances | `~26–30px` (KPIs) / `~24–28px` (wallets), `700` |
| | Card eyebrows & table headers | `~10–11px`, uppercase, tracking `~0.08–0.12em` |
| | Body / table rows / nav items | `~13–14px`, `400`–`500` |
| | Compact badges / pills | `~10–11px` |
| **Radii** | Major cards | `~10–12px` |
| | Alert banner, inner sub-cards, active nav, URL input group, quick-action chips | `~8px` |
| | Buttons & square icon tiles (`SL`, wallet icons) | `~6–8px` |
| | Pills (`ACCOUNT INACTIVE`, `SECURE MEMBER AREA`, `Not yet`) | `9999px` |
| | User avatar (`SY`) | `50%` (circle) |
| | Progress bars | `~3–4px` rounded track |
| **Elevation** | Drop shadows | Minimal/flat; layering relies on tonal steps and `1px` borders, plus subtle top-left teal radial glow on `TOTAL BALANCE` |

---

## 2. Layout Hierarchy & Section Tree

> **Capture note:** Because the screenshot is a scrolled full-page stitch, the fixed left sidebar and fixed/sticky top header appear ~70% down the image (overlapping the bottom border/progress bar of `REWARDS` and aligning above the income table). The logical DOM layout tree below represents the intended fixed-shell hierarchy.

```text
AppShell (flex row, full viewport height, deep navy canvas)
├── Sidebar (fixed left, ~240px wide, 1px right border)
│   ├── BrandHeader ([SL] badge + "SKY LINE" / "MEMBER SPACE")
│   ├── NavSectionLabel ("MEMBER SERVICES")
│   ├── NavList (vertical stack, 6 items)
│   │   ├── NavItem ("Dashboard") [ACTIVE]
│   │   ├── NavItem ("Team")
│   │   ├── NavItem ("Income")
│   │   ├── NavItem ("Activations")
│   │   ├── NavItem ("Payouts")
│   │   └── NavItem ("Profile")
│   ├── FlexibleSpacer
│   ├── PrivacyNoticeCard ("Private by design" + 2-line notice)
│   └── MemberFooter (Avatar "SY" + "Shubh Yadav" + "SKY ONE MEMBER")
│
└── MainColumn (fluid flex-1, ~1020–1180px wide)
    ├── TopHeaderBar (sticky top, 1px bottom border)
    │   ├── Left: Breadcrumb ("MEMBERSHIP / DASHBOARD")
    │   └── Right: SecurityBadge ("SECURE MEMBER AREA") + SignOutButton ("Sign out")
    │
    └── ScrollableContent (vertical stack, ~16–20px section gaps)
        ├── PageHeaderRow (flex space-between)
        │   ├── Left: Eyebrow ("MEMBER OVERVIEW / DEC 25, 2026") + H1 ("Good to see you, Shubh.") + Subtitle
        │   └── Right: StatusPill ("ACCOUNT INACTIVE") + RefreshButton ("Refresh")
        │
        ├── AccountInactiveBanner (full-width flex space-between)
        │   ├── Left: WarningTriangleIcon + activation prompt copy
        │   └── Right: PrimaryButton ("Activate now")
        │
        ├── KpiGrid (4-column equal grid)
        │   ├── KpiCard ("TOTAL BALANCE", "$0.00") [GLOWING HIGHLIGHT]
        │   ├── KpiCard ("TOTAL EARNED", "$0.00")
        │   ├── KpiCard ("ROI EARNED", "$0.00")
        │   └── KpiCard ("DIRECT REFERRALS", "0")
        │
        ├── MembershipAndInvitationCard (full-width card)
        │   ├── TopIdentityRow (flex, avatar + name left, 3-col metadata right)
        │   │   ├── Avatar ("SY") + "YOUR MEMBERSHIP" / "Shubh Yadav"
        │   │   ├── Field ("WALLET" / "0x7811...f1B3")
        │   │   ├── Field ("DIRECT SPONSOR" / "Administrator")
        │   │   └── Field ("YOUR SPONSOR CODE" / "PCQPFJNC")
        │   ├── HorizontalDivider
        │   └── BottomInvitationRow (flex, label + joined read-only URL box + "Copy" button)
        │
        ├── WalletsGrid (2-column equal grid)
        │   ├── WalletCard ("ROI WALLET", "$0.00", trend icon, "Withdraw ROI →")
        │   └── WalletCard ("MAIN WALLET", "$0.00", wallet icon, "Withdraw Main →")
        │
        ├── TotalsSummaryStrip (single-row inline bar)
        │   └── Inline metrics: "Total earned $0.00" | "Withdrawn $0.00" | "Pending withdrawals $0.00"
        │
        ├── ProgressAndTeamGrid (2-column equal grid)
        │   ├── RoiProgressCard ("ROI PROGRESS")
        │   │   ├── TopMetricPair ("Earned $0.00" | "Cap $0.00")
        │   │   ├── ProgressBar (0% empty track)
        │   │   ├── BottomMetricPair ("0% of cap reached" | "Remaining $0.00")
        │   │   └── MiniStatGrid (2-col, wraps 3rd item to row 2 left)
        │   │       ├── "Principal" / "$0.00"
        │   │       ├── "Daily rate" / "0.5%/day"
        │   │       └── "Cap multiple" / "2x"
        │   └── YourTeamCard ("YOUR TEAM")
        │       ├── MiniStatGrid (3-col, wraps 4th item to row 2 left)
        │       │   ├── "0" / "DIRECT REFERRALS"
        │       │   ├── "0" / "ACTIVE DIRECTS"
        │       │   ├── "0" / "ACTIVE TEAM"
        │       │   └── "$0.00" / "TEAM BUSINESS"
        │       └── FooterLink ("View team and referral link →")
        │
        ├── RoyaltyAndRewardsGrid (2-column equal grid, stretched equal height)
        │   ├── RoyaltyIncomeCard ("ROYALTY INCOME")
        │   │   ├── UnqualifiedNotice ("No qualifying royalty level yet. Level 1 must be qualified first.")
        │   │   ├── NextLevelEyebrow ("NEXT LEVEL: LEVEL 1 ($2.00/DAY)")
        │   │   ├── ProgressMeter ("Activation business", "$0.00 / $2,000.00")
        │   │   ├── ProgressMeter ("Direct referrals", "0 / 1")
        │   │   ├── ProgressMeter ("Active IDs", "0 / 10")
        │   │   └── EmptyVerticalSpace (matches height of sibling RewardsCard)
        │   └── RewardsCard ("REWARDS")
        │       ├── MiniStatGrid (2-col: "0 CLAIMED" | "0 QUALIFIED OF 10")
        │       ├── RewardTierList (10 bulleted rows: Level 1–10 + "Not yet" pill)
        │       ├── NextLevelEyebrow ("NEXT REWARD LEVEL: LEVEL 1 ($10.00 ONE TIME)")
        │       ├── ProgressMeter ("Activation business", "$0.00 / $1,000.00")
        │       └── ProgressMeter ("Direct referrals", "0 / 1") [bar clipped behind stitch bar]
        │
        ├── IncomeBreakdownTableCard (full-width card)
        │   ├── 4-ColumnTable ("INCOME TYPE" | "WALLET" | "ENTRIES" | "AMOUNT", 8 rows)
        │   ├── HorizontalDivider
        │   └── FooterLink ("View full income ledger →")
        │
        └── QuickActionsCard (full-width card)
            ├── Eyebrow ("QUICK ACTIONS")
            └── WrappedChipRow (3 chips row 1, 1 chip row 2)
                ├── "Activate funds"
                ├── "Withdraw ROI"
                ├── "Invite someone"
                └── "Check income"
```

### Responsive Notes (Inferred from Desktop Grid)
- Desktop uses a persistent `~240px` left rail + `4-col` KPI grid + `2-col` paired card rows.
- On narrower/mobile viewports (not captured), the sidebar is expected to collapse to a drawer/hamburger menu, `4-col` KPI cards to `2-col`/`1-col`, `2-col` card pairs to stacked single-column cards, and the `Income Breakdown` table to horizontally scrollable or stacked cards.

---

## 3. Navigation & User Flows

### Entry Points
- Default landing destination after wallet-signature authentication (`/dapp/login` → Dashboard).
- Accessible from any authenticated screen via sidebar item **`Dashboard`**.

### Outbound Navigation & Controls Exposed on This Screen

| Control / Trigger | Region | Target / Behavior (Inferred from Label) |
| :--- | :--- | :--- |
| `Dashboard` | Sidebar nav | Current screen (active) |
| `Team` | Sidebar nav | Navigates to Team screen (`02-team`) |
| `Income` | Sidebar nav | Navigates to Income screen (`03-income`) |
| `Activations` | Sidebar nav | Navigates to Activations screen (`04-activations`) |
| `Payouts` | Sidebar nav | Navigates to Payouts screen (`05-payouts`) |
| `Profile` | Sidebar nav | Navigates to Profile screen (`06-profile`) |
| `Sign out` | Sticky top bar | Terminates member session / disconnects wallet auth |
| `Refresh` | Page header | Refetches dashboard summary, balances, progress, and table data |
| `Activate now` | Warning banner | Navigates to Activations screen (`04-activations`) |
| `Copy` | Membership card (`INVITATION LINK`) | Copies `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` to clipboard |
| `Withdraw ROI →` | `ROI WALLET` card | Navigates to Payouts (`05-payouts`) with ROI wallet context |
| `Withdraw Main →` | `MAIN WALLET` card | Navigates to Payouts (`05-payouts`) with Main wallet context |
| `View team and referral link →` | `YOUR TEAM` card | Navigates to Team screen (`02-team`) |
| `View full income ledger →` | Income Breakdown table card | Navigates to Income screen (`03-income`) |
| `Activate funds` | `QUICK ACTIONS` | Navigates to Activations screen (`04-activations`) |
| `Withdraw ROI` | `QUICK ACTIONS` | Navigates to Payouts screen (`05-payouts`) |
| `Invite someone` | `QUICK ACTIONS` | Copies referral link to clipboard (subtitle: `Copy your referral link`) |
| `Check income` | `QUICK ACTIONS` | Navigates to Income screen (`03-income`) |

### Supported User Flows on This Screen
1. **New/Inactive Member Activation Prompt**: Member sees `ACCOUNT INACTIVE` badge + amber banner instructing activation of `$100.00` or more → clicks `Activate now` (or Quick Action `Activate funds`).
2. **Referral Sharing Flow**: Member reads their sponsor code (`PCQPFJNC`) and invitation URL → clicks `Copy` (in Membership card) or `Invite someone` (in Quick Actions) to share with invitees.
3. **Dual-Wallet Withdrawal Initiation**: Member reviews separate `ROI WALLET` and `MAIN WALLET` balances alongside `Total earned`, `Withdrawn`, and `Pending withdrawals` → clicks `Withdraw ROI →` or `Withdraw Main →`.
4. **Income Audit Flow**: Member scans the 8-row income type breakdown table (`ENTRIES` and `AMOUNT`) → clicks `View full income ledger →` or Quick Action `Check income` for type/date filtering.
5. **Progression Tracking Flow**: Member checks `ROI PROGRESS` (`0.5%/day`, `2x` cap), `ROYALTY INCOME` Level 1 thresholds, and `REWARDS` 10-tier milestone ladder (`Not yet` status pills).
6. **Manual Sync / Logout**: Member clicks `Refresh` to reload live figures, or `Sign out` to exit.

---

## 4. Functional Data Points & Business Logic

### Exposed Labels, Metrics, Rules & Values

| Category | Label / Key | Value Observed | Unit / Format | Business Rule / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Header / Date** | Date eyebrow | `DEC 25, 2026` | `MMM DD, YYYY` | Current server/client date |
| | Account status badge | `ACCOUNT INACTIVE` | Enum badge | Shown until activation threshold met |
| **Activation Rule** | Minimum activation | `$100.00` | USD currency | Copy: *"Activate $100.00 or more to start earning from ROI, level income, royalties and rewards."* |
| **KPIs** | `TOTAL BALANCE` | `$0.00` | USD | `Main wallet + ROI wallet` |
| | `TOTAL EARNED` | `$0.00` | USD | All income and rewards to date |
| | `ROI EARNED` | `$0.00` (`0% of cap reached`) | USD / % | Own daily ROI accrued against cap |
| | `DIRECT REFERRALS` | `0` | Integer | Count of people invited directly |
| **Identity** | Member name | `Shubh Yadav` | String | Greeting uses first name (`Shubh.`) |
| | Avatar initials | `SY` | 2 uppercase chars | Derived from full name |
| | Member tier | `SKY ONE MEMBER` | Uppercase role label | Literal text in sidebar footer (differs from `SKY LINE` header) |
| | `WALLET` | `0x7811...f1B3` | Truncated EVM hex | `0x` + first 4 + `...` + last 4 |
| | `DIRECT SPONSOR` | `Administrator` | String | Sponsor display name |
| | `YOUR SPONSOR CODE` | `PCQPFJNC` | 8-char alphanumeric | Unique user referral code |
| | `INVITATION LINK` | `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` | Full URL | Base `/dapp/` + `?ref=<code>` |
| **Wallets & Totals** | `ROI WALLET` | `$0.00` | USD | Separate withdrawable own-ROI balance |
| | `MAIN WALLET` | `$0.00` | USD | Level income, ROI overrides, royalty, rewards, adjustments |
| | `Total earned` | `$0.00` | USD | Summary strip |
| | `Withdrawn` | `$0.00` | USD | Summary strip |
| | `Pending withdrawals` | `$0.00` | USD | Summary strip |
| **ROI Progress** | `Earned` / `Cap` / `Remaining` | `$0.00` / `$0.00` / `$0.00` | USD | `Cap = Principal × Cap multiple (2x)` |
| | `0% of cap reached` | `0%` | Integer/float % | `Earned / Cap × 100` |
| | `Principal` | `$0.00` | USD | Total approved activation principal |
| | `Daily rate` | `0.5%/day` | Rate string | Fixed/configured daily ROI rate |
| | `Cap multiple` | `2x` | Multiplier | Maximum ROI earning cap relative to principal |
| **Team Summary** | `DIRECT REFERRALS` | `0` | Integer | Total direct invitees |
| | `ACTIVE DIRECTS` | `0` | Integer | Activated direct invitees |
| | `ACTIVE TEAM` | `0` | Integer | Activated downline members |
| | `TEAM BUSINESS` | `$0.00` | USD | Cumulative team activation volume |
| **Royalty Income** | Qualification rule | *Unqualified* | Copy | *"Level 1 must be qualified first."* |
| | Next level target | `LEVEL 1 ($2.00/DAY)` | Tier + USD/day | Daily royalty payout for Level 1 |
| | `Activation business` | `$0.00 / $2,000.00` | USD ratio | Required `$2,000.00` |
| | `Direct referrals` | `0 / 1` | Count ratio | Required `1` |
| | `Active IDs` | `0 / 10` | Count ratio | Required `10` |
| **Rewards Ladder** | `CLAIMED` | `0` | Integer | Rewards already claimed |
| | `QUALIFIED OF 10` | `0` | Integer (out of `10`) | Qualified reward tiers |
| | Tier 1 | `$10.00 (one time)` | Status: `Not yet` | Next reward level threshold below |
| | Tier 2 | `$25.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 3 | `$50.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 4 | `$250.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 5 | `$750.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 6 | `$2,000.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 7 | `$5,000.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 8 | `$20,000.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 9 | `$50,000.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Tier 10 | `$100,000.00 (one time)` | Status: `Not yet` | One-time milestone reward |
| | Next reward thresholds | `Activation business: $0.00 / $1,000.00`, `Direct referrals: 0 / 1` | Ratios | For `LEVEL 1 ($10.00 ONE TIME)` |
| **Income Table (8 rows)** | `Daily ROI` | Wallet: `Roi`, Entries: `0`, Amount: `$0.00` | Ledger enum | Exact wallet casing in screenshot: `Roi` |
| | `Level Income` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | Upline activation commissions |
| | `ROI Override` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | Downline ROI overrides |
| | `Royalty Income` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | Daily royalty payouts |
| | `Rewards Income` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | One-time milestone rewards |
| | `Admin Adjustment` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | Manual admin credits/debits |
| | `Withdrawal` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | Processed/held withdrawals |
| | `Withdrawal Refund` | Wallet: `Main`, Entries: `0`, Amount: `$0.00` | Ledger enum | Refunds from rejected withdrawals |
| **Privacy Copy** | Visibility notice | *"Your records are only visible to you and authorised staff."* | British spelling | Displayed in sidebar footer card |

### Inferred Data Model / API Contract Shape *(inferred from UI — not verified against network payload)*

```ts
interface DashboardOverviewResponse {
  date: string; // "2026-12-25"
  member: {
    name: string;
    firstName: string;
    initials: string;
    tierLabel: string; // "SKY ONE MEMBER"
    isActive: boolean;
    walletShort: string; // "0x7811...f1B3"
    directSponsorName: string;
    sponsorCode: string;
    invitationLink: string;
  };
  balances: {
    totalBalanceUsd: number;
    roiWalletUsd: number;
    mainWalletUsd: number;
    totalEarnedUsd: number;
    withdrawnUsd: number;
    pendingWithdrawalsUsd: number;
  };
  roiProgress: {
    principalUsd: number;
    earnedUsd: number;
    capUsd: number;
    remainingUsd: number;
    percentOfCap: number;
    dailyRatePercent: number; // 0.5
    capMultiple: number; // 2
  };
  teamSummary: {
    directReferrals: number;
    activeDirects: number;
    activeTeam: number;
    teamBusinessUsd: number;
  };
  royalty: {
    currentLevel: number | null;
    nextLevel: {
      level: number;
      dailyAmountUsd: number;
      activationBusinessCurrent: number;
      activationBusinessTarget: number;
      directReferralsCurrent: number;
      directReferralsTarget: number;
      activeIdsCurrent: number;
      activeIdsTarget: number;
    } | null;
  };
  rewards: {
    claimedCount: number;
    qualifiedCount: number;
    totalLevels: number; // 10
    levels: Array<{
      level: number;
      amountUsd: number;
      frequency: 'one time';
      status: 'Not yet' | 'Qualified' | 'Claimed'; // 'Qualified'/'Claimed' inferred
    }>;
    nextLevel: {
      level: number;
      amountUsd: number;
      activationBusinessCurrent: number;
      activationBusinessTarget: number;
      directReferralsCurrent: number;
      directReferralsTarget: number;
    } | null;
  };
  incomeBreakdown: Array<{
    incomeType:
      | 'Daily ROI'
      | 'Level Income'
      | 'ROI Override'
      | 'Royalty Income'
      | 'Rewards Income'
      | 'Admin Adjustment'
      | 'Withdrawal'
      | 'Withdrawal Refund';
    wallet: 'Roi' | 'Main';
    entries: number;
    amountUsd: number;
  }>;
  minActivationUsd: number; // 100
}
```

---

## 5. States, Edge Cases & Visual Limits

### Directly Observed State
- Newly registered, **inactive** account (`ACCOUNT INACTIVE` pill + warning banner visible).
- All monetary metrics are `$0.00`, all counts are `0`, all progress bars are at `0%`, and all 10 reward tiers display `Not yet`.

### Required Runtime States (Not Shown in Static Capture)
- **Active Account State**: Hides warning banner; status badge switches from `ACCOUNT INACTIVE` to active state; `ROI PROGRESS`, `ROYALTY INCOME`, and `REWARDS` progress bars render filled segments.
- **Loading / Refreshing State**: Skeleton placeholders or spinner on `Refresh` button click while fetching overview data.
- **Copied Confirmation State**: Feedback state (`Copied` / checkmark / toast) on Membership `Copy` button and Quick Action `Invite someone`.
- **Error / Retry State**: API fetch failure banner or toast with retry via `Refresh`.
- **Qualified / Claimed Reward States**: Visual pill styling changes from neutral `Not yet` to qualified/claimed states; `Claim` button if claiming is manual (not shown).
- **Non-zero Income / Withdrawal States**: Formatted values with thousands separators (e.g., `$2,000.00`), positive counts, and handling for `Withdrawal` amounts (negative vs absolute formatting).

### Observed Visual Quirks & Capture Limitations
1. **Fixed-element scroll-stitch artifact**: The left sidebar and sticky top bar render ~70% down the image, occluding the horizontal progress bar under `REWARDS → Direct referrals 0 / 1` and the bottom border of the `REWARDS` card.
2. **Zero-gap inline rendering observed in UI**:
   - `ROI PROGRESS` mini-boxes (`Principal$0.00`, `Daily rate0.5%/day`, `Cap multiple2x`)
   - `REWARDS` tier rows (`Level 1$10.00 (one time)` … `Level 10$100,000.00 (one time)`)
   - `QUICK ACTIONS` chips (`Activate fundsSubmit an activation for approval`, etc.)
3. **Table header misalignment**: In the `INCOME TYPE` table, the `ENTRIES` and `AMOUNT` column headers are noticeably shifted left relative to the `0` and `$0.00` data columns.
4. **Wallet casing inconsistency**: Row 1 displays `Roi` instead of uppercase `ROI` (while cards use `ROI WALLET`).
5. **Brand label variance**: Sidebar top reads `SKY LINE`, while sidebar user footer reads `SKY ONE MEMBER`.
6. **Low-pixel icons**: Exact vector glyph names for `Income`/`Check income` (coin/circle outline), `Private by design` (ring/circle outline), and `SECURE MEMBER AREA` (shield/circle outline) cannot be verified at capture resolution.
7. **Not visible**: Browser chrome, scrollbar, tooltips, hover/focus states, modals, and mobile layout.
