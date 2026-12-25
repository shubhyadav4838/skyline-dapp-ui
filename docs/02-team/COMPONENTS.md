# COMPONENTS — Team (`02-team`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163414_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163414_skylineinfotech.com.jpeg).

---

## 1. Component Inventory Summary

| # | Component Name | Category | Screen Region | Scope | Interactive |
| :- | :--- | :--- | :--- | :--- | :-: |
| 1 | `SidebarBrandHeader` | Shell & Navigation | Left sidebar top | Global Shell | Yes *(likely home link)* |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | Shell & Navigation | Left sidebar middle | Global Shell | Yes |
| 3 | `PrivacyNoticeCard` | Info / Trust Badge | Left sidebar lower | Global Shell | No |
| 4 | `MemberFooterProfile` | Shell & Identity | Left sidebar footer | Global Shell | No *(static)* |
| 5 | `TopHeaderBar` & `Breadcrumb` | Shell & Navigation | Main top bar left | Global Shell | No *(static)* |
| 6 | `SecurityStatusPill` | Badge / Status | Main top bar right | Global Shell | No |
| 7 | `SignOutButton` | Action Button | Main top bar far right | Global Shell | Yes |
| 8 | `PageHeader` | Header | Main content top | Screen-Specific | Yes (`Refresh`) |
| 9 | `ReferralLinkCard` | Referral / Share | Row 1, left (50%) | Screen-Specific | Yes (`Copy link`) |
| 10 | `TeamOverviewCard` | KPI & Level Grid | Row 1, right (50%) | Screen-Specific | No |
| 11 | `TeamKpiSubCard` (×2) | Metric Sub-Card | Inside `TeamOverviewCard` | Screen-Specific | No |
| 12 | `LevelCountChip` (×9 visible; 15 inferred) | Level Breakdown Pill | Inside `MEMBERS BY LEVEL` | Screen-Specific | No |
| 13 | `DirectReferralsCard` | Data Section / Empty State | Row 2, full width | Screen-Specific | No *(in empty state)* |
| 14 | `TeamMembersCard` | Data Section / Empty State | Row 3, full width | Screen-Specific | No *(in empty state)* |
| 15 | `DashedEmptyState` | Shared UI Primitive | Inside Direct Referrals & Team Members | Screen-Specific (reused) | No |

---

## 2. Detailed Component Specifications

### 1. `SidebarBrandHeader`
- **Purpose & Placement:** Brand identity block at top of left sidebar.
- **Visual & DOM Structure:** Rounded-square badge (`#102836` fill, `#234B5E` border, `#BFE2EC` text `SL`) beside stacked uppercase `SKY LINE` / `MEMBER SPACE`.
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
- **Purpose & Placement:** Vertical 6-item navigation list under `MEMBER SERVICES`.
- **Visual & DOM Structure:** Full-width rounded rows (`~6–8px` radius) with outline icon + label.
  - `Dashboard`: 2×2 grid squares outline icon
  - `Team`: two-users outline icon in cyan-teal `#4CC2D9`–`#6FB4C8` (**ACTIVE**, pill fill `#132B39`, border `#1E3E4F`, text `#ECF3F8`)
  - `Income`: circular coin/arrow-like outline icon *(exact inner glyph small)*
  - `Activations`: stacked layers/diamonds outline icon
  - `Payouts`: wallet/card outline icon
  - `Profile`: shield outline icon
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `sectionLabel` | `MEMBER SERVICES` | `string` | Uppercase eyebrow | `"MEMBER SERVICES"` |
| `items[].label` | Nav item text | `string` | Title case | `"Dashboard"`, `"Team"`, `"Income"`, `"Activations"`, `"Payouts"`, `"Profile"` |
| `items[].active` | Active state | `boolean` | Boolean | `true` for `Team`; `false` for others |

- **Interactive States:** *Observed:* Active pill on `Team`; muted `#94A8B8` on others. *Inferred:* Hover highlight, focus ring.
- **User Actions / Events:** `onSelect(route)` switches member view.

---

### 3. `PrivacyNoticeCard`
- **Purpose & Placement:** Lower sidebar informational trust card above user footer.
- **Visual & DOM Structure:** Rounded bordered dark container (`~8–10px` radius) with cyan-teal shield outline icon, small bold title, and 2-line muted description.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Private by design` | `string` | Sentence case | `"Private by design"` |
| `body` | Description | `string` | Prose | `"Your records are only visible to you and authorised staff."` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None.

---

### 4. `MemberFooterProfile`
- **Purpose & Placement:** Bottom of left sidebar.
- **Visual & DOM Structure:** Circular initials avatar (`SY`, fill `#112230`, border `#223646`, text `#C8D8E4`), user name, uppercase role eyebrow.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `initials` | `SY` | `string` | 2-char uppercase | `"SY"` |
| `fullName` | `Shubh Yadav` | `string` | String | `"Shubh Yadav"` |
| `tierLabel` | `SKY ONE MEMBER` | `string` | Uppercase eyebrow | `"SKY ONE MEMBER"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None observed.

---

### 5. `TopHeaderBar` & `Breadcrumb`
- **Purpose & Placement:** Sticky top bar spanning main area width. *(Rendered mid-screen in capture due to scroll stitch.)*
- **Visual & DOM Structure:** Flex space-between bar (`#08141E` bg). Left shows `MEMBERSHIP` (muted) `/` (faint) `TEAM` (bright). Right groups `SecurityStatusPill` and `SignOutButton`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `parentLabel` | `MEMBERSHIP` | `string` | Uppercase eyebrow | `"MEMBERSHIP"` |
| `currentLabel` | `TEAM` | `string` | Uppercase eyebrow | `"TEAM"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None on breadcrumb.

---

### 6. `SecurityStatusPill`
- **Purpose & Placement:** Sticky top bar right, left of `Sign out`.
- **Visual & DOM Structure:** Full pill (`#0D202C` bg, `#1E3B4B` border, `#7AC0D4` text) with shield outline icon.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `SECURE MEMBER AREA` | `string` | Uppercase pill | `"SECURE MEMBER AREA"` |

- **Interactive States:** *Observed:* Static read-only indicator.
- **User Actions / Events:** None.

---

### 7. `SignOutButton`
- **Purpose & Placement:** Far right of sticky top bar.
- **Visual & DOM Structure:** Bordered dark button (`1px solid #233747`, `~6–8px` radius) with exit/logout door-with-arrow icon + `Sign out`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Sign out` | `string` | Button text | `"Sign out"` |

- **Interactive States:** *Observed:* Enabled default. *Inferred:* Hover, focus, loading during sign-out.
- **User Actions / Events:** `onSignOut()` ends member session.

---

### 8. `PageHeader`
- **Purpose & Placement:** Top of main content column.
- **Visual & DOM Structure:** Flex space-between row. Left: `<h1>` `Team` (`~28–32px`, bold) + 1-line muted subtitle. Right: outlined `Refresh` button (`1px solid #233747`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Team` | `string` | Heading | `"Team"` |
| `subtitle` | Subtitle copy | `string` | Body | `"Your referral link, level counts and the members placed under you."` |
| `refreshLabel` | `Refresh` | `string` | Button text | `"Refresh"` |

- **Interactive States:** *Observed:* Default. *Inferred:* Spinning/disabled while refreshing.
- **User Actions / Events:** `onRefresh()` reloads team data.

---

### 9. `ReferralLinkCard`
- **Purpose & Placement:** Row 1, left column (`50%` width).
- **Visual & DOM Structure:** Primary dark card (`#0D1B27`, `1px solid #192A38`–`#1F3242`, `~12–14px` radius). Contains uppercase eyebrow, single-line recessed read-only URL input (`#0A1622` bg, `#233747` border), and secondary outlined `Copy link` button with overlapping-squares copy icon beneath input. *(Lower edge of a second recessed input-like box peeks out beneath the stitched top bar — exact contents occluded.)*
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `YOUR REFERRAL LINK` | `string` | Uppercase eyebrow | `"YOUR REFERRAL LINK"` |
| `referralUrl` | Read-only URL input | `string` | Full URL | `"https://skylineinfotech.com/dapp/?ref=PCQPFJNC"` |
| `copyLabel` | `Copy link` | `string` | Button text | `"Copy link"` |

- **Interactive States:** *Observed:* Default ready state. *Inferred:* Temporary `Copied` confirmation state after click, hover/focus on button.
- **User Actions / Events:** `onCopyLink(referralUrl)` copies URL to clipboard.

---

### 10. `TeamOverviewCard`
- **Purpose & Placement:** Row 1, right column (`50%` width).
- **Visual & DOM Structure:** Primary dark card (`#0D1B27`) stacking `TEAM OVERVIEW` eyebrow, 2-column KPI sub-grid, `MEMBERS BY LEVEL` sub-section eyebrow, and 3-column grid of level count chips (`Level 1`–`Level 6` occluded by stitched top bar; `Level 7`–`Level 15` visible).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `TEAM OVERVIEW` | `string` | Uppercase eyebrow | `"TEAM OVERVIEW"` |
| `subSectionEyebrow` | `MEMBERS BY LEVEL` | `string` | Uppercase eyebrow | `"MEMBERS BY LEVEL"` |
| `kpis` | 2 KPI sub-cards | `Array<{ value: string; label: string }>` | USD & integer | `$0.00` / `0` |
| `levels` | Level chips | `Array<{ level: number; total: number; active: number }>` | Levels `1..15` | `Level 7`–`Level 15` visible, all `0` / `0 active` |

- **Interactive States:** *Observed:* Zeroed metrics.
- **User Actions / Events:** None.

---

### 11. `TeamKpiSubCard` (×2)
- **Purpose & Placement:** 2-column equal sub-grid inside `TeamOverviewCard`.
- **Visual & DOM Structure:** Recessed rounded dark box (`#0A1622` / `#09141F`, `~8–10px` radius) stacking compact bold value (`~12–14px`) over uppercase muted label.
- **Props & Data Fields:**

| Instance | `value` (Observed) | `label` | Format / Unit |
| :--- | :--- | :--- | :--- |
| Left | `$0.00` | `TEAM BUSINESS` | USD currency |
| Right | `0` | `ACTIVE TEAM` | Integer count |

- **Interactive States:** *Observed:* Static display.
- **User Actions / Events:** None.

---

### 12. `LevelCountChip` (×9 visible; 15 inferred)
- **Purpose & Placement:** 3-column grid under `MEMBERS BY LEVEL` inside `TeamOverviewCard`.
- **Visual & DOM Structure:** Compact rounded chip (`~6–8px` radius, recessed dark surface `#0A1622` / `#09141F`). Displays `Level N` label, bold white total count (`0`), and muted active count (`0 active`).
- **Props & Data Fields (visible chips):**

| Row | Col 1 | Col 2 | Col 3 |
| :--- | :--- | :--- | :--- |
| *(Occluded)* | `Level 1` *(inferred)* | `Level 2` *(inferred)* | `Level 3` *(inferred)* |
| *(Occluded)* | `Level 4` *(inferred)* | `Level 5` *(inferred)* | `Level 6` *(inferred)* |
| Visible Row 1 | `Level 7` `0` `0 active` | `Level 8` `0` `0 active` | `Level 9` `0` `0 active` |
| Visible Row 2 | `Level 10` `0` `0 active` | `Level 11` `0` `0 active` | `Level 12` `0` `0 active` |
| Visible Row 3 | `Level 13` `0` `0 active` | `Level 14` `0` `0 active` | `Level 15` `0` `0 active` |

- **Interactive States:** *Observed:* All visible chips show zero total / zero active. *Inferred:* Possible active highlight or filter-on-click when populated (unverified).
- **User Actions / Events:** None observed.

---

### 13. `DirectReferralsCard`
- **Purpose & Placement:** Row 2, full width below Row 1 card grid.
- **Visual & DOM Structure:** Primary card (`#0D1B27`) with `DIRECT REFERRALS` eyebrow above a full-width `DashedEmptyState`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `DIRECT REFERRALS` | `string` | Uppercase eyebrow | `"DIRECT REFERRALS"` |
| `emptyTitle` | Empty heading | `string` | Centered bold | `"No direct referrals yet"` |
| `emptyBody` | Empty description | `string` | Centered muted | `"Share your referral link to invite your first member."` |

- **Interactive States:** *Observed:* Empty state. *Inferred:* Populated member list/table when referrals exist (columns not observable).
- **User Actions / Events:** None in empty state.

---

### 14. `TeamMembersCard`
- **Purpose & Placement:** Row 3, full width below `DirectReferralsCard`.
- **Visual & DOM Structure:** Primary card (`#0D1B27`) with `TEAM MEMBERS` eyebrow above a full-width `DashedEmptyState`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `TEAM MEMBERS` | `string` | Uppercase eyebrow | `"TEAM MEMBERS"` |
| `emptyTitle` | Empty heading | `string` | Centered bold | `"Your team is empty"` |
| `emptyBody` | Empty description | `string` | Centered muted | `"Activated and registered referrals within your team depth appear here."` |

- **Interactive States:** *Observed:* Empty state. *Inferred:* Populated full-depth member table/list when downline exists (columns not observable).
- **User Actions / Events:** None in empty state.

---

### 15. `DashedEmptyState`
- **Purpose & Placement:** Reusable centered empty-state container inside `DirectReferralsCard` and `TeamMembersCard`.
- **Visual & DOM Structure:** Recessed dark rounded box (`#0A1622` / `#09141F`, `~8–10px` radius, `1px dashed #1D303F` border), centered bold heading (`~14–15px`) over muted 1-line helper text (`~12–13px`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | Title | `string` | Sentence case | `"No direct referrals yet"` / `"Your team is empty"` |
| `description` | Helper prompt | `string` | Sentence case | See cards #13 and #14 |

- **Interactive States:** *Observed:* Static empty placeholder.
- **User Actions / Events:** None.
