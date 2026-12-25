# ARCHITECTURE — Income (`03-income`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163435_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163435_skylineinfotech.com.jpeg).

---

## 1. Screen Metadata

| Property | Value |
| :--- | :--- |
| **Source Screenshot** | [`Screenshot_25-12-2026_163435_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163435_skylineinfotech.com.jpeg) |
| **Screen Name** | Income (Dual-Wallet Balances & Filterable Ledger) |
| **Page Title (`<h1>`)** | None inside the main content canvas (top bar breadcrumb identifies the screen) |
| **Top Breadcrumb** | `MEMBERSHIP / INCOME` |
| **Inferred Route** | `/dapp/income` (browser address bar is not visible) |
| **Active Sidebar Item** | `Income` (under `MEMBER SERVICES`) |
| **Active Filter Tab** | `All wallets` (inside `LEDGER`) |
| **Viewport Type** | Desktop landscape (~`16:9.5` / `1.68:1` aspect ratio; sidebar ~`19%` width / `~250–260px`, main content ~`81%` width) |
| **Data State** | Authenticated member (`Shubh Yadav`), `$0.00` in both wallets and summary totals, empty filtered ledger state |

### Visual Design Tokens (Observed Estimates)

| Token Group | Token / Role | Observed Value |
| :--- | :--- | :--- |
| **Backgrounds** | Top blank band / outermost dark void | `#08141E` |
| | Left sidebar background | `#0B1722` |
| | Main content canvas | `#091520` (subtle vertical/ambient radial sheen) |
| | Primary card surface (`MAIN WALLET`, `ROI WALLET`, summary strip, `LEDGER`, `Private by design`) | `#0E1C29` |
| | Recessed / nested surfaces (empty-state box, select/date inputs, top-bar pills) | `#0A1622` – `#0C1A26` |
| | Icon container boxes (`SL`, wallet icons) | `#102431` / `#122936` |
| | Active sidebar item fill | `#122A35` (horizontal tint fade, border `#214A58`) |
| **Borders** | Structural dividers & card borders | `1px solid #1B2F3F` |
| | Inputs & `Sign out` button | `1px solid #21384A` |
| | Icon boxes | `1px solid #234B59` |
| **Accents** | Primary cyan/aqua gradient CTAs (`Withdraw Main →`, `Withdraw ROI →`) | `#6CE5EE` → `#31B9CA` (faint glow `rgba(56, 200, 217, 0.25)`) |
| | CTA button text | `#061820` (deep dark navy) |
| | Solid cyan accent (active tab underline, active nav icon, wallet badge glyphs) | `#4CD4E3` / `#5CE1EE` |
| **Text Hierarchy** | Primary (balances, active items, empty heading, CTA labels) | `#EEF5F8` / `#FFFFFF` |
| | Secondary (card descriptions, inactive nav, helper copy) | `#8DA2B2` |
| | Muted (eyebrows, inactive breadcrumb, sublabels, brand subtitle) | `#5E768A` / `#667E92` |
| **Avatar (`SY`)** | Fill / border / text | `#132330` / `#253C4D` / `#DCE6ED` |
| **Typography** | Font style | Clean geometric/humanist sans-serif (Inter / Plus Jakarta Sans–like) |
| | Brand wordmark (`SKY LINE`) | `~13px`, uppercase, `700`, tracking `~0.08em` |
| | Eyebrows | `~10–11px`, uppercase, `500`–`600`, tracking `~0.1em` |
| | Hero wallet KPI figures (`$0.00`) | `~30–32px`, `700`–`800`, tight tracking |
| | Summary strip values (`$0.00`) | `~13–14px`, `700`–`800` *(slashed/dotted zero rendering artifact)* |
| | Empty-state heading | `~15px`, `600`–`700`, centered |
| | Nav / CTAs / inputs / body | `~13–14px`, `500` controls / `400` descriptions |
| | Small sidebar card / sublabels | `~11–12px`, `400` |
| **Radii** | Main cards & `Private by design` | `~12–14px` |
| | Nested empty box & filter inputs | `~8–10px` |
| | Active nav item, icon boxes, `Sign out`, `SL` badge | `~8px` |
| | Primary CTA pills, `SECURE MEMBER AREA` pill, `SY` avatar | `9999px` |
| **Elevation** | Shadows / glows | Flat dark-mode hairline layering; soft cyan ambient glow beneath primary CTA pill buttons |

---

## 2. Layout Hierarchy & Section Tree

> **Capture note:** The top ~`13%` of the image is a solid blank dark navy strip above both the sidebar top and main top bar (scroll-offset/capture artifact). Below that strip, the sidebar and main shell align cleanly with zero overlap inside the content canvas.

```text
AppShell (flex row, dark navy canvas)
├── Sidebar (fixed left, ~19% width / ~250–260px, 1px right border)
│   ├── BrandHeader ([SL] badge + "SKY LINE" / "MEMBER SPACE")
│   ├── NavSectionLabel ("MEMBER SERVICES")
│   ├── NavList (6 vertical items)
│   │   ├── NavItem ("Dashboard")
│   │   ├── NavItem ("Team")
│   │   ├── NavItem ("Income") [ACTIVE]
│   │   ├── NavItem ("Activations")
│   │   ├── NavItem ("Payouts")
│   │   └── NavItem ("Profile")
│   ├── FlexibleSpacer
│   ├── PrivacyNoticeCard ("Private by design")
│   └── MemberFooter (Avatar "SY" + "Shubh Yadav" + "SKY ONE MEMBER")
│
└── MainColumn (fluid ~81% width)
    ├── TopHeaderBar (1px bottom border)
    │   ├── Left: Breadcrumb ("MEMBERSHIP / INCOME")
    │   └── Right: SecurityBadge ("SECURE MEMBER AREA") + SignOutButton ("Sign out")
    │
    └── MainContent (~32–36px horizontal padding, ~22–24px vertical gaps)
        ├── Row1_WalletsGrid (2-column equal grid, 1fr 1fr, ~18–20px gap)
        │   ├── WalletCard ("MAIN WALLET", "$0.00", wallet icon, "Withdraw Main →")
        │   └── WalletCard ("ROI WALLET", "$0.00", trend-up icon, "Withdraw ROI →")
        │
        ├── Row2_SummaryStrip (spans COLUMN 1 width ONLY; column 2 underneath ROI WALLET is empty)
        │   └── Inline totals: "Total earned $0.00" "Withdrawn $0.00" "Pending withdrawals $0.00"
        │
        └── Row3_LedgerCard (full width of both columns)
            ├── Eyebrow ("LEDGER")
            ├── FilterToolbar (flex row; empty horizontal space remains right of "To" input)
            │   ├── Left: WalletScopeTabs ("All wallets" [ACTIVE, cyan underline] | "Main" | "ROI")
            │   └── Middle-Right: FilterControls (each label RIGHT-ALIGNED above its input)
            │       ├── TypeSelect ("Type" / "All types" ▾)
            │       ├── FromDateInput ("From" / "dd-mm-yyyy" + calendar icon)
            │       └── ToDateInput ("To" / "dd-mm-yyyy" + calendar icon)
            └── EmptyStatePanel (recessed rounded box, faint border, centered 2-line message)
```

### Layout Note on Column Order & Asymmetry
- Unlike Dashboard (`01-dashboard`) and Payouts (`05-payouts`), where `ROI WALLET` is on the left and `MAIN WALLET` is on the right, **on this Income screen `MAIN WALLET` is on the left and `ROI WALLET` is on the right**.
- Row 2 (`TotalsSummaryStrip`) aligns exclusively to column 1 width (matching `MAIN WALLET` left/right edges), leaving column 2 empty.
- No standalone `<h1>` heading or `Refresh` button appears on this screen (unlike Team, Activations, Payouts, Profile, and Dashboard).

---

## 3. Navigation & User Flows

### Entry Points
- Sidebar nav item **`Income`**.
- `View full income ledger →` link on Dashboard (`01-dashboard`).
- `Check income` quick-action chip on Dashboard (`01-dashboard`).

### Outbound Navigation & Controls Exposed on This Screen

| Control / Trigger | Region | Target / Behavior (Inferred from Label) |
| :--- | :--- | :--- |
| `Dashboard` | Sidebar nav | Navigates to Dashboard (`01-dashboard`) |
| `Team` | Sidebar nav | Navigates to Team (`02-team`) |
| `Income` | Sidebar nav | Current screen (active) |
| `Activations` | Sidebar nav | Navigates to Activations (`04-activations`) |
| `Payouts` | Sidebar nav | Navigates to Payouts (`05-payouts`) |
| `Profile` | Sidebar nav | Navigates to Profile (`06-profile`) |
| `Sign out` | Top header bar | Ends member session / disconnects wallet |
| `Withdraw Main →` | `MAIN WALLET` card | Navigates to Payouts (`05-payouts`) preselected to Main wallet |
| `Withdraw ROI →` | `ROI WALLET` card | Navigates to Payouts (`05-payouts`) preselected to ROI wallet |
| `All wallets` / `Main` / `ROI` | `LEDGER` tab group | Filters ledger entries by wallet source |
| `Type` (`All types` ▾) | `LEDGER` filter toolbar | Filters ledger entries by income/transaction type |
| `From` (`dd-mm-yyyy`) | `LEDGER` filter toolbar | Filters ledger entries starting from date |
| `To` (`dd-mm-yyyy`) | `LEDGER` filter toolbar | Filters ledger entries up to date |

### Supported User Flows on This Screen
1. **Review Separate Wallet Balances**: Member inspects `MAIN WALLET` (level income, ROI overrides, royalty, rewards, adjustments) and `ROI WALLET` (own daily ROI only), plus aggregate `Total earned`, `Withdrawn`, and `Pending withdrawals`.
2. **Initiate Withdrawal**: Member clicks `Withdraw Main →` or `Withdraw ROI →` (visually styled enabled even at `$0.00`).
3. **Filter Income Ledger**: Member scopes entries by wallet tab (`All wallets`, `Main`, `ROI`), selects a transaction `Type` dropdown option, and narrows the date range via `From` / `To` pickers (`dd-mm-yyyy`).

---

## 4. Functional Data Points & Business Logic

### Exposed Labels, Metrics, Rules & Values

| Category | Label / Key | Value Observed | Unit / Format | Business Rule / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Main Wallet** | `MAIN WALLET` | `$0.00` | USD | *"Level income, ROI overrides, royalty, rewards and adjustments."* |
| | CTA | `Withdraw Main →` | Primary gradient pill | Routes to separate Main withdrawal flow |
| **ROI Wallet** | `ROI WALLET` | `$0.00` | USD | *"Own daily ROI only, with a separate withdrawal option."* |
| | CTA | `Withdraw ROI →` | Primary gradient pill | Routes to separate ROI withdrawal flow |
| **Summary Strip** | `Total earned` | `$0.00` | USD | Aggregate earnings |
| | `Withdrawn` | `$0.00` | USD | Completed withdrawals |
| | `Pending withdrawals` | `$0.00` | USD | Currently held/pending requests |
| **Ledger Tabs** | Wallet scope | `All wallets` *(active)*, `Main`, `ROI` | Tab enum | Scopes ledger query by wallet |
| **Ledger Filters** | `Type` | `All types` (closed dropdown) | Select enum | Dropdown options not visible in screenshot |
| | `From` | `dd-mm-yyyy` (empty placeholder) | Date input | Inclusive start date filter |
| | `To` | `dd-mm-yyyy` (empty placeholder) | Date input | Inclusive end date filter |
| **Empty State** | Heading | `No ledger entries match these filters` | Empty message | Shown even with default `All wallets` / `All types` / blank dates |
| | Subtext | `Try widening the date range or clearing the type filter.` | Helper prompt | Guides user to adjust filters |
| **Privacy Copy** | `Private by design` | *"Your records are only visible to you and authorised staff."* | British spelling | Sidebar footer card |
| **User Identity** | Name / tier / initials | `Shubh Yadav` / `SKY ONE MEMBER` / `SY` | Strings | Sidebar footer |

### Inferred Data Model / API Contract Shape *(inferred from UI — not verified against network payload)*

```ts
interface IncomeScreenResponse {
  wallets: {
    mainWalletUsd: number;
    roiWalletUsd: number;
  };
  summary: {
    totalEarnedUsd: number;
    withdrawnUsd: number;
    pendingWithdrawalsUsd: number;
  };
  ledgerQuery: {
    wallet: 'all' | 'main' | 'roi';
    type: string; // 'all' or specific income type enum
    fromDate: string | null; // yyyy-mm-dd converted from dd-mm-yyyy UI
    toDate: string | null;
  };
  ledgerEntries: Array<unknown>; // empty in capture; table columns not observable
}
```

---

## 5. States, Edge Cases & Visual Limits

### Directly Observed State
- Both wallets at `$0.00`; summary totals at `$0.00`.
- Both gradient cyan CTAs (`Withdraw Main →`, `Withdraw ROI →`) appear visually **enabled** (full brightness, no dimming) despite zero balance.
- `All wallets` tab active; `Type` set to `All types`; `From` and `To` empty (`dd-mm-yyyy`).
- Ledger shows empty state (`No ledger entries match these filters`).

### Required Runtime States (Not Shown in Static Capture)
- **Open `Type` Dropdown**: Menu listing selectable income/ledger types.
- **Active Date Picker Popover**: Native or custom calendar picker for `From` / `To`.
- **Populated Ledger Table**: Columns (date, type, wallet, amount, note/reference), pagination, sorting, or export (none visible here).
- **Tab Switch (`Main` / `ROI`)**: Updates cyan underline indicator and filters ledger dataset.
- **Loading / Error States**: Spinner/skeleton while filtering or fetching wallet balances.
- **Clear / Reset Filters Action**: Not shown in default empty state (may be useful if user applies filters).

### Visual Quirks & Capture Limitations
1. **Top blank navy band (~`13%` height)**: No content or chrome above sidebar/top bar; scroll-capture artifact.
2. **Wallet card order difference**: `MAIN WALLET` appears left and `ROI WALLET` right (opposite of Dashboard/Payouts).
3. **Summary strip width**: Spans only column 1 width under `MAIN WALLET`, leaving right half blank.
4. **Filter toolbar alignment**: Right-aligned labels (`Type`, `From`, `To`) sit directly above inputs, with unused horizontal space remaining to the right of `To`.
5. **Summary strip zero numeral glyph**: `$0.00` exhibits a slight dotted/slashed center artifact in the small bold font, whereas large wallet `$0.00` numerals render cleanly.
6. **Low-pixel icon glyphs**: Exact vector identity of sidebar `Income` icon and `SECURE MEMBER AREA` pill icon cannot be confirmed at capture resolution.
7. **Ledger empty-state border**: Very low contrast (`#192D3C`) — ambiguous whether hairline solid or micro-dashed.
8. **Not visible**: Browser chrome, URL bar, page `<title>`, anything below the `LEDGER` card (footer/pagination), dropdown option list, withdrawal modal/route behavior.
