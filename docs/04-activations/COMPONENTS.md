# COMPONENTS — Activations (`04-activations`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163456_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163456_skylineinfotech.com.jpeg).

---

## 1. Component Inventory Summary

| # | Component Name | Category | Screen Region | Scope | Interactive |
| :- | :--- | :--- | :--- | :--- | :-: |
| 1 | `SidebarBrandHeader` | Shell & Navigation | Left sidebar top | Global Shell | Yes *(likely home link)* |
| 2 | `SidebarNavMenu` / `SidebarNavItem` | Shell & Navigation | Left sidebar middle | Global Shell | Yes |
| 3 | `PrivacyNoticeCard` | Info / Trust Badge | Left sidebar lower | Global Shell | No |
| 4 | `MemberFooterProfile` | Shell & Identity | Left sidebar footer | Global Shell | No *(static)* |
| 5 | `TopHeaderBar` & `Breadcrumb` | Shell & Navigation | Main utility bar left | Global Shell | No *(static)* |
| 6 | `SecurityStatusPill` | Badge / Status | Main utility bar right | Global Shell | No |
| 7 | `SignOutButton` | Action Button | Main utility bar far right | Global Shell | Yes |
| 8 | `PageHeader` | Header | Main top hero band | Screen-Specific | Yes (`Refresh`) |
| 9 | `ActivationFormCard` | Form Container | Row 1, left (50%) | Screen-Specific | Yes |
| 10 | `ActivationMetaChip` (×3) | Rule / Meta Display | Top of `ActivationFormCard` | Screen-Specific | No |
| 11 | `AmountInputWithPresets` | Form Control Group | Inside `ActivationFormCard` | Screen-Specific | Yes |
| 12 | `OptionalTextInput` (×2) | Form Input | Inside `ActivationFormCard` | Screen-Specific | Yes |
| 13 | `SubmitActivationButton` | Action Button | Bottom-left of `ActivationFormCard` | Screen-Specific | Yes |
| 14 | `ActivationInfoCard` | Informational Panel | Row 1, right (50%) | Screen-Specific | No |
| 15 | `ActivationRequestsCard` | History / Empty State | Row 2, full width | Screen-Specific | No *(in empty state)* |

---

## 2. Detailed Component Specifications

### 1. `SidebarBrandHeader`
- **Purpose & Placement:** Brand lockup at top of left sidebar.
- **Visual & DOM Structure:** Rounded-square monogram box (`SL`, `~10px` radius, dark fill, thin slate border) beside stacked `SKY LINE` (`~14px`, uppercase semibold) / `MEMBER SPACE`.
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
- **Visual & DOM Structure:** Full-width rounded rows (`~8–10px` radius) with outline icon + text label:
  - `Dashboard`: 4-square grid outline
  - `Team`: two-person/users outline
  - `Income`: small circular/oval coin-like outline *(low pixel count)*
  - `Activations`: stacked layers/diamonds outline in cyan-teal `#52c4cf` (**ACTIVE**, pill fill `#15303b`, border `#244e5c`, white label `#eef4f8`)
  - `Payouts`: credit-card/wallet outline
  - `Profile`: shield outline
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `sectionLabel` | `MEMBER SERVICES` | `string` | Uppercase eyebrow | `"MEMBER SERVICES"` |
| `items[].label` | Nav item text | `string` | Title case | `"Dashboard"`, `"Team"`, `"Income"`, `"Activations"`, `"Payouts"`, `"Profile"` |
| `items[].active` | Active state | `boolean` | Boolean | `true` for `Activations`; `false` for others |

- **Interactive States:** *Observed:* `Activations` active pill; others muted `#a6bac8`–`#b8c7d2`. *Inferred:* Hover bg, focus ring.
- **User Actions / Events:** `onSelect(route)` navigates to section.

---

### 3. `PrivacyNoticeCard`
- **Purpose & Placement:** Lower sidebar card above user profile footer.
- **Visual & DOM Structure:** Rounded bordered dark card (`~12–14px` radius), muted cyan-grey shield outline icon (`#5d8d99`), bold small title, 2-line muted body.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Private by design` | `string` | Sentence case | `"Private by design"` |
| `body` | Notice copy | `string` | Prose | `"Your records are only visible to you and authorised staff."` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None.

---

### 4. `MemberFooterProfile`
- **Purpose & Placement:** Bottom of left sidebar.
- **Visual & DOM Structure:** Circular outlined initials avatar (`SY`), member name (`Shubh Yadav`), uppercase role eyebrow (`SKY ONE MEMBER`). No chevron/dropdown icon.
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
- **Purpose & Placement:** Utility bar at top of main pane (bottom hairline `#1a2c3a`–`#1f3342`).
- **Visual & DOM Structure:** Flex space-between row; left displays `MEMBERSHIP` `/` `ACTIVATIONS` (`/` separator `#3f5566`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `parentLabel` | `MEMBERSHIP` | `string` | Uppercase eyebrow | `"MEMBERSHIP"` |
| `currentLabel` | `ACTIVATIONS` | `string` | Uppercase eyebrow | `"ACTIVATIONS"` |

- **Interactive States:** *Observed:* Static.
- **User Actions / Events:** None on breadcrumb.

---

### 6. `SecurityStatusPill`
- **Purpose & Placement:** Utility bar right, left of `Sign out`.
- **Visual & DOM Structure:** Full-pill outline badge with shield outline icon (`#5d8d99`) + uppercase tracked text.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `SECURE MEMBER AREA` | `string` | Uppercase pill | `"SECURE MEMBER AREA"` |

- **Interactive States:** *Observed:* Static status indicator.
- **User Actions / Events:** None.

---

### 7. `SignOutButton`
- **Purpose & Placement:** Far right of utility bar.
- **Visual & DOM Structure:** Dark bordered rounded-rect button (`~8–10px` radius), door/exit-arrow outline icon + `Sign out`.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Sign out` | `string` | Button text | `"Sign out"` |

- **Interactive States:** *Observed:* Default enabled. *Inferred:* Hover, focus, signing-out loading state.
- **User Actions / Events:** `onSignOut()` ends user session.

---

### 8. `PageHeader`
- **Purpose & Placement:** Top hero band above the workspace shell in the capture.
- **Visual & DOM Structure:** Left stack: `<h1>` `Activations` (`~32–36px`, bold) + 2-line muted description. Right (bottom-aligned with subtitle): dark bordered `Refresh` button with circular sync/refresh arrow outline icon.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `Activations` | `string` | H1 heading | `"Activations"` |
| `subtitle` | Description copy | `string` | 2-line prose | `"Activate your account to start earning. Every approved activation adds to your principal and pays level income to your uplines."` |
| `refreshLabel` | `Refresh` | `string` | Button text | `"Refresh"` |

- **Interactive States:** *Observed:* Default. *Inferred:* Spinning icon/disabled during refresh.
- **User Actions / Events:** `onRefresh()` reloads activation rules and requests.

---

### 9. `ActivationFormCard`
- **Purpose & Placement:** Row 1, left column (`50%` width). *(Top card header/border clipped beneath stitched utility bar.)*
- **Visual & DOM Structure:** Dark bordered card (`#0d1a25`–`#0f1d29`, `~12–14px` radius) stacking: 2-column meta chip grid → `Amount (USD)` input + preset pills → `Transaction hash (optional)` input → `Reference / note (optional)` input → left-aligned `Submit activation` button.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `amountUsd` | `Amount (USD)` | `number \| string` | USD decimal | `"100.00"` |
| `txHash` | `Transaction hash (optional)` | `string` | Optional hex | `""` (placeholder `"0x..."`) |
| `reference` | `Reference / note (optional)` | `string` | Optional text | `""` (placeholder `"Payment reference"`) |

- **Interactive States:** *Observed:* Default state with no validation errors shown. *Inferred:* Dirty, invalid, submitting, submitted states.
- **User Actions / Events:** `onSubmit(payload)` creates a manual-review activation request.

---

### 10. `ActivationMetaChip` (×3)
- **Purpose & Placement:** 2-column sub-grid at top of `ActivationFormCard` (row 1 top-clipped; row 2 left column only, right slot empty).
- **Visual & DOM Structure:** Dark bordered recessed cells (`#09141e`–`#0b1621`, `~8–10px` radius). *Observed quirk: label and bold value render literally flush with zero horizontal gap.*
- **Props & Data Fields (3 instances):**

| Instance | Exact Rendered Text | Label | Value | Value Font |
| :--- | :--- | :--- | :--- | :--- |
| Row 1, Left | `Minimum$100.00` | `Minimum` | `$100.00` | Bold monospace (slashed zero) |
| Row 1, Right | `Step$100.00` | `Step` | `$100.00` | Bold monospace (slashed zero) |
| Row 2, Left | `Payment modeManual review` | `Payment mode` | `Manual review` | Bold sans-serif |

- **Interactive States:** *Observed:* Static read-only metadata.
- **User Actions / Events:** None.

---

### 11. `AmountInputWithPresets`
- **Purpose & Placement:** Primary numeric input block inside `ActivationFormCard`.
- **Visual & DOM Structure:** Label `Amount (USD)` (`~13–14px`, medium) above dark single-line input (`100.00` in `#8095a5` sans-serif), followed by a horizontal row of 4 full-pill (`9999px`) preset buttons sharing identical dark fill/border styling.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Amount (USD)` | `string` | Sentence case | `"Amount (USD)"` |
| `value` | `100.00` | `string \| number` | USD decimal | `"100.00"` *(value vs placeholder ambiguous)* |
| `presets` | Quick-amount pills | `string[]` | USD pills | `["$100.00", "$200.00", "$300.00", "$500.00"]` |

- **Interactive States:** *Observed:* No preset pill displays a distinct selected/active border. *Inferred:* Active preset pill highlight, focus ring, validation error border (below `$100` or off-step).
- **User Actions / Events:** Typing updates amount; clicking a preset pill sets `Amount (USD)` to that preset value.

---

### 12. `OptionalTextInput` (×2)
- **Purpose & Placement:** Two stacked optional inputs inside `ActivationFormCard` beneath the preset pills.
- **Visual & DOM Structure:** Label above dark single-line rounded input (`#09141e`–`#0b1621`, `~8–10px` radius).
- **Props & Data Fields (2 instances):**

| Instance | UI Label | Placeholder | Font Style | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `Transaction hash (optional)` | `0x...` | Monospace placeholder (`#5c7282`) | Empty |
| 2 | `Reference / note (optional)` | `Payment reference` | Sans-serif placeholder (`#5c7282`) | Empty |

- **Interactive States:** *Observed:* Empty default. *Inferred:* Focused border highlight, filled text, optional tx-hash format validation error.
- **User Actions / Events:** `onChange(value)` updates optional field state.

---

### 13. `SubmitActivationButton`
- **Purpose & Placement:** Bottom-left of `ActivationFormCard`.
- **Visual & DOM Structure:** Left-aligned rounded-rect button (`~8–10px` radius), muted ocean-teal fill (`#347988`), dark navy paper-plane/send outline icon + dark navy label (`#06151c`).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `Submit activation` | `string` | Button text | `"Submit activation"` |
| `disabled` | Visual dimming | `boolean` | Boolean | *Ambiguous (muted teal fill could be default or dimmed)* |

- **Interactive States:** *Observed:* Flat muted teal fill. *Inferred:* Hover brightness, loading spinner during submission, disabled state while invalid/pending.
- **User Actions / Events:** `onClick` / form `onSubmit` submits activation request.

---

### 14. `ActivationInfoCard`
- **Purpose & Placement:** Row 1, right column (`50%` width). *(Top card border/line slightly clipped beneath stitched utility bar.)*
- **Visual & DOM Structure:** Dark bordered card (`#0d1a25`–`#0f1d29`, `~12–14px` radius) with a 4-line muted explanatory paragraph at top and open empty vertical space below (stretching to match sibling form card height).
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `description` | Explanatory copy | `string` | 4-line prose | `"Submit your activation amount above. An administrator reviews the request and approves it. On approval your account becomes active, the amount is added to your principal, level income is paid up to three levels of your sponsor chain, and reward levels are re-evaluated."` |

- **Interactive States:** *Observed:* Static informational card.
- **User Actions / Events:** None.

---

### 15. `ActivationRequestsCard`
- **Purpose & Placement:** Row 2, full width below the 2-column form/info row.
- **Visual & DOM Structure:** Dark bordered card (`#0d1a25`–`#0f1d29`, `~12–14px` radius) containing uppercase eyebrow `YOUR ACTIVATION REQUESTS` and a full-width inner dashed-border empty-state box (`#0b1620`–`#0c1822`, `1px dashed #203444`) with centered bold heading and muted helper line.
- **Props & Data Fields:**

| Prop / Field | UI Label | TypeScript Type | Format / Unit | Observed Value |
| :--- | :--- | :--- | :--- | :--- |
| `eyebrow` | `YOUR ACTIVATION REQUESTS` | `string` | Uppercase eyebrow | `"YOUR ACTIVATION REQUESTS"` |
| `emptyTitle` | Empty heading | `string` | Centered bold `~15px` | `"No activation requests yet"` |
| `emptyBody` | Empty description | `string` | Centered muted | `"Use the form above to submit your first activation."` |

- **Interactive States:** *Observed:* Empty state. *Inferred:* Populated requests table/list when submissions exist (exact columns not observable).
- **User Actions / Events:** None in empty state.
