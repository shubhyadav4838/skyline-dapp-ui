# COMPONENTS — Dashboard (`01-dashboard`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163353_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163353_skylineinfotech.com.jpeg).

---

## 1. Component Inventory Summary

| # | Component Name | Category | Screen Region | Scope | Interactive |
| :- | :--- | :--- | :--- | :--- | :-: |
| 1 | `SidebarBrandHeader` | Shell & Navigation | Left sidebar top | Global Shell | Yes *(likely home link)* |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | Shell & Navigation | Left sidebar upper-middle | Global Shell | Yes |
| 3 | `PrivacyNoticeCard` | Info / Trust Badge | Left sidebar bottom | Global Shell | No |
| 4 | `MemberFooterProfile` | Shell & Identity | Left sidebar footer | Global Shell | No *(static)* |
| 5 | `TopHeaderBar` & `Breadcrumb` | Shell & Navigation | Main top bar left | Global Shell | No *(static)* |
| 6 | `SecurityStatusPill` | Badge / Status | Main top bar right | Global Shell | No |
| 7 | `SignOutButton` | Action Button | Main top bar far right | Global Shell | Yes |
| 8 | `PageHeader` | Header | Main content top | Screen-Specific | Yes (`Refresh`) |
| 9 | `AccountStatusPill` | Badge / Status | Page header right | Screen-Specific | No |
| 10 | `AccountInactiveBanner` | Alert / Callout | Below page header | Screen-Specific | Yes (`Activate now`) |
| 11 | `KpiStatCard` (×4) | KPI Widget | 4-col KPI row | Screen-Specific | No |
| 12 | `MembershipAndInvitationCard` | Identity / Referral | Full-width row | Screen-Specific | Yes (`Copy`) |
| 13 | `WalletBalanceCard` (×2) | Wallet Card | 2-col wallets row | Screen-Specific | Yes (`Withdraw ... →`) |
| 14 | `TotalsSummaryStrip` | Summary Bar | Full-width slim row | Screen-Specific | No |
| 15 | `RoiProgressCard` | Progress / Metric Card | 2-col row (left) | Screen-Specific | No |
| 16 | `YourTeamCard` | Summary / Link Card | 2-col row (right) | Screen-Specific | Yes (link) |
| 17 | `RoyaltyIncomeCard` | Qualification Card | 2-col row (left) | Screen-Specific | No |
| 18 | `RewardsLadderCard` | Milestone List Card | 2-col row (right) | Screen-Specific | No |
| 19 | `LabeledProgressMeter` | Shared UI Primitive | Inside Royalty & Rewards | Screen-Specific (reused) | No |
| 20 | `IncomeBreakdownTableCard` | Data Table Card | Full-width lower row | Screen-Specific | Yes (footer link) |
| 21 | `QuickActionsCard` | Action Grid Card | Full-width bottom row | Screen-Specific | Yes (4 chips) |

---

## 2. Detailed Component Specifications

### 1. `SidebarBrandHeader`
- **Purpose & Placement:** App brand identity at the top of the left sidebar.
- **Visual & DOM Structure:** Flex row containing a rounded-square dark monogram badge (`SL`, ~`6–8px` radius) and stacked uppercase text (`SKY LINE` over `MEMBER SPACE`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `monogram` | `SL` | `string` | 2-char uppercase | `"SL"` |
| `brandName` | `SKY LINE` | `string` | Uppercase tracked | `"SKY LINE"` |
| `brandSubtitle` | `MEMBER SPACE` | `string` | Uppercase eyebrow | `"MEMBER SPACE"` |

- **Interactive States:** *Observed:* Static default. *Inferred:* Hover highlight if linked to `/dapp/dashboard`.
- **User Actions / Events:** *Inferred:* `onClick` navigates to Dashboard.

---

### 2. `SidebarNavMenu` / `SidebarNavItem`
- **Purpose & Placement:** Primary member navigation rail beneath `MEMBER SERVICES` eyebrow inside the left sidebar.
- **Visual & DOM Structure:** Vertical list of 6 full-width rounded rows (`~8px` radius), each with a `16px` left outline icon and text label.
  - `Dashboard`: 2×2 grid outline icon *(active)*
  - `Team`: users/people outline icon
  - `Income`: circular coin/badge outline icon *(low pixel count)*
  - `Activations`: stacked diamond/layers outline icon
  - `Payouts`: wallet outline icon
  - `Profile`: shield outline icon
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `sectionLabel` | `MEMBER SERVICES` | `string` | Uppercase eyebrow | `"MEMBER SERVICES"` |
| `items[].label` | Nav item text | `string` | Title case | `"Dashboard"`, `"Team"`, `"Income"`, `"Activations"`, `"Payouts"`, `"Profile"` |
| `items[].active` | Visual active pill | `boolean` | Boolean | `true` for `Dashboard`; `false` for others |

- **Interactive States:** *Observed:* Active pill (`#112836`–`#142F3F` fill, cyan-teal highlight) on `Dashboard`; inactive muted `#8AA3B1`–`#97AFBC` on remaining 5 items. *Inferred:* Hover background tint, keyboard focus ring.
- **User Actions / Events:** `onSelect(route)` navigates to the corresponding member route.

---

### 3. `PrivacyNoticeCard`
- **Purpose & Placement:** Trust/privacy notice pinned near the bottom of the left sidebar above the member profile footer.
- **Visual & DOM Structure:** Bordered dark box (`#245364`–`#285C6E` subtle cyan border, rounded corners), small hollow cyan ring/circle outline icon *(low pixel count)*, title text, and 2-line muted body copy.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Private by design` | `string` | Sentence case | `"Private by design"` |
| `body` | Notice description | `string` | 2-line prose | `"Your records are only visible to you and authorised staff."` |

- **Interactive States:** *Observed:* Static informational block.
- **User Actions / Events:** None.

---

### 4. `MemberFooterProfile`
- **Purpose & Placement:** Displays the signed-in member identity at the very bottom of the left sidebar.
- **Visual & DOM Structure:** Flex row with circular initials avatar (`SY`) on left and stacked full name + uppercase tier subtitle on right.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `initials` | `SY` | `string` | 2-char uppercase | `"SY"` |
| `fullName` | `Shubh Yadav` | `string` | String | `"Shubh Yadav"` |
| `tierLabel` | `SKY ONE MEMBER` | `string` | Uppercase micro-label | `"SKY ONE MEMBER"` |

- **Interactive States:** *Observed:* Static footer display.
- **User Actions / Events:** None observed (no chevron/menu indicator).

---

### 5. `TopHeaderBar` & `Breadcrumb`
- **Purpose & Placement:** Sticky top bar spanning the main content area width (`1px solid #162C3A` bottom border). *(Captured ~70% down in stitched screenshot.)*
- **Visual & DOM Structure:** Flex space-between bar. Left holds monospace uppercase breadcrumb (`MEMBERSHIP / DASHBOARD`). Right groups `SecurityStatusPill` and `SignOutButton`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `parentLabel` | `MEMBERSHIP` | `string` | Uppercase mono | `"MEMBERSHIP"` |
| `currentLabel` | `DASHBOARD` | `string` | Uppercase mono | `"DASHBOARD"` |

- **Interactive States:** *Observed:* Static display.
- **User Actions / Events:** None on breadcrumb itself.

---

### 6. `SecurityStatusPill`
- **Purpose & Placement:** Right side of `TopHeaderBar`, left of `Sign out`.
- **Visual & DOM Structure:** Full-pill container (`#0B1B25` fill, `#1D3746` border), tiny shield/circle outline icon *(low pixel count)*, uppercase slate-blue label (`#7B98A8`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `SECURE MEMBER AREA` | `string` | Uppercase badge | `"SECURE MEMBER AREA"` |

- **Interactive States:** *Observed:* Static read-only pill.
- **User Actions / Events:** None.

---

### 7. `SignOutButton`
- **Purpose & Placement:** Far right of `TopHeaderBar`.
- **Visual & DOM Structure:** Outlined rounded button (`~6–8px` radius) with exit/log-out arrow-leaving-box icon on left and `Sign out` label.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Sign out` | `string` | Sentence case | `"Sign out"` |

- **Interactive States:** *Observed:* Default enabled. *Inferred:* Hover border/bg shift, loading while signing out, focus ring.
- **User Actions / Events:** `onSignOut()` terminates auth session and redirects to login.

---

### 8. `PageHeader`
- **Purpose & Placement:** Top of scrollable main content column.
- **Visual & DOM Structure:** Flex space-between row. Left vertical stack: monospace uppercase eyebrow, bold `<h1>` greeting (`~28–32px`), muted subtitle. Right horizontal cluster: `AccountStatusPill` + `Refresh` outlined button (circular reload arrow icon).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `MEMBER OVERVIEW / DEC 25, 2026` | `string` | Uppercase mono + date | `"MEMBER OVERVIEW / DEC 25, 2026"` |
| `greeting` | `Good to see you, Shubh.` | `string` | Personalized H1 | `"Good to see you, Shubh."` |
| `subtitle` | Subtitle copy | `string` | 1-line muted | `"Your member records, kept in one clear place."` |
| `refreshLabel` | `Refresh` | `string` | Button text | `"Refresh"` |

- **Interactive States:** *Observed:* Default. *Inferred:* Spinning reload icon + disabled state during refetch.
- **User Actions / Events:** `onRefresh()` re-fetches all dashboard metrics.

---

### 9. `AccountStatusPill`
- **Purpose & Placement:** Page header right side, immediately left of `Refresh`.
- **Visual & DOM Structure:** Full-pill badge (`#212218` olive-amber fill, `#4A4223` border), small amber dot (`#D4A138`), uppercase amber-gold text (`#D8B665`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `ACCOUNT INACTIVE` | `'inactive' \| 'active'` | Enum pill | `"ACCOUNT INACTIVE"` |

- **Interactive States:** *Observed:* Warning/inactive variant. *Inferred:* Active/green-teal variant when account is activated.
- **User Actions / Events:** None.

---

### 10. `AccountInactiveBanner`
- **Purpose & Placement:** Full-width callout banner directly beneath `PageHeader`.
- **Visual & DOM Structure:** Rounded container (`~8px` radius), flex space-between. Left: thin outline warning triangle icon (`⚠`) + activation requirement copy. Right: solid cyan primary CTA button (`#2EB3C6`–`#34C0D3` fill, `#04161D` text).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `message` | Warning message | `string` | Prose with `$100.00` | `"Your account is inactive. Activate $100.00 or more to start earning from ROI, level income, royalties and rewards."` |
| `ctaLabel` | `Activate now` | `string` | Button text | `"Activate now"` |

- **Interactive States:** *Observed:* Visible because account is inactive; CTA enabled. *Inferred:* Hidden when account is active.
- **User Actions / Events:** `onActivateClick()` navigates to Activations screen (`04-activations`).

---

### 11. `KpiStatCard` (×4)
- **Purpose & Placement:** 4-column equal-width grid beneath `AccountInactiveBanner`.
- **Visual & DOM Structure:** Uniform dark rounded cards (`~10–12px` radius). Card 1 (`TOTAL BALANCE`) adds a top-left radial teal glow (`#114B5C` → `#0A1E2A`) and brighter teal border (`#245364`–`#285C6E`). Each card stacks uppercase monospace label, large bold tabular numeral (`~26–30px`), and muted caption.
- **Props & Data Fields (4 instances):**

| Instance | `label` | `value` (Observed) | `caption` | `highlighted` |
| :--- | :--- | :--- | :--- | :-: |
| 1 | `TOTAL BALANCE` | `$0.00` | `Main and ROI wallets combined` | `true` |
| 2 | `TOTAL EARNED` | `$0.00` | `All income and rewards to date` | `false` |
| 3 | `ROI EARNED` | `$0.00` | `0% of cap reached` | `false` |
| 4 | `DIRECT REFERRALS` | `0` | `People you invited` | `false` |

- **Interactive States:** *Observed:* Static display. *Inferred:* Loading skeleton shimmer while fetching.
- **User Actions / Events:** None.

---

### 12. `MembershipAndInvitationCard`
- **Purpose & Placement:** Full-width identity and referral sharing card below the KPI row.
- **Visual & DOM Structure:**
  - **Top row:** Horizontal identity strip — circular `SY` avatar + `YOUR MEMBERSHIP` / `Shubh Yadav` on left; 3 metadata columns (`WALLET`, `DIRECT SPONSOR`, `YOUR SPONSOR CODE`) on right.
  - **Divider:** Horizontal `1px` hairline.
  - **Bottom row:** `INVITATION LINK` label beside joined read-only monospace URL field and `Copy` button (`#112836`–`#142F3F` surface, overlapping double-square clipboard icon).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `initials` | `SY` | `string` | 2-char uppercase | `"SY"` |
| `sectionEyebrow` | `YOUR MEMBERSHIP` | `string` | Uppercase mono | `"YOUR MEMBERSHIP"` |
| `memberName` | `Shubh Yadav` | `string` | String | `"Shubh Yadav"` |
| `walletShort` | `WALLET` | `string` | Truncated EVM hex | `"0x7811...f1B3"` |
| `directSponsor` | `DIRECT SPONSOR` | `string` | String | `"Administrator"` |
| `sponsorCode` | `YOUR SPONSOR CODE` | `string` | 8-char mono code | `"PCQPFJNC"` |
| `invitationLink` | `INVITATION LINK` | `string` | Read-only URL | `"https://skylineinfotech.com/dapp/?ref=PCQPFJNC"` |
| `copyLabel` | `Copy` | `string` | Button text | `"Copy"` |

- **Interactive States:** *Observed:* Default ready-to-copy state. *Inferred:* Temporary `Copied` / checkmark feedback after click, hover/focus on button.
- **User Actions / Events:** `onCopyLink(invitationLink)` writes URL to clipboard.

---

### 13. `WalletBalanceCard` (×2)
- **Purpose & Placement:** 2-column equal-width grid beneath `MembershipAndInvitationCard`.
- **Visual & DOM Structure:** Dark rounded card. Top row has uppercase label left + rounded-square cyan-tinted icon tile right (`ROI WALLET`: rising zigzag trendline; `MAIN WALLET`: wallet icon). Below: large bold balance (`~24–28px`), 1-line description, solid cyan CTA button (`~6–8px` radius, dark text).
- **Props & Data Fields (2 instances):**

| Instance | `title` | `balance` | `description` | `ctaLabel` | `icon` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Left | `ROI WALLET` | `$0.00` | `Withdrawable own-ROI balance, separate from the main wallet.` | `Withdraw ROI →` | TrendingUp |
| Right | `MAIN WALLET` | `$0.00` | `Level income, ROI overrides, royalty, rewards and adjustments.` | `Withdraw Main →` | Wallet |

- **Interactive States:** *Observed:* Both buttons styled bright cyan/enabled visually despite `$0.00` balance. *Inferred:* Hover brightness shift, focus ring.
- **User Actions / Events:** `onWithdraw(walletType)` navigates to Payouts screen (`05-payouts`).

---

### 14. `TotalsSummaryStrip`
- **Purpose & Placement:** Slim horizontal rounded card beneath `WalletsGrid`.
- **Visual & DOM Structure:** Single inline row displaying 3 muted-label + bold-amount pairs with zero icons.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `totalEarned` | `Total earned` | `number` | USD `$0.00` | `"$0.00"` |
| `withdrawn` | `Withdrawn` | `number` | USD `$0.00` | `"$0.00"` |
| `pendingWithdrawals` | `Pending withdrawals` | `number` | USD `$0.00` | `"$0.00"` |

- **Interactive States:** *Observed:* Static display.
- **User Actions / Events:** None.

---

### 15. `RoiProgressCard`
- **Purpose & Placement:** Left half of the 2-column Progress & Team row.
- **Visual & DOM Structure:** Rounded card with `ROI PROGRESS` eyebrow, top pair (`Earned`/`Cap`), thin `3–4px` empty horizontal progress bar (`#142734`), bottom pair (`0% of cap reached`/`Remaining`), and 3 recessed inner stat boxes in a 2-col grid (3rd wraps to row 2 left). *Observed quirk: label and bold value render with zero visible horizontal gap (`Principal$0.00`, `Daily rate0.5%/day`, `Cap multiple2x`).*
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `ROI PROGRESS` | `string` | Uppercase mono | `"ROI PROGRESS"` |
| `earned` | `Earned` | `number` | USD | `"$0.00"` |
| `cap` | `Cap` | `number` | USD | `"$0.00"` |
| `percentReached` | `0% of cap reached` | `number` | Percentage | `"0% of cap reached"` |
| `remaining` | `Remaining` | `number` | USD | `"$0.00"` |
| `principal` | `Principal` | `number` | USD | `"$0.00"` |
| `dailyRate` | `Daily rate` | `string` | Rate string | `"0.5%/day"` |
| `capMultiple` | `Cap multiple` | `string` | Multiplier | `"2x"` |

- **Interactive States:** *Observed:* `0%` empty progress track. *Inferred:* Partial/100% filled cyan track as ROI accrues.
- **User Actions / Events:** None.

---

### 16. `YourTeamCard`
- **Purpose & Placement:** Right half of the 2-column Progress & Team row.
- **Visual & DOM Structure:** Rounded card with `YOUR TEAM` eyebrow, 4 recessed inner stat boxes in a 3-col grid (`TEAM BUSINESS` wraps to row 2 left), and underlined cyan footer link (`#38BDD1`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `directReferrals` | `DIRECT REFERRALS` | `number` | Integer | `0` |
| `activeDirects` | `ACTIVE DIRECTS` | `number` | Integer | `0` |
| `activeTeam` | `ACTIVE TEAM` | `number` | Integer | `0` |
| `teamBusiness` | `TEAM BUSINESS` | `number` | USD | `"$0.00"` |
| `linkLabel` | `View team and referral link →` | `string` | Inline underlined link | `"View team and referral link →"` |

- **Interactive States:** *Observed:* Default zero counts; link visible. *Inferred:* Hover underline/brightness on link.
- **User Actions / Events:** `onViewTeam()` navigates to Team screen (`02-team`).

---

### 17. `RoyaltyIncomeCard`
- **Purpose & Placement:** Left half of the 2-column Royalty & Rewards row (stretches taller with empty space at bottom to match `RewardsCard`).
- **Visual & DOM Structure:** Rounded card with `ROYALTY INCOME` eyebrow, 1-line unqualified status message, uppercase next-level eyebrow, and 3 stacked `LabeledProgressMeter` rows.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `statusMessage` | Notice text | `string` | Prose | `"No qualifying royalty level yet. Level 1 must be qualified first."` |
| `nextLevelEyebrow` | Next tier label | `string` | Uppercase mono | `"NEXT LEVEL: LEVEL 1 ($2.00/DAY)"` |
| `activationBusiness` | `Activation business` | `{ current: number; target: number }` | USD ratio | `"$0.00 / $2,000.00"` |
| `directReferrals` | `Direct referrals` | `{ current: number; target: number }` | Count ratio | `"0 / 1"` |
| `activeIds` | `Active IDs` | `{ current: number; target: number }` | Count ratio | `"0 / 10"` |

- **Interactive States:** *Observed:* Unqualified, all 3 meters at `0%`. *Inferred:* Displays active royalty tier and filled progress bars once qualified.
- **User Actions / Events:** None.

---

### 18. `RewardsLadderCard`
- **Purpose & Placement:** Right half of the 2-column Royalty & Rewards row. *(Bottom progress bar under `Direct referrals 0 / 1` is clipped by the sticky top bar stitch artifact.)*
- **Visual & DOM Structure:** Rounded card containing `REWARDS` eyebrow, 2 recessed count boxes (`0 CLAIMED` | `0 QUALIFIED OF 10`), 10-item bulleted tier list with right-aligned `Not yet` neutral pills (`#142632` fill, `#94ABB8` text), uppercase next-reward eyebrow, and 2 `LabeledProgressMeter` rows. *Observed quirk: tier label and amount sit tightly adjacent with no visible gap (`Level 1$10.00 (one time)` … `Level 10$100,000.00 (one time)`).*
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `claimed` | `CLAIMED` | `number` | Integer | `0` |
| `qualifiedOfTotal` | `QUALIFIED OF 10` | `number` | Integer | `0` |
| `tiers[]` | `Level 1`–`Level 10` | `Array<{ level: number; amount: string; badge: string }>` | USD + `(one time)` | `$10.00`, `$25.00`, `$50.00`, `$250.00`, `$750.00`, `$2,000.00`, `$5,000.00`, `$20,000.00`, `$50,000.00`, `$100,000.00` — all `"Not yet"` |
| `nextRewardEyebrow` | Next tier label | `string` | Uppercase mono | `"NEXT REWARD LEVEL: LEVEL 1 ($10.00 ONE TIME)"` |
| `activationBusiness` | `Activation business` | `{ current: number; target: number }` | USD ratio | `"$0.00 / $1,000.00"` |
| `directReferrals` | `Direct referrals` | `{ current: number; target: number }` | Count ratio | `"0 / 1"` |

- **Interactive States:** *Observed:* All 10 tiers show `Not yet`. *Inferred:* Qualified / Claimed badge variants and claim trigger (if manual).
- **User Actions / Events:** None visible in current unqualified state.

---

### 19. `LabeledProgressMeter`
- **Purpose & Placement:** Reusable label + ratio + horizontal progress track sub-component used inside `RoyaltyIncomeCard` (×3) and `RewardsLadderCard` (×2).
- **Visual & DOM Structure:** Top flex row with label left and monospace `current / target` ratio right; bottom `3–4px` rounded track (`#142734`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | Criterion name | `string` | Sentence case | `"Activation business"`, `"Direct referrals"`, `"Active IDs"` |
| `current` | Progress numerator | `number \| string` | USD or integer | `"$0.00"`, `"0"` |
| `target` | Progress denominator | `number \| string` | USD or integer | `"$2,000.00"`, `"$1,000.00"`, `"1"`, `"10"` |

- **Interactive States:** *Observed:* `0%` empty track. *Inferred:* Filled track up to `100%` capped width.
- **User Actions / Events:** None.

---

### 20. `IncomeBreakdownTableCard`
- **Purpose & Placement:** Full-width card below the Royalty & Rewards row.
- **Visual & DOM Structure:** Flat 4-column table with subtle horizontal row dividers, no zebra striping, monospace/tabular right-aligned counts & currency amounts, footer divider, and underlined cyan link (`View full income ledger →`). *Observed quirk: `ENTRIES` and `AMOUNT` headers are horizontally misaligned to the left of their `0` and `$0.00` data columns.*
- **Props & Data Fields (8 observed rows):**

| `INCOME TYPE` | `WALLET` | `ENTRIES` | `AMOUNT` |
| :--- | :--- | ---: | ---: |
| `Daily ROI` | `Roi` *(exact casing)* | `0` | `$0.00` |
| `Level Income` | `Main` | `0` | `$0.00` |
| `ROI Override` | `Main` | `0` | `$0.00` |
| `Royalty Income` | `Main` | `0` | `$0.00` |
| `Rewards Income` | `Main` | `0` | `$0.00` |
| `Admin Adjustment` | `Main` | `0` | `$0.00` |
| `Withdrawal` | `Main` | `0` | `$0.00` |
| `Withdrawal Refund` | `Main` | `0` | `$0.00` |

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `footerLinkLabel` | `View full income ledger →` | `string` | Underlined cyan link | `"View full income ledger →"` |

- **Interactive States:** *Observed:* All rows at `0` / `$0.00`. *Inferred:* Non-zero formatting, row hover highlight, link hover state.
- **User Actions / Events:** `onViewLedger()` navigates to Income screen (`03-income`).

---

### 21. `QuickActionsCard`
- **Purpose & Placement:** Full-width bottom card beneath `IncomeBreakdownTableCard`.
- **Visual & DOM Structure:** `QUICK ACTIONS` eyebrow above a wrapping horizontal row of 4 recessed rounded chip buttons (3 chips on row 1, 1 chip on row 2), each containing a small outline icon matching sidebar iconography + bold title + muted subtitle. *Observed quirk: zero visible horizontal gap between title and subtitle inside all 4 chips.*
- **Props & Data Fields (4 chips):**

| # | Icon | Title | Subtitle (Exact) | Action Target (Inferred) |
| :- | :--- | :--- | :--- | :--- |
| 1 | Stacked layers | `Activate funds` | `Submit an activation for approval` | Navigate to `04-activations` |
| 2 | Wallet | `Withdraw ROI` | `Request a payout from your ROI wallet` | Navigate to `05-payouts` |
| 3 | Users | `Invite someone` | `Copy your referral link` | Copy referral URL to clipboard |
| 4 | Coin / circle outline | `Check income` | `Filter your ledger by type and date` | Navigate to `03-income` |

- **Interactive States:** *Observed:* All 4 chips enabled default. *Inferred:* Hover border/bg shift, copied toast/feedback on `Invite someone`, focus ring.
- **User Actions / Events:** Click triggers respective navigation route or clipboard copy.
