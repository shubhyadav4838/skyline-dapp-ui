# COMPONENTS — Income (`03-income`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163435_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163435_skylineinfotech.com.jpeg).

---

## 1. Component Inventory Summary

| # | Component Name | Category | Screen Region | Scope | Interactive |
| :- | :--- | :--- | :--- | :--- | :-: |
| 1 | `SidebarBrandHeader` | Shell & Navigation | Left sidebar top | Global Shell | Yes *(likely home link)* |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | Shell & Navigation | Left sidebar upper-middle | Global Shell | Yes |
| 3 | `PrivacyNoticeCard` | Info / Trust Badge | Left sidebar lower | Global Shell | No |
| 4 | `MemberFooterProfile` | Shell & Identity | Left sidebar footer | Global Shell | No *(static)* |
| 5 | `TopHeaderBar` & `Breadcrumb` | Shell & Navigation | Main top bar left | Global Shell | No *(static)* |
| 6 | `SecurityStatusPill` | Badge / Status | Main top bar right | Global Shell | No |
| 7 | `SignOutButton` | Action Button | Main top bar far right | Global Shell | Yes |
| 8 | `WalletBalanceCard` (×2) | Wallet Card | Row 1, 2-column grid | Screen-Specific | Yes (`Withdraw ... →`) |
| 9 | `IncomeSummaryStrip` | Summary Bar | Row 2, column 1 width | Screen-Specific | No |
| 10 | `LedgerSectionCard` | Filterable Data Card | Row 3, full width | Screen-Specific | Yes (tabs + filters) |
| 11 | `WalletScopeTabs` | Tab Bar | Inside `LedgerSectionCard` left | Screen-Specific | Yes |
| 12 | `LedgerFilterSelect` (`Type`) | Form Control | Inside `LedgerSectionCard` toolbar | Screen-Specific | Yes |
| 13 | `LedgerDateInput` (`From`, `To`) | Form Control | Inside `LedgerSectionCard` toolbar | Screen-Specific | Yes |
| 14 | `LedgerEmptyState` | Empty State Panel | Inside `LedgerSectionCard` body | Screen-Specific | No |

---

## 2. Detailed Component Specifications

### 1. `SidebarBrandHeader`
- **Purpose & Placement:** Brand lockup at top of left sidebar.
- **Visual & DOM Structure:** Rounded-square monogram box (`SL`, `#102431` / `#122936` fill, `1px solid #234B59` border, `~8px` radius) beside stacked `SKY LINE` (`~13px`, bold uppercase) and `MEMBER SPACE` (`~10–11px`, muted uppercase).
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
- **Purpose & Placement:** Primary navigation list under `MEMBER SERVICES`.
- **Visual & DOM Structure:** 6 full-width stacked link rows (`~15–16px` 1px outline icon + label):
  - `Dashboard`: 2×2 grid of rounded squares
  - `Team`: two user silhouettes
  - `Income`: circular coin/eye/gauge outline icon *(low pixel count)* highlighted in cyan `#4CD4E3` (**ACTIVE**, fill `#122A35`, border `#214A58`, white text)
  - `Activations`: stacked diamond/layers icon
  - `Payouts`: card/wallet icon
  - `Profile`: shield outline icon
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `sectionLabel` | `MEMBER SERVICES` | `string` | Uppercase eyebrow | `"MEMBER SERVICES"` |
| `items[].label` | Nav item text | `string` | Title case | `"Dashboard"`, `"Team"`, `"Income"`, `"Activations"`, `"Payouts"`, `"Profile"` |
| `items[].active` | Active state | `boolean` | Boolean | `true` for `Income`; `false` for others |

- **Interactive States:** *Observed:* `Income` active pill; others muted `#8DA2B2`. *Inferred:* Hover tint, keyboard focus ring.
- **User Actions / Events:** `onSelect(route)` switches views.

---

### 3. `PrivacyNoticeCard`
- **Purpose & Placement:** Sidebar lower informational card above user footer.
- **Visual & DOM Structure:** Bordered dark rounded card (`#0E1C29` bg, `1px solid #1B2F3F`, `~12–14px` radius), small muted outline shield icon inline before `Private by design`, 2-line muted copy below.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Private by design` | `string` | Sentence case | `"Private by design"` |
| `body` | Notice copy | `string` | Prose | `"Your records are only visible to you and authorised staff."` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None.

---

### 4. `MemberFooterProfile`
- **Purpose & Placement:** Sidebar bottom footer.
- **Visual & DOM Structure:** Circular initials avatar (`SY`, `#132330` bg, `#253C4D` border, `#DCE6ED` text) beside stacked name and role eyebrow.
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
- **Purpose & Placement:** Top bar spanning main shell (`1px solid #1B2F3F` bottom divider).
- **Visual & DOM Structure:** Flex space-between row; left renders inline uppercase breadcrumb (`MEMBERSHIP` muted / `/` muted / `INCOME` white).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `parentLabel` | `MEMBERSHIP` | `string` | Uppercase eyebrow | `"MEMBERSHIP"` |
| `currentLabel` | `INCOME` | `string` | Uppercase eyebrow | `"INCOME"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None on breadcrumb.

---

### 6. `SecurityStatusPill`
- **Purpose & Placement:** Top bar right, left of `Sign out`.
- **Visual & DOM Structure:** Full-pill bordered container with tiny outline hexagon/shield glyph *(low pixel count)* and uppercase tracked label.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `SECURE MEMBER AREA` | `string` | Uppercase badge | `"SECURE MEMBER AREA"` |

- **Interactive States:** *Observed:* Static indicator.
- **User Actions / Events:** None.

---

### 7. `SignOutButton`
- **Purpose & Placement:** Top bar far right.
- **Visual & DOM Structure:** Outlined rounded-rect button (`~8px` radius, `1px solid #21384A`), left logout door-with-arrow icon + `Sign out`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Sign out` | `string` | Button text | `"Sign out"` |

- **Interactive States:** *Observed:* Default enabled. *Inferred:* Hover, focus, loading while signing out.
- **User Actions / Events:** `onSignOut()` terminates auth session.

---

### 8. `WalletBalanceCard` (×2)
- **Purpose & Placement:** Row 1, 2-column equal grid (`MAIN WALLET` left, `ROI WALLET` right).
- **Visual & DOM Structure:** Bordered dark card (`#0E1C29`, `1px solid #1B2F3F`, `~12–14px` radius). Header row has uppercase eyebrow left and teal-tinted rounded-square icon box right (`#102431` / `#122936` bg, `#234B59` border). Below: large bold `$0.00` balance (`~30–32px`), 1-line muted description, and full-pill cyan-gradient CTA button (`#6CE5EE` → `#31B9CA`, dark navy text `#061820`, faint outer cyan glow).
- **Props & Data Fields (2 instances):**

| Instance | `title` | `balance` | `description` | `ctaLabel` | `icon` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Left | `MAIN WALLET` | `$0.00` | `Level income, ROI overrides, royalty, rewards and adjustments.` | `Withdraw Main →` | Wallet outline |
| Right | `ROI WALLET` | `$0.00` | `Own daily ROI only, with a separate withdrawal option.` | `Withdraw ROI →` | TrendingUp outline |

- **Interactive States:** *Observed:* Both CTA buttons visually bright/enabled despite `$0.00` balance. *Inferred:* Hover glow intensification, focus ring, loading skeleton.
- **User Actions / Events:** `onWithdraw(wallet)` routes to Payouts (`05-payouts`) or opens withdrawal flow.

---

### 9. `IncomeSummaryStrip`
- **Purpose & Placement:** Row 2, strictly aligned to column 1 width directly beneath `MAIN WALLET` (column 2 underneath `ROI WALLET` is empty).
- **Visual & DOM Structure:** Compact bordered dark card (`#0E1C29`, `1px solid #1B2F3F`, `~12–14px` radius) rendering three inline label–value pairs with no icons or vertical separators.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `totalEarned` | `Total earned` | `number` | USD | `"$0.00"` |
| `withdrawn` | `Withdrawn` | `number` | USD | `"$0.00"` |
| `pendingWithdrawals` | `Pending withdrawals` | `number` | USD | `"$0.00"` |

- **Interactive States:** *Observed:* Static display (`$0.00` zeros render slightly dotted/slashed in small bold size).
- **User Actions / Events:** None.

---

### 10. `LedgerSectionCard`
- **Purpose & Placement:** Row 3, full width across both columns.
- **Visual & DOM Structure:** Primary card (`#0E1C29`, `1px solid #1B2F3F`, `~12–14px` radius) containing: `LEDGER` eyebrow, filter toolbar (`WalletScopeTabs` left + `Type` / `From` / `To` controls middle-right, leaving blank space to the far right inner edge), and `LedgerEmptyState` panel below.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `LEDGER` | `string` | Uppercase eyebrow | `"LEDGER"` |
| `activeTab` | Wallet scope | `'all' \| 'main' \| 'roi'` | Tab enum | `'all'` (`All wallets`) |
| `selectedType` | `Type` | `string` | Select value | `"All types"` |
| `fromDate` | `From` | `string \| null` | `dd-mm-yyyy` | `null` (placeholder) |
| `toDate` | `To` | `string \| null` | `dd-mm-yyyy` | `null` (placeholder) |
| `entries` | Ledger rows | `Array<unknown>` | Array | `[]` (empty state shown) |

- **Interactive States:** *Observed:* Default unfiltered empty state. *Inferred:* Populated table state, loading spinner/skeleton, error state.
- **User Actions / Events:** Changing tab, type, or dates re-queries ledger entries.

---

### 11. `WalletScopeTabs`
- **Purpose & Placement:** Left side of `LedgerSectionCard` filter toolbar.
- **Visual & DOM Structure:** Horizontal text tab bar with 3 items; active tab uses white text + `~2px` bright cyan (`#4CD4E3` / `#5CE1EE`) bottom underline.
- **Props & Data Fields:**

| Tab Label | Value | Observed State |
| :--- | :--- | :--- |
| `All wallets` | `'all'` | **Active** (white text, cyan underline) |
| `Main` | `'main'` | Inactive (muted slate) |
| `ROI` | `'roi'` | Inactive (muted slate) |

- **Interactive States:** *Observed:* `All wallets` active; `Main` and `ROI` inactive. *Inferred:* Hover text brightening, focus ring.
- **User Actions / Events:** `onChange(tabValue)` filters ledger by wallet.

---

### 12. `LedgerFilterSelect` (`Type`)
- **Purpose & Placement:** First filter control in `LedgerSectionCard` toolbar (middle-right).
- **Visual & DOM Structure:** Right-aligned small label (`Type`) directly above a dark rounded select box (`#0A1622`–`#0C1A26` bg, `1px solid #21384A`, `~8–10px` radius) showing `All types` and a right-aligned downward chevron (`v`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Type` | `string` | Right-aligned label | `"Type"` |
| `value` | `All types` | `string` | Select option | `"All types"` (closed; other options not visible) |

- **Interactive States:** *Observed:* Closed default. *Inferred:* Open dropdown menu, hover, focus border.
- **User Actions / Events:** `onChange(type)` filters ledger entries by income type.

---

### 13. `LedgerDateInput` (`From` / `To`)
- **Purpose & Placement:** Second and third controls in `LedgerSectionCard` toolbar (right of `Type`).
- **Visual & DOM Structure:** Right-aligned small label (`From` / `To`) directly above a dark rounded native-style date input (`#0A1622`–`#0C1A26` bg, `1px solid #21384A`, `~8–10px` radius) displaying placeholder `dd-mm-yyyy` and a right-aligned outline calendar icon.
- **Props & Data Fields (2 instances):**

| Instance | `label` | `placeholder` | TypeScript Type | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| Start | `From` | `dd-mm-yyyy` | `string \| null` | Empty |
| End | `To` | `dd-mm-yyyy` | `string \| null` | Empty |

- **Interactive States:** *Observed:* Empty placeholder default. *Inferred:* Calendar popover open, filled date value, invalid range (`from > to`) error handling.
- **User Actions / Events:** `onChange(date)` updates ledger date range filter.

---

### 14. `LedgerEmptyState`
- **Purpose & Placement:** Full inner-width body panel inside `LedgerSectionCard` when zero rows match.
- **Visual & DOM Structure:** Recessed dark rounded box (`#0A1622`–`#0C1A26`, `~8–10px` radius) with very low-contrast thin border (`#192D3C`, subtle solid or micro-dashed), generous vertical padding, centered bold title and muted subtitle.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | Empty heading | `string` | Centered bold `~15px` | `"No ledger entries match these filters"` |
| `subtext` | Empty guidance | `string` | Centered muted | `"Try widening the date range or clearing the type filter."` |

- **Interactive States:** *Observed:* Static empty placeholder.
- **User Actions / Events:** None.
