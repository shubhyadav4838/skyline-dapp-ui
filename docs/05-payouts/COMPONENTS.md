# COMPONENTS — Payouts (`05-payouts`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163520_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163520_skylineinfotech.com.jpeg).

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
| 8 | `PageHeader` | Header | Hero section top | Screen-Specific | Yes (`Refresh`) |
| 9 | `WalletSelectorCard` (×2) | Selectable Wallet Card | Row 1, 2-col grid | Screen-Specific | Yes |
| 10 | `RequestWithdrawalCard` | Form Container | Row 2, left (50%) | Screen-Specific | Yes |
| 11 | `WithdrawalRulesCard` | Rules / Info Card | Row 2, right (50%) | Screen-Specific | No |
| 12 | `RuleStatPill` (×3) | Metric Pill | Inside `WithdrawalRulesCard` | Screen-Specific | No |
| 13 | `WithdrawalHistoryCard` | Filterable History Card | Row 3, full width | Screen-Specific | Yes (tabs) |
| 14 | `StatusFilterTabs` | Tab Group | Inside `WithdrawalHistoryCard` | Screen-Specific | Yes |
| 15 | `DashedEmptyState` | Shared UI Primitive | Inside `WithdrawalHistoryCard` | Screen-Specific (reused) | No |

---

## 2. Detailed Component Specifications

### 1. `SidebarBrandHeader`
- **Purpose & Placement:** Brand lockup at top of left sidebar.
- **Visual & DOM Structure:** Rounded-square monogram box (`SL`) beside stacked uppercase `SKY LINE` / `MEMBER SPACE`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `monogram` | `SL` | `string` | 2-char uppercase | `"SL"` |
| `brandName` | `SKY LINE` | `string` | Uppercase tracked | `"SKY LINE"` |
| `brandSubtitle` | `MEMBER SPACE` | `string` | Uppercase micro-label | `"MEMBER SPACE"` |

- **Interactive States:** *Observed:* Static default.
- **User Actions / Events:** *Inferred:* Click navigates to Dashboard home.

---

### 2. `SidebarNavMenu` / `SidebarNavItem`
- **Purpose & Placement:** Vertical 6-item list under `MEMBER SERVICES`.
- **Visual & DOM Structure:** Rounded hit areas (`~8px` radius) with thin outline icons:
  - `Dashboard`: 2×2 grid of squares
  - `Team`: two user silhouettes
  - `Income`: circular coin/currency or swirl outline *(low pixel count)*
  - `Activations`: stacked horizontal layers/diamonds
  - `Payouts`: wallet/card outline in bright cyan `#42bdd1`–`#4dc6da` (**ACTIVE**, pill fill `#122b36`, border `#264f5e`–`#2b5b6b`, white label `#eef5f7`)
  - `Profile`: shield/hexagon outline *(low pixel count)*
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `sectionLabel` | `MEMBER SERVICES` | `string` | Uppercase eyebrow | `"MEMBER SERVICES"` |
| `items[].label` | Nav item text | `string` | Title case | `"Dashboard"`, `"Team"`, `"Income"`, `"Activations"`, `"Payouts"`, `"Profile"` |
| `items[].active` | Active state | `boolean` | Boolean | `true` for `Payouts`; `false` for others |

- **Interactive States:** *Observed:* `Payouts` active pill; others muted `#a6bac4`. *Inferred:* Hover highlight, focus ring.
- **User Actions / Events:** `onSelect(route)` switches view.

---

### 3. `PrivacyNoticeCard`
- **Purpose & Placement:** Bottom-anchored informational card above sidebar user footer.
- **Visual & DOM Structure:** Bordered rounded card (`~12–14px` radius), shield outline icon + `Private by design` + 2-line muted copy.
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
- **Visual & DOM Structure:** Circular outline initials avatar (`SY`) + `Shubh Yadav` + `SKY ONE MEMBER`.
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
- **Purpose & Placement:** Sticky top bar spanning main content pane (`1px` bottom divider). *(Rendered ~`32%` down in capture due to scroll offset.)*
- **Visual & DOM Structure:** Flex space-between bar; left shows `MEMBERSHIP / PAYOUTS`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `parentLabel` | `MEMBERSHIP` | `string` | Uppercase eyebrow | `"MEMBERSHIP"` |
| `currentLabel` | `PAYOUTS` | `string` | Uppercase eyebrow | `"PAYOUTS"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None on breadcrumb.

---

### 6. `SecurityStatusPill`
- **Purpose & Placement:** Top bar right, left of `Sign out`.
- **Visual & DOM Structure:** Full-pill outline badge with small octagon/shield outline icon *(low pixel count)* + uppercase tracked text.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `SECURE MEMBER AREA` | `string` | Uppercase pill | `"SECURE MEMBER AREA"` |

- **Interactive States:** *Observed:* Static indicator.
- **User Actions / Events:** None.

---

### 7. `SignOutButton`
- **Purpose & Placement:** Far right of top bar.
- **Visual & DOM Structure:** Dark outlined button (`~8px` radius, `1px solid #1c313d`–`#223a47`), exit-door/arrow-right icon + `Sign out`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Sign out` | `string` | Button text | `"Sign out"` |

- **Interactive States:** *Observed:* Default enabled. *Inferred:* Hover, focus, loading during logout.
- **User Actions / Events:** `onSignOut()` ends user session.

---

### 8. `PageHeader`
- **Purpose & Placement:** Hero header row at top of main content.
- **Visual & DOM Structure:** Left: `<h1>` `Payouts` (`~28–32px`, bold) + 2-line muted subtitle. Right: `Refresh` outlined button (`~8px` radius) with circular double-arrow refresh icon.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Payouts` | `string` | H1 heading | `"Payouts"` |
| `subtitle` | Description copy | `string` | 2-line prose | `"Withdraw from your two separate wallets. Requests are reviewed by an administrator and paid on-chain."` |
| `refreshLabel` | `Refresh` | `string` | Button text | `"Refresh"` |

- **Interactive States:** *Observed:* Default. *Inferred:* Spinning/disabled during refresh.
- **User Actions / Events:** `onRefresh()` re-fetches wallet balances and withdrawal history.

---

### 9. `WalletSelectorCard` (×2)
- **Purpose & Placement:** Row 1, 2-column equal grid (`~16px` gap) allowing selection between the two independent withdrawal wallets.
- **Visual & DOM Structure:**
  - **`ROI WALLET` (Left, Selected):** Tall rounded card (`~12px` radius, subtle cyan border `#264f5e`–`#2b5b6b`, empty vertical space beneath content). Single-row inline layout: `ROI WALLET` eyebrow, cyan-tinted icon square (upward zigzag trend arrow), bold `$0.00`, description, and right-aligned cyan pill badge `Selected` (`#10303b`–`#143946` bg, `#42bdd1` text).
  - **`MAIN WALLET` (Right, Unselected):** Same height, default dark border (`#1c313d`–`#223a47`). *Observed internal layout quirk:* `MAIN WALLET` stacks **above** its cyan-tinted wallet icon box on the left, beside bold `$0.00` and 2-line wrapped description; no badge.
- **Props & Data Fields (2 instances):**

| Instance | `label` | `balance` | `description` | `selected` | `badge` |
| :--- | :--- | :--- | :--- | :-: | :--- |
| Left | `ROI WALLET` | `$0.00` | `Own daily ROI · minimum $10.00` | `true` | `Selected` |
| Right | `MAIN WALLET` | `$0.00` | `Level income, overrides, royalty, rewards · minimum $10.00` | `false` | *(none)* |

- **Interactive States:** *Observed:* Left selected, right unselected. *Inferred:* Hover border glow, keyboard focus ring, clicking right switches selection & updates form.
- **User Actions / Events:** `onSelectWallet('roi' | 'main')` updates active wallet in `RequestWithdrawalCard`.

---

### 10. `RequestWithdrawalCard`
- **Purpose & Placement:** Row 2, left column (`50%` width).
- **Visual & DOM Structure:** Dark card (`#0c1d26`–`#0d1e28`, `~12–14px` radius) stacking:
  - Eyebrow `REQUEST A WITHDRAWAL`
  - `Wallet` dropdown (`#09161e`–`#0a1921`, `~8px` radius, downward chevron `v`)
  - `Amount (USD)` input (recessed dark box, muted `10.00`)
  - `Payout wallet` label + static monospace 42-char EVM address
  - Helper text + underlined cyan link `Change payout wallet` (*wraps mid-phrase across 2 lines*)
  - Left-aligned content-width CTA button `Request ROI withdrawal` with tilted paper-plane/send outline icon (muted teal `#2f707e`–`#367886`, dark text `#08171d`)
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `REQUEST A WITHDRAWAL` | `string` | Uppercase eyebrow | `"REQUEST A WITHDRAWAL"` |
| `selectedWallet` | `Wallet` | `'roi' \| 'main'` | Select option | `"ROI wallet"` |
| `amountUsd` | `Amount (USD)` | `number \| string` | USD decimal | `"10.00"` *(value vs placeholder ambiguous)* |
| `payoutWallet` | `Payout wallet` | `string` | 42-char EVM hex mono | `"0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3"` |
| `helperText` | Security note | `string` | Prose + link | `"Withdrawals are sent only to the payout wallet saved on your account. Change payout wallet"` |
| `submitLabel` | CTA label | `string` | Dynamic button text | `"Request ROI withdrawal"` |

- **Interactive States:** *Observed:* Dropdown closed; CTA visually muted teal (possibly disabled at `$0.00` balance, DOM state unverified). *Inferred:* Open dropdown, validation errors (`< $10`, `> balance`), submitting spinner, success toast.
- **User Actions / Events:** Dropdown change syncs selected wallet; `Change payout wallet` navigates to `06-profile`; CTA submits withdrawal hold request.

---

### 11. `WithdrawalRulesCard`
- **Purpose & Placement:** Row 2, right column (`50%` width).
- **Visual & DOM Structure:** Dark card (`#0c1d26`–`#0d1e28`, `~12–14px` radius) with `WITHDRAWAL RULES` eyebrow, 2-column sub-grid of 3 `RuleStatPill` boxes (row 2 left only), and 3 muted body paragraphs explaining hold, approval/tx hash/rejection refund, and separate wallet rules.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `WITHDRAWAL RULES` | `string` | Uppercase eyebrow | `"WITHDRAWAL RULES"` |
| `rules` | 3 stat boxes | `RuleStat[]` | See #12 | `$10.00`, `$10.00`, `0%` |
| `paragraphs` | 3 rule paragraphs | `string[]` | Prose | Hold on submit; admin approves with tx hash or rejects & refunds; separate wallets |

- **Interactive States:** *Observed:* Static read-only card.
- **User Actions / Events:** None.

---

### 12. `RuleStatPill` (×3)
- **Purpose & Placement:** 2-column sub-grid inside `WithdrawalRulesCard` (row 1: 2 pills; row 2: 1 pill left-aligned).
- **Visual & DOM Structure:** Rounded nested dark box (`#09161e`–`#0a1921`, `~8px` radius). *Observed quirk: label and bold monospace value render literally flush with zero horizontal gap.*
- **Props & Data Fields (3 instances):**

| Instance | Exact Rendered Text | Label | Value | Unit / Font |
| :--- | :--- | :--- | :--- | :--- |
| Row 1, Left | `Minimum ROI withdrawal$10.00` | `Minimum ROI withdrawal` | `$10.00` | USD, bold mono |
| Row 1, Right | `Minimum Main withdrawal$10.00` | `Minimum Main withdrawal` | `$10.00` | USD, bold mono |
| Row 2, Left | `Processing fee0%` | `Processing fee` | `0%` | Percent, bold mono |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None.

---

### 13. `WithdrawalHistoryCard`
- **Purpose & Placement:** Row 3, full width below Row 2 workspace.
- **Visual & DOM Structure:** Dark card (`#0c1d26`–`#0d1e28`, `~12–14px` radius). Header flex row has `WITHDRAWAL HISTORY` eyebrow left and `StatusFilterTabs` right. Body renders `DashedEmptyState`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `WITHDRAWAL HISTORY` | `string` | Uppercase eyebrow | `"WITHDRAWAL HISTORY"` |
| `activeFilter` | Selected tab | `'all' \| 'pending' \| 'approved' \| 'rejected'` | Enum | `'all'` (`All`) |
| `requests` | History rows | `Array<unknown>` | Array | `[]` |

- **Interactive States:** *Observed:* Empty state on `All`. *Inferred:* Populated table rows, loading skeleton, error retry.
- **User Actions / Events:** Tab selection filters displayed withdrawal requests.

---

### 14. `StatusFilterTabs`
- **Purpose & Placement:** Right side of `WithdrawalHistoryCard` header.
- **Visual & DOM Structure:** 4 inline text tabs; active tab uses `#eef5f7` text and `~2px` bright cyan (`#42bdd1`–`#4dc6da`) bottom underline.
- **Props & Data Fields:**

| Tab Label | Value | Observed State |
| :--- | :--- | :--- |
| `All` | `'all'` | **Active** (white text, cyan underline) |
| `Pending` | `'pending'` | Inactive (muted `#6f8591`–`#7c929e`) |
| `Approved` | `'approved'` | Inactive |
| `Rejected` | `'rejected'` | Inactive |

- **Interactive States:** *Observed:* `All` active. *Inferred:* Hover text brightening, focus ring.
- **User Actions / Events:** `onChange(status)` updates history filter.

---

### 15. `DashedEmptyState`
- **Purpose & Placement:** Centered body panel inside `WithdrawalHistoryCard`.
- **Visual & DOM Structure:** Recessed rounded box (`#09161e`–`#0a1921`, `~12px` radius, `1px dashed #1f3542` border), centered bold heading over muted 1-line subtitle.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | Empty heading | `string` | Centered bold | `"No withdrawal requests"` |
| `subtitle` | Empty description | `string` | Centered muted | `"Submitted requests and their status appear here."` |

- **Interactive States:** *Observed:* Static placeholder.
- **User Actions / Events:** None.
