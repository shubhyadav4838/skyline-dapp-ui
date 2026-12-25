# COMPONENTS — Profile (`06-profile`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163533_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163533_skylineinfotech.com.jpeg).

---

## 1. Component Inventory Summary

| # | Component Name | Category | Screen Region | Scope | Interactive |
| :- | :--- | :--- | :--- | :--- | :-: |
| 1 | `SidebarBrandHeader` | Shell & Navigation | Left sidebar top | Global Shell | Yes *(likely home link)* |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | Shell & Navigation | Left sidebar middle | Global Shell | Yes |
| 3 | `PrivacyNoticeCard` | Info / Trust Badge | Left sidebar lower | Global Shell | No |
| 4 | `MemberFooterProfile` | Shell & Identity | Left sidebar footer | Global Shell | No *(static)* |
| 5 | `TopHeaderBar` & `Breadcrumb` | Shell & Navigation | Sticky header left | Global Shell | No *(static)* |
| 6 | `SecurityStatusPill` | Badge / Status | Sticky header right | Global Shell | No |
| 7 | `SignOutButton` | Action Button | Sticky header far right | Global Shell | Yes |
| 8 | `PageHeader` | Header | Main content top | Screen-Specific | Yes (`Refresh`) |
| 9 | `AccountDetailsCard` | Identity / Metadata Card | Row 1, left (50%) | Screen-Specific | Yes (`Copy` ×2) |
| 10 | `NeutralStatusPill` (`Member`, `Inactive`) | Badge / Status | Inside `AccountDetailsCard` | Screen-Specific | No |
| 11 | `PlanStandingCard` | KPI & Referral Card | Row 1, right (50%) | Screen-Specific | Yes (`Copy link`) |
| 12 | `StandingKpiTile` (×4) | Metric Sub-Card | Inside `PlanStandingCard` | Screen-Specific | No |
| 13 | `SponsorSummaryBox` | Info Sub-Card | Bottom of `PlanStandingCard` | Screen-Specific | No |
| 14 | `PayoutWalletCard` | Wallet Management Form | Row 2, full width | Screen-Specific | Yes (`Copy`, input, save) |
| 15 | `CopyButton` | Shared Action Button | Reused across 3 cards | Screen-Specific (reused) | Yes |

---

## 2. Detailed Component Specifications

### 1. `SidebarBrandHeader`
- **Purpose & Placement:** Brand lockup at top of left sidebar.
- **Visual & DOM Structure:** Rounded-square badge (`SL`, fill `#112c38`, border `#255966`, text `#5ec2d1`, `~8px` radius) beside stacked `SKY LINE` / `MEMBER SPACE`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `monogram` | `SL` | `string` | 2-char uppercase | `"SL"` |
| `brandName` | `SKY LINE` | `string` | Uppercase tracked | `"SKY LINE"` |
| `brandSubtitle` | `MEMBER SPACE` | `string` | Uppercase eyebrow | `"MEMBER SPACE"` |

- **Interactive States:** *Observed:* Static default.
- **User Actions / Events:** *Inferred:* Click navigates to Dashboard home.

---

### 2. `SidebarNavMenu` / `SidebarNavItem`
- **Purpose & Placement:** Vertical 6-item list under `MEMBER SERVICES`.
- **Visual & DOM Structure:** Icon + label rows (`~10px` radius on active pill):
  - `Dashboard`: 4-square grid outline
  - `Team`: two users outline
  - `Income`: overlapping coins/circles outline
  - `Activations`: stacked layers outline
  - `Payouts`: wallet/card outline
  - `Profile`: shield outline in `#49b6c7` (**ACTIVE**, gradient pill `#112d39` → `#173e4b`, border `#2b6b7a`, text `#f1f6f9`)
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `sectionLabel` | `MEMBER SERVICES` | `string` | Uppercase eyebrow | `"MEMBER SERVICES"` |
| `items[].label` | Nav item text | `string` | Title case | `"Dashboard"`, `"Team"`, `"Income"`, `"Activations"`, `"Payouts"`, `"Profile"` |
| `items[].active` | Active state | `boolean` | Boolean | `true` for `Profile`; `false` for others |

- **Interactive States:** *Observed:* `Profile` active teal-gradient pill; others default muted. *Inferred:* Hover highlight, focus ring.
- **User Actions / Events:** `onSelect(route)` switches view.

---

### 3. `PrivacyNoticeCard`
- **Purpose & Placement:** Lower sidebar card above member footer.
- **Visual & DOM Structure:** Bordered rounded card (`#0e1f2a` bg, `#1e3746` border), teal shield icon (`#61c4d4`), heading (`#c9e4ea`), 2-line muted description.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Private by design` | `string` | Sentence case | `"Private by design"` |
| `body` | Notice copy | `string` | Prose | `"Your records are only visible to you and authorised staff."` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None.

---

### 4. `MemberFooterProfile`
- **Purpose & Placement:** Very bottom of left sidebar.
- **Visual & DOM Structure:** Circular initials avatar (`SY`, fill `#163642`, border `#285966`, text `#d8edf2`), name, uppercase subtitle.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `initials` | `SY` | `string` | 2-char uppercase | `"SY"` |
| `fullName` | `Shubh Yadav` | `string` | String | `"Shubh Yadav"` |
| `tierLabel` | `SKY ONE MEMBER` | `string` | Uppercase micro-label | `"SKY ONE MEMBER"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None observed.

---

### 5. `TopHeaderBar` & `Breadcrumb`
- **Purpose & Placement:** Sticky header across main pane (`#09151e`–`#0b1721` bg, `1px solid #182b38` bottom border). *(Rendered mid-page in capture due to stitch offset.)*
- **Visual & DOM Structure:** Flex space-between row; left renders uppercase `MEMBERSHIP / PROFILE`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `parentLabel` | `MEMBERSHIP` | `string` | Uppercase eyebrow | `"MEMBERSHIP"` |
| `currentLabel` | `PROFILE` | `string` | Uppercase eyebrow | `"PROFILE"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None on breadcrumb.

---

### 6. `SecurityStatusPill`
- **Purpose & Placement:** Top header right, left of `Sign out`.
- **Visual & DOM Structure:** Full-pill badge (`#0e1d28` bg, `#233b4a` border, `#8da6b5` text) with shield icon.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `SECURE MEMBER AREA` | `string` | Uppercase pill | `"SECURE MEMBER AREA"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None.

---

### 7. `SignOutButton`
- **Purpose & Placement:** Top header far right.
- **Visual & DOM Structure:** Dark bordered rounded button (`#122431` bg, `#223a4a` border, `#dce8ef` text, `~8px` radius), exit-door/arrow icon + `Sign out`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Sign out` | `string` | Button text | `"Sign out"` |

- **Interactive States:** *Observed:* Enabled default. *Inferred:* Hover, focus, loading during logout.
- **User Actions / Events:** `onSignOut()` disconnects wallet / ends session.

---

### 8. `PageHeader`
- **Purpose & Placement:** Top of main content area.
- **Visual & DOM Structure:** Flex space-between row. Left: `<h1>` `Profile` (`~28–32px`, bold) + 2-line muted description. Right: `Refresh` secondary button (`#122431` bg, `#223a4a` border) with circular arrow icon.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Profile` | `string` | H1 heading | `"Profile"` |
| `subtitle` | Wallet auth explanation | `string` | Prose | `"Your wallet-linked account details. There is no password: access is proven by signing with your wallet."` |
| `refreshLabel` | `Refresh` | `string` | Button text | `"Refresh"` |

- **Interactive States:** *Observed:* Default. *Inferred:* Spinning/disabled while refreshing.
- **User Actions / Events:** `onRefresh()` reloads profile data.

---

### 9. `AccountDetailsCard`
- **Purpose & Placement:** Row 1, left column (`50%` width).
- **Visual & DOM Structure:** Primary dark card (`#10202d`–`#122330`, `1px solid #1d3444`, `~14–16px` radius) with `ACCOUNT` eyebrow and 2-column key-value metadata grid. *(One row above `Role`/`Status` is occluded by stitched header; only right-column `Copy` button peeks out below bar.)*
- **Props & Data Fields:**

| Row | Left Field | Observed Value | Right Field | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `Name` | `Shubh Yadav` | `Email` | `shubhyadav4838@gmail.com` |
| 2 | *(Occluded)* | *(Unreadable)* | *(Occluded)* | *(Unreadable; `Copy` button visible)* |
| 3 | `Role` | `Member` *(pill)* | `Status` | `Inactive` *(pill)* |
| 4 | `Sponsor` | `Administrator (#4)` | `Referral code` | `PCQPFJNC` + `Copy` button |
| 5 | `Registered` | `25 Dec 2026, 15:39` | `Activated` | `Not yet activated` |

- **Interactive States:** *Observed:* Default read-only display with copy buttons enabled.
- **User Actions / Events:** Inline `Copy` buttons copy occluded field value and referral code `PCQPFJNC`.

---

### 10. `NeutralStatusPill` (`Member`, `Inactive`)
- **Purpose & Placement:** Mid-row inside `AccountDetailsCard` for `Role` and `Status`.
- **Visual & DOM Structure:** Compact full-pill badge (`#182a37` bg, `1px solid #233b4a`, `#8da6b5` text).
- **Props & Data Fields (2 instances):**

| Instance | Field | Observed Label | Variant |
| :--- | :--- | :--- | :--- |
| Left | `Role` | `Member` | Neutral muted |
| Right | `Status` | `Inactive` | Neutral muted |

- **Interactive States:** *Observed:* Neutral muted. *Inferred:* Active variant when account is activated.
- **User Actions / Events:** None.

---

### 11. `PlanStandingCard`
- **Purpose & Placement:** Row 1, right column (`50%` width).
- **Visual & DOM Structure:** Primary dark card (`#10202d`–`#122330`, `~14–16px` radius) stacking: `PLAN STANDING` eyebrow → 2×2 `StandingKpiTile` grid → `YOUR REFERRAL LINK` recessed URL box + `Copy link` button + helper paragraph → `SponsorSummaryBox`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `PLAN STANDING` | `string` | Uppercase eyebrow | `"PLAN STANDING"` |
| `referralEyebrow` | `YOUR REFERRAL LINK` | `string` | Uppercase eyebrow | `"YOUR REFERRAL LINK"` |
| `referralUrl` | URL box | `string` | Full URL | `"https://skylineinfotech.com/dapp/?ref=PCQPFJNC"` |
| `copyLinkLabel` | `Copy link` | `string` | Button text | `"Copy link"` |
| `helperText` | Referral explanation | `string` | Prose | `"New members register with your code or link, then activate to start earning for themselves and for you."` |

- **Interactive States:** *Observed:* Default ready state. *Inferred:* Copied confirmation after clicking `Copy link`.
- **User Actions / Events:** `onCopyLink(referralUrl)` writes URL to clipboard.

---

### 12. `StandingKpiTile` (×4)
- **Purpose & Placement:** 2×2 recessed tile grid inside `PlanStandingCard`. *(Middle sliced by stitched top header bar.)*
- **Visual & DOM Structure:** Recessed rounded dark tiles (`#0d1b26`–`#0e1d28`, `~10–12px` radius) with bold currency value (`~14–15px`) above uppercase muted label.
- **Props & Data Fields (4 instances):**

| Position | Observed Value | Observed Label | Occlusion Status |
| :--- | :--- | :--- | :--- |
| Top-Left | `$0.00` | *Clipped — resembles `PRINCIPAL`* | Label bottom clipped |
| Top-Right | `$0.00` | *Clipped — resembles `ROI WALLET BALANCE`* | Label bottom clipped |
| Bottom-Left | *Completely occluded* | `MAIN WALLET BALANCE` | Value hidden |
| Bottom-Right | *Completely occluded* | `ROI EARNED SO FAR` | Value hidden |

- **Interactive States:** *Observed:* Static display.
- **User Actions / Events:** None.

---

### 13. `SponsorSummaryBox`
- **Purpose & Placement:** Bottom inner box inside `PlanStandingCard`.
- **Visual & DOM Structure:** Recessed bordered dark box (`#0d1b26`–`#0e1d28`, `~10–12px` radius) with `SPONSOR` eyebrow and inline sponsor string. *Observed quirk: `Administrator`, `0x0553...12CB`, and `Code 6U0IKM3H` touch visually with zero gap.*
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `SPONSOR` | `string` | Uppercase eyebrow | `"SPONSOR"` |
| `sponsorName` | `Administrator` | `string` | String | `"Administrator"` |
| `sponsorWalletShort` | `0x0553...12CB` | `string` | Truncated EVM hex mono | `"0x0553...12CB"` |
| `sponsorCode` | `Code 6U0IKM3H` | `string` | Monospace code | `"Code 6U0IKM3H"` |

- **Interactive States:** *Observed:* Static informational box.
- **User Actions / Events:** None.

---

### 14. `PayoutWalletCard`
- **Purpose & Placement:** Row 2, full width below Row 1 cards.
- **Visual & DOM Structure:** Primary dark card (`#10202d`–`#122330`, `~14–16px` radius) stacking: `PAYOUT WALLET` eyebrow → explanatory paragraph → `Current payout wallet` label → 3-line wrapped monospace address → `Copy` button → `New payout wallet address` label → full-width dark recessed input (`0x...` monospace placeholder) → left-aligned `Save payout wallet` button (muted teal `#2f7580`–`#337d88`, floppy-disk save icon, dark text `#0a1821`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `PAYOUT WALLET` | `string` | Uppercase eyebrow | `"PAYOUT WALLET"` |
| `description` | Payout wallet notice | `string` | Prose | `"Withdrawals are paid only to this wallet. It was set to your registration wallet when you joined; change it here if you want payouts sent to a different address."` |
| `currentLabel` | `Current payout wallet` | `string` | Field label | `"Current payout wallet"` |
| `currentAddress` | Wrapped 3-line address | `string` | 42-char EVM hex mono | `"0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3"` (`0x78115CFa5b6fdbD59` / `75D2B9582BFC97DfeC9` / `f1B3`) |
| `inputLabel` | `New payout wallet address` | `string` | Field label | `"New payout wallet address"` |
| `newAddress` | Input value | `string` | EVM hex input | `""` (placeholder `"0x..."`) |
| `saveLabel` | `Save payout wallet` | `string` | Button text | `"Save payout wallet"` |

- **Interactive States:** *Observed:* Input empty; save button visually muted/dimmed (likely `disabled` while empty, DOM state unverified). *Inferred:* Focused input, invalid EVM address error, enabled bright button when valid, saving spinner, updated success feedback.
- **User Actions / Events:** `Copy` writes current payout address to clipboard; typing updates `newAddress`; `Save payout wallet` submits address update.

---

### 15. `CopyButton`
- **Purpose & Placement:** Reusable small dark secondary button appearing 4 times on this screen:
  1. `ACCOUNT` occluded row right column (`Copy`)
  2. `ACCOUNT` inline next to `PCQPFJNC` (`Copy`)
  3. `PLAN STANDING` below referral URL (`Copy link`)
  4. `PAYOUT WALLET` below current wrapped address (`Copy`)
- **Visual & DOM Structure:** Fill `#122431`, border `1px solid #223a4a`, text `#dce8ef`, `~8px` radius, overlapping-squares copy outline icon left of label.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | Button label | `string` | Text | `"Copy"` (×3), `"Copy link"` (×1) |
| `valueToCopy` | Clipboard payload | `string` | String | Field value / `PCQPFJNC` / referral URL / payout address |

- **Interactive States:** *Observed:* Enabled default. *Inferred:* Temporary `Copied` / checkmark state, hover/focus ring.
- **User Actions / Events:** `onClick` copies `valueToCopy` to clipboard.
