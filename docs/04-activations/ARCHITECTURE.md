# ARCHITECTURE — Activations (`04-activations`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163456_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163456_skylineinfotech.com.jpeg).

---

## 1. Screen Metadata

| Property | Value |
| :--- | :--- |
| **Source Screenshot** | [`Screenshot_25-12-2026_163456_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163456_skylineinfotech.com.jpeg) |
| **Screen Name** | Activations |
| **Page Title (`<h1>`)** | `Activations` |
| **Top Breadcrumb** | `MEMBERSHIP / ACTIVATIONS` |
| **Inferred Route** | `/dapp/activations` (browser address bar is not visible) |
| **Active Sidebar Item** | `Activations` (under `MEMBER SERVICES`) |
| **Viewport Type** | Desktop web app, landscape (~`3:2` / `1.54:1` aspect ratio; sidebar ~`19%` width, main content ~`81%` width) |
| **Data State** | Authenticated member (`Shubh Yadav`), **zero activation requests submitted yet** (`No activation requests yet`) |

### Visual Design Tokens (Observed Estimates)

| Token Group | Token / Role | Observed Value |
| :--- | :--- | :--- |
| **Backgrounds** | Main canvas background | `#07121c` – `#09131e` |
| | Top header band | `#07111b` |
| | Left sidebar background | `#0c1923` – `#0d1c27` |
| | Card / panel surface | `#0d1a25` – `#0f1d29` |
| | Input / chip / dark button surface | `#09141e` – `#0b1621` |
| | Empty-state inner box | `#0b1620` – `#0c1822` |
| **Borders** | Primary hairlines | `1px solid #1a2c3a` – `#1f3342` |
| | Empty-state dashed border | `1px dashed #203444` |
| **Accents** | Active nav icon | `#52c4cf` (muted cyan-teal) |
| | Active nav pill fill / border | `#15303b` / `#244e5c` |
| | Primary CTA button fill (`Submit activation`) | `#347988` (muted ocean teal; dark ink `#06151c`) |
| | Shield icon tint (`SECURE MEMBER AREA`, `Private by design`) | `#5d8d99` |
| **Text Hierarchy** | Primary headings / bold values / active nav | `#eef4f8` |
| | Standard body / inactive nav / secondary buttons | `#a6bac8` – `#b8c7d2` |
| | Descriptions / helper text | `#7f95a6` |
| | Uppercase eyebrows / micro-labels | `#667e90` |
| | Input placeholders (`0x...`, `Payment reference`) | `#5c7282` |
| | Input `100.00` text | `#8095a5` (slightly brighter than `0x...` / `Payment reference`, dimmer than labels) |
| | Breadcrumb separator `/` | `#3f5566` |
| **Typography** | UI sans-serif | Inter / Plus Jakarta Sans–like geometric/grotesque sans |
| | Monospace (with slashed zeros) | Used on `Minimum$100.00`, `Step$100.00`, and `0x...` |
| | `<h1>` (`Activations`) | `~32–36px`, `700`, tight tracking |
| | Subtitle | `~13–14px`, `400`, 2 lines |
| | Brand (`SKY LINE`) | `~14px`, `600`, uppercase |
| | Eyebrows | `~10–11px`, `500`–`600`, uppercase, tracking `~0.08–0.12em` |
| | Meta values (`$100.00`, `Manual review`) | `~13–14px`, `700` |
| | Form labels | `~13–14px`, `500` |
| | Preset pills (`$100.00`–`$500.00`) | `~12–13px`, `500`, tabular |
| **Radii** | Main cards & `Private by design` | `~12–14px` |
| | Inputs, active nav, meta chips, buttons | `~8–10px` |
| | `SL` logo box | `~10px` |
| | Quick-amount preset chips & `SECURE MEMBER AREA` pill | `9999px` |
| | User avatar (`SY`) | `50%` |
| **Elevation** | Shadows / glows | Flat dark UI; subtle teal surface tint on active `Activations` nav item |

---

## 2. Layout Hierarchy & Section Tree

> **Capture note:** The top ~`22%` of the screenshot shows only the `Activations` hero block (`<h1>`, 2-line subtitle, `Refresh` button) with empty dark space on the left where the sidebar top is missing. Below that horizontal line, the sidebar (`SL / SKY LINE`) and `MEMBERSHIP / ACTIVATIONS` bar begin, **clipping the top edges** of both upper cards (`Minimum$100.00`, `Step$100.00`, and `Submit your activation amount above...`).

```text
AppShell (flex row, dark navy canvas)
├── Sidebar (fixed left, ~19% width, 1px right border)
│   ├── BrandHeader ([SL] badge + "SKY LINE" / "MEMBER SPACE")
│   ├── NavSectionLabel ("MEMBER SERVICES")
│   ├── NavList (6 vertical items)
│   │   ├── NavItem ("Dashboard")
│   │   ├── NavItem ("Team")
│   │   ├── NavItem ("Income")
│   │   ├── NavItem ("Activations") [ACTIVE]
│   │   ├── NavItem ("Payouts")
│   │   └── NavItem ("Profile")
│   ├── FlexibleSpacer
│   ├── PrivacyNoticeCard ("Private by design")
│   └── MemberFooter (Avatar "SY" + "Shubh Yadav" + "SKY ONE MEMBER")
│
└── MainColumn (fluid ~81% width, ~32–40px horizontal padding)
    ├── TopHeaderBar (sticky utility bar, 1px bottom border)
    │   ├── Left: Breadcrumb ("MEMBERSHIP / ACTIVATIONS")
    │   └── Right: SecurityBadge ("SECURE MEMBER AREA") + SignOutButton ("Sign out")
    │
    └── MainContent
        ├── PageHeaderRow (flex space-between)
        │   ├── Left: H1 ("Activations") + 2-line Subtitle
        │   └── Right: RefreshButton ("Refresh")
        │
        ├── Row1_TwoColumnGrid (50% / 50%, ~16–20px gutter) [TOP EDGES CLIPPED BY STITCH BAR]
        │   ├── LeftCard — ActivationFormCard
        │   │   ├── MetaChipsGrid (2-col sub-grid)
        │   │   │   ├── Row 1: "Minimum$100.00" | "Step$100.00"
        │   │   │   └── Row 2: "Payment modeManual review" | (empty right slot)
        │   │   ├── AmountField ("Amount (USD)" + input "100.00")
        │   │   ├── QuickPresetPills ("$100.00" | "$200.00" | "$300.00" | "$500.00")
        │   │   ├── TxHashField ("Transaction hash (optional)" + input "0x...")
        │   │   ├── ReferenceField ("Reference / note (optional)" + input "Payment reference")
        │   │   └── SubmitButton ("Submit activation") [left-aligned]
        │   │
        │   └── RightCard — ActivationInfoCard
        │       └── 4-line explanatory paragraph (lower half empty)
        │
        └── Row2_RequestsHistoryCard (full width, ~20–24px vertical gap)
            ├── Eyebrow ("YOUR ACTIVATION REQUESTS")
            └── DashedEmptyState ("No activation requests yet" + helper line)
```

---

## 3. Navigation & User Flows

### Entry Points
- Sidebar nav item **`Activations`**.
- `Activate now` warning-banner button on Dashboard (`01-dashboard`).
- `Activate funds` quick-action chip on Dashboard (`01-dashboard`).

### Outbound Navigation & Controls Exposed on This Screen

| Control / Trigger | Region | Target / Behavior (Inferred from Label) |
| :--- | :--- | :--- |
| `Dashboard` | Sidebar nav | Navigates to Dashboard (`01-dashboard`) |
| `Team` | Sidebar nav | Navigates to Team (`02-team`) |
| `Income` | Sidebar nav | Navigates to Income (`03-income`) |
| `Activations` | Sidebar nav | Current screen (active) |
| `Payouts` | Sidebar nav | Navigates to Payouts (`05-payouts`) |
| `Profile` | Sidebar nav | Navigates to Profile (`06-profile`) |
| `Sign out` | Sticky utility bar | Ends member session |
| `Refresh` | Page header | Refetches activation config/rules and request history |
| `$100.00` / `$200.00` / `$300.00` / `$500.00` | Preset pills | Populates `Amount (USD)` input with chosen amount |
| `Submit activation` | Activation Form card | Submits manual-review activation request |

### Supported User Flows on This Screen
1. **Select Activation Amount**: Member checks minimum (`$100.00`), step (`$100.00`), and payment mode (`Manual review`), then types an amount or clicks one of the 4 preset pills (`$100.00`, `$200.00`, `$300.00`, `$500.00`).
2. **Attach Optional Proof / Note**: Member optionally enters an on-chain `Transaction hash (optional)` (`0x...`) and/or `Reference / note (optional)` (`Payment reference`).
3. **Submit for Manual Review**: Member clicks `Submit activation`. An administrator reviews and approves it; on approval, account becomes active, amount adds to principal, level income is paid up to 3 levels of the sponsor chain, and reward levels are re-evaluated.
4. **Track Activation Requests**: Member checks `YOUR ACTIVATION REQUESTS` below (and uses `Refresh` to update approval status).

---

## 4. Functional Data Points & Business Logic

### Exposed Labels, Metrics, Rules & Values

| Category | Label / Key | Value Observed | Unit / Format | Business Rule / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Page Summary** | Purpose statement | *"Activate your account to start earning. Every approved activation adds to your principal and pays level income to your uplines."* | Prose | Core activation business logic |
| **Meta Rules** | `Minimum` | `$100.00` | USD monospace | Rendered flush: `Minimum$100.00` |
| | `Step` | `$100.00` | USD monospace | Rendered flush: `Step$100.00` (multiples of `$100.00`) |
| | `Payment mode` | `Manual review` | Mode enum | Rendered flush: `Payment modeManual review` |
| **Form Inputs** | `Amount (USD)` | `100.00` | USD decimal | Value vs placeholder slightly ambiguous |
| | Quick presets | `$100.00`, `$200.00`, `$300.00`, `$500.00` | 4 pill buttons | No active highlight shown |
| | `Transaction hash (optional)` | Placeholder: `0x...` | Optional hex string | Monospace placeholder |
| | `Reference / note (optional)` | Placeholder: `Payment reference` | Optional text | Sans-serif placeholder |
| **Approval Workflow Copy** | How it works (4 lines) | *"Submit your activation amount above. An administrator reviews the request and approves it. On approval your account becomes active, the amount is added to your principal, level income is paid up to three levels of your sponsor chain, and reward levels are re-evaluated."* | Prose | Explicitly confirms **3-level** upline sponsor commission on activation approval (distinct from 15-level team depth display on Team screen) |
| **Requests Card** | `YOUR ACTIVATION REQUESTS` | Empty state | List/table (empty) | Heading: `No activation requests yet` / Body: `Use the form above to submit your first activation.` |
| **Privacy Copy** | `Private by design` | *"Your records are only visible to you and authorised staff."* | British spelling | Sidebar footer card |
| **User Identity** | Name / tier / initials | `Shubh Yadav` / `SKY ONE MEMBER` / `SY` | Strings | Sidebar footer |

### Inferred Data Model / API Contract Shape *(inferred from UI — not verified against network payload)*

```ts
interface ActivationConfig {
  minimumUsd: number; // 100
  stepUsd: number; // 100
  paymentMode: 'Manual review';
  presetsUsd: number[]; // [100, 200, 300, 500]
}

interface SubmitActivationPayload {
  amountUsd: number; // >= 100, step 100
  transactionHash?: string; // optional "0x..."
  referenceNote?: string; // optional payment reference
}

interface ActivationRequestItem {
  // Populated fields not observable from empty-state screenshot
  [key: string]: unknown;
}
```

---

## 5. States, Edge Cases & Visual Limits

### Directly Observed State
- Empty requests history (`No activation requests yet`).
- Default form state with `100.00` in `Amount (USD)`, empty optional fields, no highlighted preset pill.
- `Submit activation` rendered in muted ocean teal (`#347988`) with dark text/icon (`#06151c`).

### Required Runtime States (Not Shown in Static Capture)
- **Form Validation Errors**: Amount `< $100.00`, amount not divisible by `$100.00`, malformed `0x...` transaction hash (if validated client-side).
- **Selected Preset Pill State**: Visual highlight when a quick-amount chip matches `Amount (USD)`.
- **Submitting / Loading State**: Spinner/disabled state on `Submit activation` and `Refresh`.
- **Submission Success / Confirmation**: Toast/banner + new pending row added to `YOUR ACTIVATION REQUESTS`.
- **Populated Requests Table**: Columns (date, amount, tx hash, reference, status, admin note) are not visible in this empty-state capture.

### Observed Visual Quirks & Capture Limitations
1. **Top-clipped upper cards**: Card headers/borders and upper portions of `Minimum$100.00`, `Step$100.00`, and top ascenders of `Submit your activation amount above...` are clipped behind the `MEMBERSHIP / ACTIVATIONS` bar due to scrolling capture stitch.
2. **Missing sidebar top band**: Empty dark strip above `SL / SKY LINE` aligned with the `Activations` hero header (capture stitch artifact).
3. **Zero-gap meta chips**: `Minimum$100.00`, `Step$100.00`, and `Payment modeManual review` render literally flush with no horizontal spacing between label and value.
4. **Ambiguous `100.00` input & button state**: Cannot confirm 100% from static image whether `100.00` is a dimmed prefill value or placeholder, nor whether `Submit activation` muted teal (`#347988`) is its default style or a disabled/dimmed state.
5. **Low-pixel icon glyph**: Exact inner glyph of sidebar `Income` icon cannot be confirmed.
6. **Not visible**: Browser chrome, URL bar, page `<title>`, anything below `YOUR ACTIVATION REQUESTS`.
