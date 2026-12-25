# ARCHITECTURE — Payouts (`05-payouts`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163520_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163520_skylineinfotech.com.jpeg).

---

## 1. Screen Metadata

| Property | Value |
| :--- | :--- |
| **Source Screenshot** | [`Screenshot_25-12-2026_163520_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163520_skylineinfotech.com.jpeg) |
| **Screen Name** | Payouts (Dual-Wallet Withdrawals & Request History) |
| **Page Title (`<h1>`)** | `Payouts` |
| **Top Breadcrumb** | `MEMBERSHIP / PAYOUTS` |
| **Inferred Route** | `/dapp/payouts` (browser address bar is not visible) |
| **Active Sidebar Item** | `Payouts` (under `MEMBER SERVICES`) |
| **Selected Wallet Card** | `ROI WALLET` |
| **Active History Tab** | `All` |
| **Viewport Type** | Desktop landscape (~`4:3` / `1.33:1` aspect ratio; sidebar ~`20%` width / `~240–260px`, main content ~`80%` width) |
| **Data State** | Authenticated member (`Shubh Yadav`), `$0.00` in both wallets, `ROI wallet` selected, saved EVM payout wallet configured, **empty withdrawal history** |

### Visual Design Tokens (Observed Estimates)

| Token Group | Token / Role | Observed Value |
| :--- | :--- | :--- |
| **Backgrounds** | Page canvas background | `#07131a` (deep dark navy-teal) |
| | Left sidebar background | `#061118` (right hairline `#152833`) |
| | Primary card surface | `#0c1d26` – `#0d1e28` |
| | Elevated / nested surfaces (inputs, dropdown, rule pills, dashed box, Refresh/Sign out) | `#09161e` – `#0a1921` |
| | Active sidebar nav fill | `#122b36` |
| | Tinted accent surface (icon boxes, `Selected` badge bg) | `#10303b` – `#143946` |
| **Borders** | Default borders (cards, inputs, pills, buttons, dividers) | `1px solid #1c313d` – `#223a47` |
| | Dashed empty-state border | `1px dashed #1f3542` |
| | Selected card / active nav / badge border | `1px solid #264f5e` – `#2b5b6b` |
| **Accents** | Bright cyan-teal (active tab underline, `Selected` badge text, `Change payout wallet` link, icons) | `#42bdd1` – `#4dc6da` |
| | Primary CTA button (`Request ROI withdrawal`) | Muted teal `#2f707e` – `#367886` fill, dark ink `#08171d` |
| **Text Hierarchy** | Primary (heading, `$0.00`, wallet address, active tab, empty title, user name) | `#eef5f7` |
| | Secondary (dropdown value, inactive nav, card body, Refresh/Sign out) | `#a6bac4` |
| | Muted (eyebrows, subtitles, `10.00`, inactive tabs, helper text) | `#6f8591` – `#7c929e` |
| | Tertiary (`MEMBER SPACE`, `MEMBER SERVICES`, `SKY ONE MEMBER`) | `#556b77` – `#5f7581` |
| **Typography** | UI sans-serif | Inter / Geist–like geometric/neo-grotesque sans |
| | Monospace | Payout wallet address (`0x78115CFa...f1B3`) and bold rule values (`$10.00`, `0%`) |
| | `<h1>` (`Payouts`) | `~28–32px`, `700`, tight tracking |
| | Wallet balance (`$0.00`) | `~24–28px`, `700`, tabular numerals |
| | Eyebrows | `~10–11px`, uppercase, tracking `~0.08–0.12em`, `500`–`600` |
| | Form labels | `~12–13px`, `500`–`600` |
| | Body / helper / paragraphs | `~12–13px`, `400`, line-height `~1.45–1.5` |
| | Buttons / tabs / nav | `~13–14px`, `500`–`600` |
| **Radii** | Main cards & sidebar footer card | `~12–14px` |
| | Wallet cards & dashed empty box | `~12px` |
| | Inputs, dropdown, rule boxes, buttons, active nav, icon boxes | `~8px` |
| | Badges (`Selected`, `SECURE MEMBER AREA`) & `SY` avatar | `9999px` |
| **Elevation** | Shadows / glows | Flat dark UI; subtle ambient teal tint on active nav item and selected `ROI WALLET` card |

---

## 2. Layout Hierarchy & Section Tree

> **Capture note:** This is a scrolled full-page capture where the fixed sidebar and sticky top bar (`MEMBERSHIP / PAYOUTS`, `SECURE MEMBER AREA`, `Sign out`) start ~`32%` down the image, placing the `Payouts` hero + wallet selector row above the top bar and leaving blank dark canvas above the sidebar. The logical layout tree below restores the intended app-shell hierarchy.

```text
AppShell (flex row, dark navy-teal canvas)
├── Sidebar (fixed left, ~20% width / ~240–260px, 1px right hairline)
│   ├── BrandHeader ([SL] badge + "SKY LINE" / "MEMBER SPACE")
│   ├── NavSectionLabel ("MEMBER SERVICES")
│   ├── NavList (6 vertical items)
│   │   ├── NavItem ("Dashboard")
│   │   ├── NavItem ("Team")
│   │   ├── NavItem ("Income")
│   │   ├── NavItem ("Activations")
│   │   ├── NavItem ("Payouts") [ACTIVE]
│   │   └── NavItem ("Profile")
│   ├── FlexibleSpacer
│   ├── PrivacyNoticeCard ("Private by design")
│   └── MemberFooter (Avatar "SY" + "Shubh Yadav" + "SKY ONE MEMBER")
│
└── MainColumn (fluid ~80% width, ~32px horizontal padding)
    ├── TopHeaderBar (sticky top, 1px bottom hairline)
    │   ├── Left: Breadcrumb ("MEMBERSHIP / PAYOUTS")
    │   └── Right: SecurityBadge ("SECURE MEMBER AREA") + SignOutButton ("Sign out")
    │
    └── MainContent
        ├── PageHeaderRow (flex space-between)
        │   ├── Left: H1 ("Payouts") + 2-line Subtitle
        │   └── Right: RefreshButton ("Refresh")
        │
        ├── Row1_WalletSelectorGrid (2-column equal grid, ~16px gutter)
        │   ├── WalletSelectorCard ("ROI WALLET", "$0.00", "Selected" badge) [SELECTED]
        │   └── WalletSelectorCard ("MAIN WALLET", "$0.00") [UNSELECTED — wrapped icon layout quirk]
        │
        ├── Row2_WithdrawalWorkspace (2-column equal grid, 50% / 50%, ~16px gutter)
        │   ├── LeftCard — RequestWithdrawalCard ("REQUEST A WITHDRAWAL")
        │   │   ├── WalletSelect ("Wallet" → "ROI wallet" ▾)
        │   │   ├── AmountInput ("Amount (USD)" → "10.00")
        │   │   ├── PayoutWalletDisplay ("Payout wallet" → "0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3")
        │   │   ├── HelperText + InlineLink ("Change payout wallet" — wraps across 2 lines)
        │   │   └── SubmitButton ("Request ROI withdrawal") [left-aligned]
        │   │
        │   └── RightCard — WithdrawalRulesCard ("WITHDRAWAL RULES")
        │       ├── RuleStatGrid (2-col sub-grid; row 2 left only)
        │       │   ├── "Minimum ROI withdrawal$10.00"
        │       │   ├── "Minimum Main withdrawal$10.00"
        │       │   └── "Processing fee0%"
        │       └── 3 Explanatory Paragraphs (hold, approval/tx hash/refund, separate wallets)
        │
        └── Row3_WithdrawalHistoryCard (full width)
            ├── HeaderRow (flex space-between)
            │   ├── Left: Eyebrow ("WITHDRAWAL HISTORY")
            │   └── Right: FilterTabs ("All" [ACTIVE] | "Pending" | "Approved" | "Rejected")
            └── DashedEmptyState ("No withdrawal requests" + helper subtitle)
```

---

## 3. Navigation & User Flows

### Entry Points
- Sidebar nav item **`Payouts`**.
- `Withdraw ROI →` / `Withdraw Main →` CTAs on Dashboard (`01-dashboard`) and Income (`03-income`).
- `Withdraw ROI` quick-action chip on Dashboard (`01-dashboard`).

### Outbound Navigation & Controls Exposed on This Screen

| Control / Trigger | Region | Target / Behavior (Inferred from Label) |
| :--- | :--- | :--- |
| `Dashboard` | Sidebar nav | Navigates to Dashboard (`01-dashboard`) |
| `Team` | Sidebar nav | Navigates to Team (`02-team`) |
| `Income` | Sidebar nav | Navigates to Income (`03-income`) |
| `Activations` | Sidebar nav | Navigates to Activations (`04-activations`) |
| `Payouts` | Sidebar nav | Current screen (active) |
| `Profile` | Sidebar nav | Navigates to Profile (`06-profile`) |
| `Sign out` | Sticky top bar | Ends member session |
| `Refresh` | Page header | Refetches wallet balances, payout address, rules, and request history |
| `ROI WALLET` / `MAIN WALLET` cards | Row 1 wallet selector | Switches active withdrawal wallet (syncs `Wallet` dropdown & CTA button label) |
| `Wallet` dropdown (`ROI wallet` ▾) | `REQUEST A WITHDRAWAL` | Selects withdrawal wallet (`ROI wallet` / `Main wallet`) |
| `Change payout wallet` | Helper text link | Navigates to Profile (`06-profile`) `PAYOUT WALLET` section |
| `Request ROI withdrawal` | `REQUEST A WITHDRAWAL` | Submits withdrawal request and places amount on hold |
| `All` / `Pending` / `Approved` / `Rejected` | `WITHDRAWAL HISTORY` | Filters withdrawal request history by status |

### Supported User Flows on This Screen
1. **Select Wallet to Withdraw**: Member clicks `ROI WALLET` or `MAIN WALLET` card (or changes the `Wallet` dropdown) to target one of the two independent wallets.
2. **Enter Withdrawal Amount**: Member enters `Amount (USD)` meeting the minimum (`$10.00`) for either wallet, with `0%` processing fee.
3. **Verify / Change Destination Wallet**: Member confirms the saved on-chain payout address (`0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3`), or clicks `Change payout wallet` to update it in Profile.
4. **Submit Withdrawal Hold**: Member clicks `Request ROI withdrawal` (or dynamic `Request Main withdrawal`). Amount is placed on hold immediately; an administrator approves with an on-chain transaction hash or rejects and refunds the hold.
5. **Track Request Status**: Member filters `WITHDRAWAL HISTORY` across `All`, `Pending`, `Approved`, and `Rejected` tabs.

---

## 4. Functional Data Points & Business Logic

### Exposed Labels, Metrics, Rules & Values

| Category | Label / Key | Value Observed | Unit / Format | Business Rule / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Page Summary** | Subtitle | *"Withdraw from your two separate wallets. Requests are reviewed by an administrator and paid on-chain."* | Prose | Admin-reviewed on-chain payouts |
| **Wallet 1** | `ROI WALLET` | `$0.00` (`Selected` badge) | USD | *"Own daily ROI · minimum $10.00"* |
| **Wallet 2** | `MAIN WALLET` | `$0.00` | USD | *"Level income, overrides, royalty, rewards · minimum $10.00"* |
| **Form Fields** | `Wallet` | `ROI wallet` | Select dropdown | Implied options: `ROI wallet`, `Main wallet` |
| | `Amount (USD)` | `10.00` | USD decimal | Value vs placeholder ambiguous |
| | `Payout wallet` | `0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3` | Full 42-char EVM hex | Case-sensitive checksummed address |
| | Safety notice | *"Withdrawals are sent only to the payout wallet saved on your account. Change payout wallet"* | Prose + inline link | Payouts restricted to saved profile address |
| | Submit CTA | `Request ROI withdrawal` | Button text | Dynamic wallet label implied |
| **Rules Card** | `Minimum ROI withdrawal` | `$10.00` | USD monospace | Rendered flush: `Minimum ROI withdrawal$10.00` |
| | `Minimum Main withdrawal` | `$10.00` | USD monospace | Rendered flush: `Minimum Main withdrawal$10.00` |
| | `Processing fee` | `0%` | Percent monospace | Rendered flush: `Processing fee0%` |
| | Hold rule | *"The requested amount is placed on hold as soon as you submit the request."* | Prose | Prevents double-spending pending funds |
| | Admin decision rule | *"An administrator approves the request with an on-chain transaction hash, or rejects it and refunds the hold."* | Prose | Approval includes tx hash; rejection triggers refund |
| | Isolation rule | *"ROI earnings and all other income stay in separate wallets and are withdrawn independently."* | Prose | No cross-wallet mixing |
| **History Card** | Tabs | `All` *(active)*, `Pending`, `Approved`, `Rejected` | Status enum tabs | Lifecycle statuses explicitly exposed |
| | Empty state | `No withdrawal requests` / `Submitted requests and their status appear here.` | Empty message | Shown in default `All` tab |
| **Privacy Copy** | `Private by design` | *"Your records are only visible to you and authorised staff."* | British spelling | Sidebar footer card |
| **User Identity** | Name / tier / initials | `Shubh Yadav` / `SKY ONE MEMBER` / `SY` | Strings | Sidebar footer |

### Inferred Data Model / API Contract Shape *(inferred from UI — not verified against network payload)*

```ts
type WithdrawalWalletType = 'roi' | 'main';
type WithdrawalStatus = 'pending' | 'approved' | 'rejected';

interface PayoutsOverviewResponse {
  roiWalletBalanceUsd: number;
  mainWalletBalanceUsd: number;
  savedPayoutWallet: string; // "0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3"
  rules: {
    minRoiWithdrawalUsd: number; // 10
    minMainWithdrawalUsd: number; // 10
    processingFeePercent: number; // 0
  };
  requests: Array<unknown>; // empty in capture; populated columns not observable
}

interface CreateWithdrawalPayload {
  wallet: WithdrawalWalletType;
  amountUsd: number; // >= 10, <= selected wallet balance
}
```

---

## 5. States, Edge Cases & Visual Limits

### Directly Observed State
- `ROI WALLET` selected (`Selected` badge visible), `MAIN WALLET` unselected.
- Both wallets at `$0.00`.
- `All` history tab active showing dashed empty state (`No withdrawal requests`).
- `Request ROI withdrawal` button styled in muted teal (`#2f707e`–`#367886`).

### Required Runtime States (Not Shown in Static Capture)
- **`MAIN WALLET` Selected State**: Moves `Selected` badge/border to `MAIN WALLET`, updates `Wallet` dropdown to `Main wallet` and CTA to `Request Main withdrawal`.
- **Validation Errors**: Amount `< $10.00` or exceeding available balance in selected wallet.
- **Submitting / Confirmation**: Loading spinner on CTA, balance moves to hold (`Pending withdrawals`), new `Pending` row appears in `WITHDRAWAL HISTORY`.
- **Populated History Table**: Columns (date, wallet, amount, tx hash, status badge, rejection reason) across `Pending`, `Approved`, and `Rejected` tabs — not observable in this empty-state capture.

### Observed Visual Quirks & Capture Limitations
1. **Scroll-offset capture artifact**: Sidebar and sticky top bar start ~`32%` down the image below the `Payouts` hero and wallet selector row, leaving blank dark canvas above the sidebar and a faint smudge near `PAYOUTS`.
2. **Inconsistent wallet card layout**: `MAIN WALLET` wraps its icon box **underneath** the `MAIN WALLET` label and wraps the description to 2 lines, whereas `ROI WALLET` keeps its label, icon, balance, description, and `Selected` badge inline on a single row.
3. **Zero-gap rule pills**: `Minimum ROI withdrawal$10.00`, `Minimum Main withdrawal$10.00`, and `Processing fee0%` render flush without horizontal spacing between label and value.
4. **Awkward link wrap**: `Change payout wallet` splits mid-phrase across lines (`Change payout` / `wallet`).
5. **Ambiguous `10.00` & CTA disabled state**: Cannot verify from static pixels whether `10.00` is a placeholder or dimmed prefill value, nor whether `Request ROI withdrawal` has `disabled` attribute applied.
6. **Low-pixel icons**: Exact glyphs for sidebar `Income`, `Profile`, and `SECURE MEMBER AREA` are too small to confirm definitively.
7. **Not visible**: Browser chrome, URL bar, open dropdown options, error/toast states, populated history table.
