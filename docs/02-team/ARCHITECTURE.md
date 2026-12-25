# ARCHITECTURE — Team (`02-team`)

> Strictly scoped to the single screenshot [`Screenshot_25-12-2026_163414_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163414_skylineinfotech.com.jpeg).

---

## 1. Screen Metadata

| Property | Value |
| :--- | :--- |
| **Source Screenshot** | [`Screenshot_25-12-2026_163414_skylineinfotech.com.jpeg`](../../Frontend-screenshot/Screenshot_25-12-2026_163414_skylineinfotech.com.jpeg) |
| **Screen Name** | Team |
| **Page Title (`<h1>`)** | `Team` |
| **Top Breadcrumb** | `MEMBERSHIP / TEAM` |
| **Inferred Route** | `/dapp/team` (browser address bar is not visible) |
| **In-Page URL Exposed** | `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` |
| **Active Sidebar Item** | `Team` (under `MEMBER SERVICES`) |
| **Viewport Type** | Desktop landscape, full-page vertical scrolling capture (~`4:3` / `1.3:1` aspect ratio; sidebar ~`19%` width, main area ~`81%` width) |
| **Data State** | Authenticated member (`Shubh Yadav`), **empty team state** (`$0.00` team business, `0` active team, `0` direct referrals, `0` team members) |

### Visual Design Tokens (Observed Estimates)

| Token Group | Token / Role | Observed Value |
| :--- | :--- | :--- |
| **Backgrounds** | Outer / page canvas background | `#08131D` (deep midnight navy) |
| | Left sidebar surface | `#0A1824` |
| | Sticky top header surface | `#08141E` |
| | Primary card surface | `#0D1B27` |
| | Recessed inner surfaces (input, KPI sub-cards, level pills, dashed empty-state boxes) | `#0A1622` / `#09141F` |
| | Active sidebar nav pill fill | `#132B39` (border `#1E3E4F`) |
| | Brand mark (`SL`) box | Fill `#102836`, border `#234B5E`, text `#BFE2EC` |
| | User avatar (`SY`) | Fill `#112230`, border `#223646`, text `#C8D8E4` |
| **Borders** | Primary hairline borders | `1px solid #192A38` – `#1F3242` |
| | Interactive controls (`Refresh`, `Copy link`, `Sign out`, URL input) | `1px solid #233747` |
| | Empty-state dashed borders | `1px dashed #1D303F` |
| **Accents** | Cool cyan-teal (active nav icon, `Private by design`, `SECURE MEMBER AREA`) | `#4CC2D9` – `#6FB4C8` |
| | `SECURE MEMBER AREA` pill | BG `#0D202C`, border `#1E3B4B`, text `#7AC0D4` |
| **Text Hierarchy** | Primary (headings, values, active nav, buttons) | `#ECF3F8` |
| | Secondary (inactive nav links, referral URL) | `#94A8B8` / `#DCE6EE` |
| | Muted (eyebrows, subtitles, helper copy) | `#6E8496` – `#7B91A2` |
| **Typography** | Font style | Geometric / neo-grotesque sans-serif (Inter / Geist / Plus Jakarta Sans–like), tabular numerals |
| | `<h1>` (`Team`) | `~28–32px`, `600`–`700`, slight tight tracking |
| | Brand title (`SKY LINE`) | `~12–13px`, uppercase, `600`–`700` |
| | Eyebrows | `~9–11px`, uppercase, wide tracking `~0.08–0.14em`, `500`–`600` |
| | KPI values (`$0.00`, `0`) | `~12–14px`, `500`–`600` (compact stacked sub-cards) |
| | Empty-state headings | `~14–15px`, `600` |
| | Body / subtitle / helper copy | `~12–13px`, `400` |
| | Buttons | `~12px`, `500` |
| **Radii** | Primary cards | `~12–14px` |
| | Recessed inner containers & dashed boxes | `~8–10px` |
| | Active nav item, buttons, input, `SL` badge, level chips | `~6–8px` |
| | `SECURE MEMBER AREA` pill & `SY` avatar | `9999px` |
| **Elevation** | Shadows / glows | Flat dark-mode layering via surface luminance steps and `1px` hairlines; faint teal tint on active `Team` nav |

---

## 2. Layout Hierarchy & Section Tree

> **Capture note:** This is a scrolled/stitched full-page screenshot in which the fixed left sidebar starts ~27% down from the top edge and the sticky top header bar (`MEMBERSHIP / TEAM`, `SECURE MEMBER AREA`, `Sign out`) cuts across the middle (~31%–37% down), **occluding** the bottom strip of `YOUR REFERRAL LINK` and **`Level 1`–`Level 6`** inside `MEMBERS BY LEVEL`. The tree below depicts the logical DOM structure and marks occluded areas explicitly.

```text
AppShell (flex row, dark navy canvas)
├── Sidebar (fixed left, ~19% width, 1px right hairline)
│   ├── BrandHeader ([SL] badge + "SKY LINE" / "MEMBER SPACE")
│   ├── NavSectionLabel ("MEMBER SERVICES")
│   ├── NavList (6 vertical items)
│   │   ├── NavItem ("Dashboard")
│   │   ├── NavItem ("Team") [ACTIVE]
│   │   ├── NavItem ("Income")
│   │   ├── NavItem ("Activations")
│   │   ├── NavItem ("Payouts")
│   │   └── NavItem ("Profile")
│   ├── FlexibleSpacer
│   ├── PrivacyNoticeCard ("Private by design")
│   └── MemberFooter (Avatar "SY" + "Shubh Yadav" + "SKY ONE MEMBER")
│
└── MainColumn (fluid ~81% width, ~28–36px horizontal padding, ~18–22px vertical gaps)
    ├── TopHeaderBar (sticky top)
    │   ├── Left: Breadcrumb ("MEMBERSHIP / TEAM")
    │   └── Right: SecurityBadge ("SECURE MEMBER AREA") + SignOutButton ("Sign out")
    │
    └── MainContent
        ├── PageHeaderRow (flex space-between)
        │   ├── Left: H1 ("Team") + Subtitle ("Your referral link, level counts and the members placed under you.")
        │   └── Right: RefreshButton ("Refresh")
        │
        ├── Row1_TwoColumnGrid (50% / 50%, ~16–20px gutter)
        │   ├── ReferralLinkCard ("YOUR REFERRAL LINK")
        │   │   ├── Eyebrow ("YOUR REFERRAL LINK")
        │   │   ├── ReadOnlyUrlInput ("https://skylineinfotech.com/dapp/?ref=PCQPFJNC")
        │   │   ├── CopyLinkButton ("Copy link")
        │   │   └── [Occluded area below Copy link: bottom rounded edge of an input-like box peeks out below stitched top bar]
        │   │
        │   └── TeamOverviewCard ("TEAM OVERVIEW")
        │       ├── Eyebrow ("TEAM OVERVIEW")
        │       ├── KpiSubGrid (2-column grid)
        │       │   ├── SubCard ("$0.00" / "TEAM BUSINESS")
        │       │   └── SubCard ("0" / "ACTIVE TEAM")
        │       ├── SubSectionEyebrow ("MEMBERS BY LEVEL")
        │       ├── [OCCLUDED by stitched bar: Level 1 – Level 6]
        │       └── LevelGrid (3-column grid, visible rows 3–5)
        │           ├── Row: Level 7 | Level 8 | Level 9
        │           ├── Row: Level 10 | Level 11 | Level 12
        │           └── Row: Level 13 | Level 14 | Level 15
        │
        ├── Row2_DirectReferralsCard (full width)
        │   ├── Eyebrow ("DIRECT REFERRALS")
        │   └── DashedEmptyState ("No direct referrals yet" + helper copy)
        │
        └── Row3_TeamMembersCard (full width)
            ├── Eyebrow ("TEAM MEMBERS")
            └── DashedEmptyState ("Your team is empty" + helper copy)
```

### Responsive Notes (Inferred)
- Desktop uses a `~19%` sidebar, `50/50` top card grid, and `3-col` level chip grid (`15` levels → `5 × 3` rows).
- On mobile/narrow viewports (not captured), the top 2 cards would stack vertically and level chips would reflow to `2-col` or `1-col`.

---

## 3. Navigation & User Flows

### Entry Points
- Sidebar nav item **`Team`** from any authenticated screen.
- `View team and referral link →` link on Dashboard (`01-dashboard`).

### Outbound Navigation & Controls Exposed on This Screen

| Control / Trigger | Region | Target / Behavior (Inferred from Label) |
| :--- | :--- | :--- |
| `Dashboard` | Sidebar nav | Navigates to Dashboard (`01-dashboard`) |
| `Team` | Sidebar nav | Current screen (active) |
| `Income` | Sidebar nav | Navigates to Income (`03-income`) |
| `Activations` | Sidebar nav | Navigates to Activations (`04-activations`) |
| `Payouts` | Sidebar nav | Navigates to Payouts (`05-payouts`) |
| `Profile` | Sidebar nav | Navigates to Profile (`06-profile`) |
| `Sign out` | Sticky top bar | Ends member session / disconnects wallet auth |
| `Refresh` | Page header | Refetches referral link, KPI totals, level counts, and member lists |
| `Copy link` | `YOUR REFERRAL LINK` card | Copies `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` to clipboard |

### Supported User Flows on This Screen
1. **Share Referral Link**: Member opens Team → views their personal referral URL → clicks `Copy link` to share with prospective downline members.
2. **Monitor Downline Depth (15 Levels)**: Member checks `TEAM BUSINESS`, `ACTIVE TEAM`, and the `MEMBERS BY LEVEL` breakdown (`Level 1`–`Level 15`, each showing total count and active count).
3. **Review Direct vs Full-Depth Members**: Member inspects `DIRECT REFERRALS` (level 1 invitees) and `TEAM MEMBERS` (registered and activated downline within team depth). Currently both display empty states prompting link sharing.
4. **Refresh Team Data**: Member clicks `Refresh` to pull newly registered or activated downline members.

---

## 4. Functional Data Points & Business Logic

### Exposed Labels, Metrics, Rules & Values

| Category | Label / Key | Value Observed | Unit / Format | Business Rule / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Referral Link** | `YOUR REFERRAL LINK` | `https://skylineinfotech.com/dapp/?ref=PCQPFJNC` | Full URL | Member's unique invite URL |
| **Team KPIs** | `TEAM BUSINESS` | `$0.00` | USD currency | Aggregate business volume under member |
| | `ACTIVE TEAM` | `0` | Integer | Total active members in team |
| **Level Breakdown** | `MEMBERS BY LEVEL` | `Level 7`–`Level 15` visible (`Level 1`–`Level 6` occluded) | 3-col grid of chips | Each chip displays `Level N`, total count (`0`), and active count (`0 active`) |
| | Level depth | Up to `Level 15` | Integer `1..15` | Confirms 15-level visible team depth tracking |
| **Direct Referrals** | `DIRECT REFERRALS` | Empty state | List/table (empty) | Heading: `No direct referrals yet` / Body: `Share your referral link to invite your first member.` |
| **Team Members** | `TEAM MEMBERS` | Empty state | List/table (empty) | Heading: `Your team is empty` / Body: `Activated and registered referrals within your team depth appear here.` |
| **Privacy Copy** | `Private by design` | *"Your records are only visible to you and authorised staff."* | British spelling | Displayed in sidebar footer card |
| **User Identity** | Name / tier / initials | `Shubh Yadav` / `SKY ONE MEMBER` / `SY` | Strings | Sidebar footer |

### Inferred Data Model / API Contract Shape *(inferred from UI — not verified against network payload)*

```ts
interface TeamOverviewResponse {
  referralLink: string; // "https://skylineinfotech.com/dapp/?ref=PCQPFJNC"
  teamBusinessUsd: number;
  activeTeamCount: number;
  membersByLevel: Array<{
    level: number; // 1..15
    totalCount: number;
    activeCount: number;
  }>;
  directReferrals: Array<unknown>; // empty in capture; populated columns not observable
  teamMembers: Array<unknown>; // empty in capture; populated columns not observable
}
```

---

## 5. States, Edge Cases & Visual Limits

### Directly Observed State
- **Empty team state**: `$0.00` team business, `0` active team, `0` / `0 active` on all visible level chips (`Level 7`–`Level 15`), dashed empty-state boxes for both `DIRECT REFERRALS` and `TEAM MEMBERS`.

### Required Runtime States (Not Shown in Static Capture)
- **Populated `DIRECT REFERRALS` & `TEAM MEMBERS` Views**: Table or card rows (exact column headers, status badges, search/filter, pagination are not observable from this empty-state capture).
- **Copy Link Confirmation**: Temporary `Copied` label/checkmark or toast feedback after clicking `Copy link`.
- **Loading / Refreshing State**: Spinner on `Refresh` or skeleton placeholders inside cards.
- **Error State**: API failure feedback with retry.

### Occluded / Ambiguous Items & Capture Artifacts
1. **Sticky top bar occlusion (`MEMBERSHIP / TEAM`)**: Covers `Level 1` through `Level 6` inside `MEMBERS BY LEVEL` (inferred from the 3-column grid resuming cleanly at `Level 7`–`Level 15`).
2. **Occluded box below `Copy link`**: Inside the `YOUR REFERRAL LINK` card directly below the stitched top bar, a ~`15–20px` bottom edge of a dark recessed input-like box peeks out with no visible text — could be a secondary field (e.g., referral code / share control / sponsor box) or a stitch duplicate artifact.
3. **Top-of-screen blank margin**: Empty navy band above `Team` (~`12%` height) and sidebar (~`27%` height) due to scrolling screenshot stitch.
4. **Bold `0` glyph in level chips**: Shows a tight vertical center artifact consistent with a bold/slashed tabular `0` + JPEG compression.
5. **Small `Income` nav icon**: Exact inner symbol unreadable at capture resolution.
6. **Not visible**: Browser chrome, timestamps, wallet addresses, filters, pagination, or footer.
