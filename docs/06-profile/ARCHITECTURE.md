# ARCHITECTURE — Profile (`06-profile`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163533_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163533_skylineinfotech.com.jpeg).

---

## 1. Screen Metadata

| Property | Value |
| :--- | :--- |
| **Source Screenshot** | [`Screenshot_25-12-2026_163533_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163533_skylineinfotech.com.jpeg) |
| **Screen Name** | Profile (Account Details, Plan Standing & Payout Wallet Management) |
| **Page Title (`<h1>`)** | `Profile` |
| **Top Breadcrumb** | `MEMBERSHIP / PROFILE` |
| **Inferred Route** | `/dapp/profile` (browser address bar is not visible) |
| **In-Page URL Exposed** | `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` |
| **Active Sidebar Item** | `Profile` (under `MEMBER SERVICES`) |
| **Viewport Type** | Desktop landscape (~`4:3` / `1.33:1` aspect ratio; sidebar ~`20%` width, main area ~`80%` width) |
| **Data State** | Authenticated member (`Shubh Yadav`), `Role: Member`, `Status: Inactive`, `Not yet activated`, sponsor `Administrator (#4)` (`6U0IKM3H`), payout wallet configured |

### Visual Design Tokens (Observed Estimates)

| Token Group | Token / Role | Observed Value |
| :--- | :--- | :--- |
| **Backgrounds** | Main page canvas | `#0a1620` – `#0c1923` |
| | Left sidebar background | `#0d1b26` – `#0f1f2b` (right border `#1b2f3d`) |
| | Top header bar background | `#09151e` – `#0b1721` (bottom border `#182b38`) |
| | Primary card surfaces (`ACCOUNT`, `PLAN STANDING`, `PAYOUT WALLET`) | `#10202d` – `#122330` (border `#1d3444`) |
| | Recessed inner surfaces (KPI tiles, inputs, URL box, sponsor box) | `#0d1b26` – `#0e1d28` (border `#1d3444` – `#243d4e`) |
| | Active sidebar nav pill (`Profile`) | Gradient `#112d39` → `#173e4b`, border `#2b6b7a`, icon `#49b6c7`, text `#f1f6f9` |
| | Secondary buttons (`Refresh`, `Copy`, `Copy link`, `Sign out`) | Fill `#122431`, border `#223a4a`, text `#dce8ef` |
| | Primary action (`Save payout wallet`) | Muted teal `#2f7580` – `#337d88`, dark ink `#0a1821` |
| | Brand mark (`SL`) | Fill `#112c38`, border `#255966`, text `#5ec2d1` |
| | User avatar (`SY`) | Fill `#163642`, border `#285966`, text `#d8edf2` |
| | `Private by design` card | Fill `#0e1f2a`, border `#1e3746`, icon `#61c4d4`, heading `#c9e4ea` |
| | Neutral pills (`Member`, `Inactive`, `SECURE MEMBER AREA`) | Fill `#182a37` (header `#0e1d28`), border `#233b4a`, text `#8da6b5` |
| **Text Hierarchy** | Primary (headings, values, active text) | `#ebf3f7` – `#f1f6f9` |
| | Secondary (subtitles, body copy) | `#8da3b2` – `#9cb2c0` |
| | Muted (eyebrows, labels, placeholders, nav section header) | `#637d8e` – `#70899a` |
| **Typography** | UI sans-serif | Inter / Geist–like neo-grotesque / geometric sans |
| | Monospace | Wallet addresses (`0x78115CFa...`, `0x0553...12CB`), `0x...` placeholder, sponsor code `6U0IKM3H` |
| | `<h1>` (`Profile`) | `~28–32px`, `700`, tight tracking |
| | Subtitle | `~13–14px`, `400`, line-height `~1.45` |
| | Eyebrows / section headers | `~10–11px`, uppercase, `500`–`600`, tracking `~0.08–0.12em` |
| | Field labels | `~12px`, `400`–`500`, muted |
| | Values / nav / buttons | `~13–14px`, `500` |
| | KPI values (`$0.00`) | `~14–15px`, `700` |
| **Radii** | Large cards | `~14–16px` |
| | Inner tiles / boxes | `~10–12px` |
| | Active nav item | `~10px` |
| | Inputs, buttons, `SL` brand mark | `~8px` |
| | Status pills & `SY` avatar | `9999px` |
| **Elevation** | Shadows / glows | Flat dark UI; `1px` borders and surface luminance steps; faint teal tint on active `Profile` nav pill |

---

## 2. Layout Hierarchy & Section Tree

> **Capture note:** This is a scrolled/stitched full-page capture where the fixed left sidebar starts ~`30%` down from the top edge and the sticky top header bar (`MEMBERSHIP / PROFILE`, `SECURE MEMBER AREA`, `Sign out`) slices across ~`32%–36%` height, **occluding** one row inside `ACCOUNT` (above `Role`/`Status`, with a `Copy` button peeking out underneath the right column) and the middle of the `2×2` KPI grid inside `PLAN STANDING`. The logical DOM hierarchy below marks occluded slots explicitly.

```text
AppShell (flex row, dark navy-slate canvas)
├── Sidebar (fixed left, ~20% width, 1px right border)
│   ├── BrandHeader ([SL] badge + "SKY LINE" / "MEMBER SPACE")
│   ├── NavSectionLabel ("MEMBER SERVICES")
│   ├── NavList (6 vertical items)
│   │   ├── NavItem ("Dashboard")
│   │   ├── NavItem ("Team")
│   │   ├── NavItem ("Income")
│   │   ├── NavItem ("Activations")
│   │   ├── NavItem ("Payouts")
│   │   └── NavItem ("Profile") [ACTIVE]
│   ├── FlexibleSpacer
│   ├── PrivacyNoticeCard ("Private by design")
│   └── MemberFooter (Avatar "SY" + "Shubh Yadav" + "SKY ONE MEMBER")
│
└── MainColumn (fluid ~80% width)
    ├── TopHeaderBar (sticky top, 1px bottom border)
    │   ├── Left: Breadcrumb ("MEMBERSHIP / PROFILE")
    │   └── Right: SecurityBadge ("SECURE MEMBER AREA") + SignOutButton ("Sign out")
    │
    └── MainContent
        ├── PageHeaderRow (flex space-between)
        │   ├── Left: H1 ("Profile") + Subtitle ("Your wallet-linked account details. There is no password: access is proven by signing with your wallet.")
        │   └── Right: RefreshButton ("Refresh")
        │
        ├── Row1_TwoColumnGrid (50% / 50%, ~12–16px gutter)
        │   ├── LeftCard — AccountCard ("ACCOUNT")
        │   │   └── 2-Column Key-Value Grid
        │   │       ├── Name ("Shubh Yadav") | Email ("shubhyadav4838@gmail.com")
        │   │       ├── [OCCLUDED ROW] | [OCCLUDED LABEL/VALUE + visible "Copy" button below stitched bar]
        │   │       ├── Role (pill "Member") | Status (pill "Inactive")
        │   │       ├── Sponsor ("Administrator (#4)") | Referral code ("PCQPFJNC" + "Copy" button)
        │   │       └── Registered ("25 Dec 2026, 15:39") | Activated ("Not yet activated")
        │   │
        │   └── RightCard — PlanStandingCard ("PLAN STANDING")
        │       ├── KpiSubGrid (2×2 grid; middle sliced by stitched bar)
        │       │   ├── Top-Left: "$0.00" / [clipped label resembling "PRINCIPAL"]
        │       │   ├── Top-Right: "$0.00" / [clipped label resembling "ROI WALLET BALANCE"]
        │       │   ├── Bottom-Left: [occluded value] / "MAIN WALLET BALANCE"
        │       │   └── Bottom-Right: [occluded value] / "ROI EARNED SO FAR"
        │       ├── ReferralLinkSection
        │       │   ├── Eyebrow ("YOUR REFERRAL LINK")
        │       │   ├── UrlDisplayBox ("https://skylineinfotech.com/dapp/?ref=PCQPFJNC")
        │       │   ├── CopyLinkButton ("Copy link")
        │       │   └── HelperText
        │       └── SponsorInnerBox ("SPONSOR" → "Administrator0x0553...12CBCode 6U0IKM3H")
        │
        └── Row2_PayoutWalletCard (full width)
            ├── Eyebrow ("PAYOUT WALLET")
            ├── Description
            ├── CurrentWalletBlock
            │   ├── Label ("Current payout wallet")
            │   ├── WrappedAddress (3 lines: 0x78115CFa5b6fdbD59 / 75D2B9582BFC97DfeC9 / f1B3)
            │   └── CopyButton ("Copy")
            └── UpdateWalletForm
                ├── Label ("New payout wallet address")
                ├── AddressInput (placeholder "0x...")
                └── SaveButton ("Save payout wallet")
```

---

## 3. Navigation & User Flows

### Entry Points
- Sidebar nav item **`Profile`**.
- `Change payout wallet` inline link on Payouts (`05-payouts`).

### Outbound Navigation & Controls Exposed on This Screen

| Control / Trigger | Region | Target / Behavior (Inferred from Label) |
| :--- | :--- | :--- |
| `Dashboard` | Sidebar nav | Navigates to Dashboard (`01-dashboard`) |
| `Team` | Sidebar nav | Navigates to Team (`02-team`) |
| `Income` | Sidebar nav | Navigates to Income (`03-income`) |
| `Activations` | Sidebar nav | Navigates to Activations (`04-activations`) |
| `Payouts` | Sidebar nav | Navigates to Payouts (`05-payouts`) |
| `Profile` | Sidebar nav | Current screen (active) |
| `Sign out` | Sticky top bar | Ends member session |
| `Refresh` | Page header | Refetches account profile, standing KPIs, sponsor details, and payout wallet |
| `Copy` *(occluded row)* | `ACCOUNT` right column | Copies value of occluded field (likely full registration wallet address or ID) |
| `Copy` *(next to `PCQPFJNC`)* | `ACCOUNT` | Copies referral code `PCQPFJNC` to clipboard |
| `Copy link` | `PLAN STANDING` | Copies `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` to clipboard |
| `Copy` *(current wallet)* | `PAYOUT WALLET` | Copies `0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3` to clipboard |
| `Save payout wallet` | `PAYOUT WALLET` | Submits new payout EVM address from `0x...` input |

### Supported User Flows on This Screen
1. **Inspect Wallet-Linked Account Metadata**: Member views name, email, role (`Member`), status (`Inactive`), sponsor (`Administrator (#4)`), referral code, registration timestamp, and activation status. Confirms passwordless wallet-signature auth model.
2. **Copy Identifiers & Share Referral**: Member copies their referral code (`PCQPFJNC`), full referral link, occluded account field, or current payout wallet address.
3. **Review Plan Standing & Sponsor**: Member inspects 4 standing KPIs, referral explanation, and sponsor identity (`Administrator`, `0x0553...12CB`, `Code 6U0IKM3H`).
4. **Update Payout Wallet**: Member enters a new EVM address in `New payout wallet address` (`0x...`) and clicks `Save payout wallet` so future withdrawals route to the updated wallet.

---

## 4. Functional Data Points & Business Logic

### Exposed Labels, Metrics, Rules & Values

| Category | Label / Key | Value Observed | Unit / Format | Business Rule / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Auth Model** | Page subtitle | *"Your wallet-linked account details. There is no password: access is proven by signing with your wallet."* | Prose | Confirms pure wallet-signature auth |
| **Account** | `Name` | `Shubh Yadav` | String | Member display name |
| | `Email` | `shubhyadav4838@gmail.com` | Email string | Registered member email |
| | *(Occluded row)* | Unreadable + `Copy` button | Unknown | Completely behind stitched top bar |
| | `Role` | `Member` | Neutral pill enum | Member role |
| | `Status` | `Inactive` | Neutral pill enum | Account activation status |
| | `Sponsor` | `Administrator (#4)` | Name + numeric ID | Shows internal sponsor ID `#4` |
| | `Referral code` | `PCQPFJNC` | 8-char uppercase code | With inline `Copy` button |
| | `Registered` | `25 Dec 2026, 15:39` | `DD MMM YYYY, HH:mm` | Registration timestamp |
| | `Activated` | `Not yet activated` | Status string | Replaced by timestamp once activated |
| **Plan Standing** | Top-left KPI | `$0.00` (clipped label resembles `PRINCIPAL`) | USD | Partially occluded |
| | Top-right KPI | `$0.00` (clipped label resembles `ROI WALLET BALANCE`) | USD | Partially occluded |
| | Bottom-left KPI | *Occluded value* / `MAIN WALLET BALANCE` | USD | Value occluded by stitched bar |
| | Bottom-right KPI | *Occluded value* / `ROI EARNED SO FAR` | USD | Value occluded by stitched bar |
| | `YOUR REFERRAL LINK` | `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` | Full URL | Copyable invite link |
| | Referral helper copy | *"New members register with your code or link, then activate to start earning for themselves and for you."* | Prose | Explains referral + activation prerequisite |
| | `SPONSOR` | `Administrator0x0553...12CBCode 6U0IKM3H` | Concatenated spans | Rendered with zero spacing between name, short wallet, and code |
| **Payout Wallet** | Description | *"Withdrawals are paid only to this wallet. It was set to your registration wallet when you joined; change it here if you want payouts sent to a different address."* | Prose | Defaults to registration wallet on signup |
| | `Current payout wallet` | `0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3` | 42-char EVM hex | Wraps across 3 lines in UI |
| | `New payout wallet address` | Placeholder `0x...` | EVM hex input | Empty default state |
| | Save button | `Save payout wallet` | Button text | Muted teal fill (likely disabled when empty) |
| **Privacy Copy** | `Private by design` | *"Your records are only visible to you and authorised staff."* | British spelling | Sidebar footer card |
| **User Identity** | Name / tier / initials | `Shubh Yadav` / `SKY ONE MEMBER` / `SY` | Strings | Sidebar footer |

### Inferred Data Model / API Contract Shape *(inferred from UI — not verified against network payload)*

```ts
interface MemberProfileResponse {
  name: string;
  email: string;
  role: 'Member' | string;
  status: 'Inactive' | 'Active' | string;
  sponsor: {
    id: number; // 4
    name: string; // "Administrator"
    walletShort: string; // "0x0553...12CB"
    code: string; // "6U0IKM3H"
  };
  referralCode: string; // "PCQPFJNC"
  referralLink: string; // "https://skylineinfotech.com/dapp/?ref=PCQPFJNC"
  registeredAt: string; // formatted "25 Dec 2026, 15:39"
  activatedAt: string | null; // null → "Not yet activated"
  currentPayoutWallet: string; // "0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3"
  standing: {
    principalUsd?: number; // label clipped
    roiWalletBalanceUsd?: number; // label clipped
    mainWalletBalanceUsd: number; // value occluded
    roiEarnedSoFarUsd: number; // value occluded
  };
}

interface UpdatePayoutWalletPayload {
  newPayoutWalletAddress: string; // 42-char "0x..." EVM address
}
```

---

## 5. States, Edge Cases & Visual Limits

### Directly Observed State
- `Inactive` / `Not yet activated` member profile with `$0.00` visible top KPIs.
- Empty `New payout wallet address` input (`0x...` placeholder).
- `Save payout wallet` visually muted teal (`#2f7580`–`#337d88`), strongly suggesting disabled state while input is empty (DOM `disabled` not directly verifiable).

### Required Runtime States (Not Shown in Static Capture)
- **Active Account State**: `Status` pill changes from `Inactive` to active; `Activated` shows activation date/time.
- **Copy Feedback**: Temporary `Copied` label/checkmark on all 4 copy buttons.
- **Wallet Address Validation**: Inline error for invalid EVM hex format / wrong length / unchanged address.
- **Save Submitting / Success / Error**: Spinner on `Save payout wallet`, success confirmation, updated `Current payout wallet` text.
- **Loading / Refresh State**: Skeleton placeholders or spinner on `Refresh`.

### Occluded / Ambiguous Items & Observed Quirks
1. **Stitched header occlusion inside `ACCOUNT`**: Row between `Name`/`Email` and `Role`/`Status` is completely hidden; only a right-column `Copy` button peeks out below the bar.
2. **Stitched header occlusion inside `PLAN STANDING`**:
   - Top-left KPI label sliced horizontally (exposed tops strongly resemble `PRINCIPAL`, unconfirmed).
   - Top-right KPI label sliced horizontally (exposed tops strongly resemble `ROI WALLET BALANCE`, unconfirmed).
   - Bottom-left (`MAIN WALLET BALANCE`) numeric value completely hidden.
   - Bottom-right (`ROI EARNED SO FAR`) numeric value completely hidden.
3. **Sponsor inline concatenation**: `Administrator0x0553...12CBCode 6U0IKM3H` touches visually with zero spacing between spans.
4. **3-line wallet wrap**: `Current payout wallet` address splits into 3 lines (`0x78115CFa5b6fdbD59` / `75D2B9582BFC97DfeC9` / `f1B3`) despite full-width card availability.
5. **Character lookalike note**: In `6U0IKM3H`, the 3rd character matches digit `0` (zero) and the 4th is uppercase `I`.
6. **Clean bottom edge**: Screenshot terminates cleanly below `PAYOUT WALLET` with empty background; no additional sections appear cropped below.
7. **Brand label variance**: Top sidebar reads `SKY LINE`, footer reads `SKY ONE MEMBER`.
